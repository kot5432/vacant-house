import assert from 'node:assert/strict'
import test from 'node:test'
import type { EventInput, TaskId } from '../../src/domain/types.ts'
import { deriveParentTasks } from '../../src/features/organizer/rules/deriveParentTasks.ts'
import type { PriorityReasonCode, TaskPriority } from '../../src/features/organizer/rules/deriveParentTasks.ts'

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

test('derives a reason code for every parent without inferring missing answers', () => {
  const tasks = byId(makeInput())
  const expected: [TaskId, TaskPriority, PriorityReasonCode][] = [
    ['P01', 'P3', 'CONTENT_GENERAL'], ['P02', 'P3', 'AUDIENCE_GENERAL'],
    ['P03', 'P3', 'SCHEDULE_GENERAL'], ['P04', 'P3', 'RESPONSIBLE_GENERAL'],
    ['P05', 'P2', 'SAFETY_GENERAL'], ['P06', 'P3', 'RUN_OF_SHOW_GENERAL'],
    ['P07', 'P3', 'VENUE_GENERAL'], ['P08', 'P2', 'FACILITY_CONDITIONS_CHECK'],
    ['P09', 'P3', 'EQUIPMENT_GENERAL'], ['P10', 'P3', 'ANNOUNCEMENT_GENERAL'],
    ['P11', 'P3', 'CONTACT_GENERAL'], ['P12', 'P3', 'FINAL_REVIEW_GENERAL'],
  ]
  for (const [id, priority, code] of expected) {
    assert.equal(tasks.get(id)?.priority, priority, id)
    assert.deepEqual(tasks.get(id)?.priorityReasonCodes, [code], id)
    assert.ok(tasks.get(id)?.reasonText, id)
  }
})

test('keeps priority, reason codes and explanations consistent at branch boundaries', () => {
  const cases: {
    input: Partial<EventInput>
    id: TaskId
    priority: TaskPriority
    codes: PriorityReasonCode[]
    reason: RegExp
  }[] = [
    { input: { eventType: 'other' }, id: 'P01', priority: 'P2', codes: ['CONTENT_OTHER'], reason: /内容/ },
    { input: { audience: 'undecided' }, id: 'P02', priority: 'P2', codes: ['AUDIENCE_UNDECIDED'], reason: /参加する人/ },
    { input: { date: { kind: 'month', value: '2027-06' } }, id: 'P03', priority: 'P2', codes: ['SCHEDULE_MONTH_ONLY'], reason: /開催月/ },
    { input: { date: { kind: 'undecided' } }, id: 'P03', priority: 'P2', codes: ['SCHEDULE_UNDECIDED'], reason: /開催時期/ },
    { input: { organizerForm: 'undecided', responsible: { kind: 'undecided' } }, id: 'P04', priority: 'P2', codes: ['ORGANIZER_UNDECIDED', 'RESPONSIBLE_UNDECIDED'], reason: /運営担当/ },
    { input: { responsible: { kind: 'answered', value: 'not_decided' } }, id: 'P04', priority: 'P2', codes: ['RESPONSIBLE_UNDECIDED'], reason: /運営担当/ },
    { input: { audience: 'minors' }, id: 'P05', priority: 'P1', codes: ['AUDIENCE_INCLUDES_MINORS'], reason: /未成年.*見守り/ },
    { input: { audience: 'both' }, id: 'P05', priority: 'P1', codes: ['AUDIENCE_INCLUDES_MINORS'], reason: /未成年.*見守り/ },
    { input: { audience: 'undecided' }, id: 'P05', priority: 'P2', codes: ['SAFETY_GENERAL'], reason: /参加対象/ },
    { input: { venueStatus: 'undecided' }, id: 'P07', priority: 'P2', codes: ['VENUE_UNDECIDED'], reason: /会場/ },
    { input: { venueStatus: 'candidate' }, id: 'P07', priority: 'P2', codes: ['VENUE_CANDIDATE'], reason: /会場/ },
    { input: { venueStatus: 'no_physical_venue' }, id: 'P08', priority: 'P2', codes: ['FACILITY_CONDITIONS_CHECK', 'VENUE_NO_PHYSICAL'], reason: /物理的な会場/ },
    { input: { equipmentNeed: { kind: 'answered', value: 'yes' } }, id: 'P09', priority: 'P2', codes: ['EQUIPMENT_SPECIFIED'], reason: /備品/ },
    { input: { venueStatus: 'no_physical_venue', equipmentNeed: { kind: 'answered', value: 'yes' } }, id: 'P09', priority: 'P2', codes: ['EQUIPMENT_SPECIFIED', 'VENUE_NO_PHYSICAL'], reason: /設備が必要.*物理的な会場/ },
    { input: { venueStatus: 'no_physical_venue' }, id: 'P09', priority: 'P3', codes: ['VENUE_NO_PHYSICAL'], reason: /今の回答だけでは判断できません/ },
  ]
  for (const { input, id, priority, codes, reason } of cases) {
    const task = byId(makeInput(input)).get(id)
    assert.equal(task?.priority, priority, id)
    assert.deepEqual(task?.priorityReasonCodes, codes, id)
    assert.equal(new Set(task?.priorityReasonCodes).size, codes.length, id)
    assert.match(task?.reasonText ?? '', reason, id)
  }
})

test('returns nonempty, unique reason codes across combined input conditions', () => {
  const organizers = ['solo', 'group', 'undecided'] as const
  const responsibleAnswers = [
    { kind: 'unanswered' }, { kind: 'undecided' },
    { kind: 'answered', value: 'decided' }, { kind: 'answered', value: 'not_decided' },
  ] as const
  const venues = ['undecided', 'candidate', 'confirmed', 'no_physical_venue'] as const
  const equipmentAnswers = [
    { kind: 'unanswered' }, { kind: 'undecided' },
    { kind: 'answered', value: 'yes' }, { kind: 'answered', value: 'none_identified' },
  ] as const
  for (const organizerForm of organizers) {
    for (const responsible of responsibleAnswers) {
      for (const venueStatus of venues) {
        for (const equipmentNeed of equipmentAnswers) {
          for (const task of deriveParentTasks(makeInput({ organizerForm, responsible, venueStatus, equipmentNeed }))) {
            assert.ok(task.priorityReasonCodes.length > 0, task.taskId)
            assert.equal(new Set(task.priorityReasonCodes).size, task.priorityReasonCodes.length, task.taskId)
          }
        }
      }
    }
  }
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
