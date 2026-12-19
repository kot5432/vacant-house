import assert from 'node:assert/strict'
import test from 'node:test'
import type { EventInput, TaskId } from '../../src/domain/types.ts'
import { deriveParentTasks } from '../../src/features/organizer/rules/deriveParentTasks.ts'

function makeInput(overrides: Partial<EventInput> = {}): EventInput {
  return {
    eventType: 'workshop',
    audience: 'adults',
    date: { kind: 'date', value: '2027-06-01' },
    venueStatus: 'confirmed',
    region: 'takaoka',
    organizerForm: 'group',
    attendeeCount: { kind: 'unanswered' },
    responsible: { kind: 'unanswered' },
    equipmentNeed: { kind: 'unanswered' },
    equipmentCategories: [],
    venueCategory: { kind: 'unanswered' },
    facilityUsersAge: { kind: 'unanswered' },
    ...overrides,
  }
}

function byId(input: EventInput) {
  return new Map(deriveParentTasks(input).map((task) => [task.taskId, task]))
}

test('derives all twelve tasks in priority then task ID order', () => {
  const tasks = deriveParentTasks(makeInput({ audience: 'both' }))

  assert.equal(tasks.length, 12)
  assert.deepEqual(tasks.filter((task) => task.priority === 'P1').map((task) => task.taskId), ['P05'])
  const tiedP2 = deriveParentTasks(makeInput({ eventType: 'other', audience: 'undecided' }))
    .filter((task) => task.priority === 'P2')
    .map((task) => task.taskId)
  assert.deepEqual(tiedP2.slice(0, 2), ['P01', 'P02'])
  assert.deepEqual(tasks.map((task) => task.taskId), [...tasks]
    .sort((a, b) => Number(a.priority.slice(1)) - Number(b.priority.slice(1))
      || a.taskId.localeCompare(b.taskId))
    .map((task) => task.taskId))
})

test('returns each parent task ID exactly once', () => {
  const ids = deriveParentTasks(makeInput()).map((task) => task.taskId)

  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual([...ids].sort(), [
    'P01', 'P02', 'P03', 'P04', 'P05', 'P06',
    'P07', 'P08', 'P09', 'P10', 'P11', 'P12',
  ])
})

test('applies only the adopted limited P2 branches and keeps unanswered distinct', () => {
  const base = makeInput()
  const basePriorities = byId(base)
  assert.equal(basePriorities.get('P04')?.priority, 'P3', 'unanswered responsible is not undecided')
  assert.equal(byId(makeInput({ eventType: 'other' })).get('P01')?.priority, 'P2')
  assert.equal(byId(makeInput({ audience: 'undecided' })).get('P02')?.priority, 'P2')
  assert.equal(byId(makeInput({ date: { kind: 'month', value: '2027-06' } })).get('P03')?.priority, 'P2')
  assert.equal(byId(makeInput({ date: { kind: 'undecided' } })).get('P03')?.priority, 'P2')
  assert.equal(byId(makeInput({ organizerForm: 'undecided' })).get('P04')?.priority, 'P2')
  assert.equal(byId(makeInput({ responsible: { kind: 'undecided' } })).get('P04')?.priority, 'P2')
  assert.equal(byId(makeInput({ responsible: { kind: 'answered', value: 'not_decided' } })).get('P04')?.priority, 'P2')
  assert.equal(byId(makeInput({ responsible: { kind: 'answered', value: 'decided' } })).get('P04')?.priority, 'P3')
  assert.equal(byId(makeInput({ venueStatus: 'undecided' })).get('P07')?.priority, 'P2')
  assert.equal(byId(makeInput({ venueStatus: 'candidate' })).get('P07')?.priority, 'P2')
  assert.equal(byId(makeInput({ venueStatus: 'confirmed' })).get('P07')?.priority, 'P3')
  assert.equal(byId(makeInput({ equipmentNeed: { kind: 'answered', value: 'yes' } })).get('P09')?.priority, 'P2')
  assert.equal(byId(makeInput({ equipmentNeed: { kind: 'undecided' } })).get('P09')?.priority, 'P3')
  assert.equal(byId(makeInput({ equipmentNeed: { kind: 'answered', value: 'none_identified' } })).get('P09')?.priority, 'P3')
})

test('preserves adopted P05/P08 priorities and fixed P3 tasks', () => {
  for (const audience of ['minors', 'both'] as const) {
    const task = byId(makeInput({ audience })).get('P05')
    assert.equal(task?.priority, 'P1')
    assert.match(task?.reasonText ?? '', /未成年.*見守り.*先に確認/)
  }
  for (const audience of ['adults', 'undecided'] as const) {
    assert.equal(byId(makeInput({ audience })).get('P05')?.priority, 'P2')
  }

  const tasks = byId(makeInput({ eventType: 'other', date: { kind: 'date', value: '2027-06-01' } }))
  assert.equal(tasks.get('P08')?.priority, 'P2')
  for (const taskId of ['P06', 'P10', 'P11', 'P12'] as TaskId[]) {
    assert.equal(tasks.get(taskId)?.priority, 'P3')
  }
})

test('keeps general P07-P09 checks for no_physical_venue without inventing a format', () => {
  const tasks = byId(makeInput({
    venueStatus: 'no_physical_venue',
    equipmentNeed: { kind: 'answered', value: 'yes' },
  }))

  for (const taskId of ['P07', 'P08', 'P09'] as TaskId[]) {
    assert.equal(tasks.get(taskId)?.applicable, 'needs_information')
  }
  assert.equal(tasks.get('P07')?.priority, 'P3')
  assert.equal(tasks.get('P08')?.priority, 'P2')
  assert.equal(tasks.get('P09')?.priority, 'P2')
  assert.match(tasks.get('P07')?.reasonText ?? '', /開催方法/)
  assert.doesNotMatch(tasks.get('P07')?.reasonText ?? '', /オンライン開催です/)
})

test('keeps P09 at P3 when equipment is unanswered and there is no physical venue', () => {
  const tasks = byId(makeInput({
    venueStatus: 'no_physical_venue',
    equipmentNeed: { kind: 'unanswered' },
  }))

  assert.equal(tasks.get('P09')?.applicable, 'needs_information')
  assert.equal(tasks.get('P09')?.priority, 'P3')
})

test('does not mutate the input', () => {
  const input = makeInput({
    equipmentNeed: { kind: 'answered', value: 'yes' },
    equipmentCategories: ['audio_visual'],
  })
  const before = structuredClone(input)

  deriveParentTasks(input)

  assert.deepEqual(input, before)
})
