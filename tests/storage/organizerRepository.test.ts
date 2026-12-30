import 'fake-indexeddb/auto'
import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import type { EventInput } from '../../src/domain/types.ts'
import { OrganizerDb } from '../../src/storage/organizerDb.ts'
import { DexieOrganizerRepository } from '../../src/storage/organizerRepository.ts'

const databases: OrganizerDb[] = []
let nextName = 0

function setup() {
  const db = new OrganizerDb(`organizer-test-${Date.now()}-${nextName++}`)
  databases.push(db)
  return { db, repo: new DexieOrganizerRepository(db) }
}

afterEach(async () => {
  await Promise.all(databases.splice(0).map(async (db) => {
    try { await db.delete() } catch { db.close() }
  }))
})

function input(overrides: Partial<EventInput> = {}): EventInput {
  return {
    eventType: 'workshop',
    audience: 'adults',
    date: { kind: 'date', value: '2027-02-28' },
    venueStatus: 'candidate',
    region: 'takaoka',
    organizerForm: 'group',
    attendeeCount: { kind: 'answered', value: 12 },
    responsible: { kind: 'answered', value: 'decided' },
    equipmentNeed: { kind: 'answered', value: 'yes' },
    equipmentCategories: [],
    venueCategory: { kind: 'answered', value: 'other' },
    facilityUsersAge: { kind: 'answered', value: 'includes_adults' },
    ...overrides,
  }
}

async function create(repo: DexieOrganizerRepository) {
  const result = await repo.createEvent(input())
  assert.equal(result.kind, 'ok')
  if (result.kind !== 'ok') throw new Error('fixture create failed')
  return result.value
}

test('creates, gets, lists, updates and deletes events', async () => {
  const { repo } = setup()
  const created = await create(repo)
  assert.equal(created.revision, 1)
  assert.deepEqual(created.progressByTask, {})
  const got = await repo.getEvent(created.eventId)
  assert.equal(got.kind, 'ok')
  const listed = await repo.listEvents()
  assert.equal(listed.kind, 'ok')
  if (listed.kind === 'ok') assert.equal(listed.value.length, 1)
  const updated = await repo.updateTaskProgress(created.eventId, 'P01', 'completed', 1)
  assert.equal(updated.kind, 'ok')
  if (updated.kind === 'ok') assert.equal(updated.value.revision, 2)
  const deleted = await repo.deleteEvent(created.eventId, 2)
  assert.deepEqual(deleted, { kind: 'ok', value: undefined })
  assert.equal((await repo.getEvent(created.eventId)).kind, 'not_found')
})

test('CAS revisions allow only one concurrent update in a single transaction', async () => {
  const { repo } = setup()
  const event = await create(repo)
  const results = await Promise.all([
    repo.updateTaskProgress(event.eventId, 'P01', 'in_progress', 1),
    repo.updateTaskProgress(event.eventId, 'P02', 'completed', 1),
  ])
  assert.deepEqual(results.map((result) => result.kind).sort(), ['conflict', 'ok'])
  const latest = await repo.getEvent(event.eventId)
  assert.equal(latest.kind, 'ok')
  if (latest.kind === 'ok') assert.equal(latest.value.revision, 2)
})

test('cannot resurrect a deleted event with an old revision', async () => {
  const { repo } = setup()
  const event = await create(repo)
  assert.equal((await repo.deleteEvent(event.eventId, 1)).kind, 'ok')
  assert.equal((await repo.updateTaskProgress(event.eventId, 'P01', 'completed', 1)).kind, 'not_found')
  assert.equal((await repo.saveEventInput(event.eventId, input(), 1)).kind, 'not_found')
  const listed = await repo.listEvents()
  assert.equal(listed.kind, 'ok')
  if (listed.kind === 'ok') assert.equal(listed.value.length, 0)
})

test('input changes mark only relevant previous confirmations and preserve task status', async () => {
  const { repo } = setup()
  const event = await create(repo)
  const p05 = await repo.updateTaskProgress(event.eventId, 'P05', 'completed', 1)
  assert.equal(p05.kind, 'ok')
  const p01 = await repo.updateTaskProgress(event.eventId, 'P01', 'completed', 2)
  assert.equal(p01.kind, 'ok')
  const latestRevision = p01.kind === 'ok' ? p01.value.revision : -1
  const saved = await repo.saveEventInput(event.eventId, input({ audience: 'minors' }), latestRevision)
  assert.equal(saved.kind, 'ok')
  if (saved.kind === 'ok') {
    assert.equal(saved.value.progressByTask.P05?.status, 'completed')
    assert.equal(saved.value.progressByTask.P05?.needsRecheck, true)
    assert.deepEqual(saved.value.progressByTask.P05?.recheckReasonCodes, ['RECHECK_AUDIENCE_CHANGED'])
    assert.equal(saved.value.progressByTask.P01?.needsRecheck, false)
    assert.equal(saved.value.revision, latestRevision + 1)
  }
})

test('progress updates do not clear recheck; explicit clear succeeds only at current revision', async () => {
  const { repo } = setup()
  const event = await create(repo)
  const progress = await repo.updateTaskProgress(event.eventId, 'P05', 'completed', 1)
  assert.equal(progress.kind, 'ok')
  const saved = await repo.saveEventInput(event.eventId, input({ audience: 'minors' }), 2)
  assert.equal(saved.kind, 'ok')
  const updated = await repo.updateTaskProgress(event.eventId, 'P05', 'in_progress', 3)
  assert.equal(updated.kind, 'ok')
  if (updated.kind !== 'ok') return
  assert.equal(updated.value.progressByTask.P05?.needsRecheck, true)
  assert.equal(updated.value.progressByTask.P05?.status, 'in_progress')
  assert.equal((await repo.clearRecheck(event.eventId, 'P05', 3)).kind, 'conflict')
  const afterConflict = await repo.getEvent(event.eventId)
  assert.equal(afterConflict.kind, 'ok')
  if (afterConflict.kind === 'ok') assert.equal(afterConflict.value.progressByTask.P05?.needsRecheck, true)
  const cleared = await repo.clearRecheck(event.eventId, 'P05', 4)
  assert.equal(cleared.kind, 'ok')
  if (cleared.kind === 'ok') {
    assert.equal(cleared.value.progressByTask.P05?.status, 'in_progress')
    assert.equal(cleared.value.progressByTask.P05?.needsRecheck, false)
    assert.deepEqual(cleared.value.progressByTask.P05?.recheckReasonCodes, [])
  }
})

test('rejects malformed input without changing the stored event', async () => {
  const { repo } = setup()
  const event = await create(repo)
  const invalid = await repo.saveEventInput(event.eventId, input({ date: { kind: 'date', value: '2027-02-30' } }), 1)
  assert.equal(invalid.kind, 'invalid_input')
  const current = await repo.getEvent(event.eventId)
  assert.equal(current.kind, 'ok')
  if (current.kind === 'ok') assert.deepEqual(current.value, event)
  const unknown = await repo.createEvent({ ...input(), schedule: '2027-02-28' } as EventInput)
  assert.equal(unknown.kind, 'invalid_input')
})

test('uses a pre-async input snapshot even if the caller mutates its object', async () => {
  const { repo } = setup()
  const event = await create(repo)
  const mutable = input({ attendeeCount: { kind: 'answered', value: 20 } })
  const saving = repo.saveEventInput(event.eventId, mutable, 1)
  mutable.attendeeCount = { kind: 'answered', value: -4 }
  const result = await saving
  assert.equal(result.kind, 'ok')
  if (result.kind === 'ok') {
    assert.deepEqual(result.value.input.attendeeCount, { kind: 'answered', value: 20 })
    assert.equal(result.value.revision, 2)
  }
})

test('createEvent snapshots input before validation and rejects clone failures', async () => {
  const { repo } = setup()
  const mutable = input({ attendeeCount: { kind: 'answered', value: 20 } })
  const creating = repo.createEvent(mutable)
  mutable.attendeeCount = { kind: 'answered', value: -4 }
  const created = await creating
  assert.equal(created.kind, 'ok')
  if (created.kind === 'ok') assert.deepEqual(created.value.input.attendeeCount, { kind: 'answered', value: 20 })

  const uncloneable = new Proxy(input(), { get() { throw new Error('uncloneable input') } })
  const rejected = await repo.createEvent(uncloneable as EventInput)
  assert.equal(rejected.kind, 'invalid_input')
})

test('rejects year zero for day and month values', async () => {
  const { repo } = setup()
  assert.equal((await repo.createEvent(input({ date: { kind: 'date', value: '0000-02-01' } }))).kind, 'invalid_input')
  assert.equal((await repo.createEvent(input({ date: { kind: 'month', value: '0000-02' } }))).kind, 'invalid_input')
})

test('distinguishes not found, revision conflict, and invalid input', async () => {
  const { repo } = setup()
  const event = await create(repo)
  assert.equal((await repo.getEvent('missing')).kind, 'not_found')
  assert.equal((await repo.updateTaskProgress(event.eventId, 'P01', 'completed', 8)).kind, 'conflict')
  assert.equal((await repo.updateTaskProgress(event.eventId, 'P01', 'completed', 0)).kind, 'invalid_input')
})

test('maps quota failures to unavailable and leaves existing data unchanged on write failure', async () => {
  const { db, repo } = setup()
  const event = await create(repo)
  const originalPut = db.events.put.bind(db.events)
  db.events.put = (() => Promise.reject(new DOMException('full', 'QuotaExceededError'))) as typeof db.events.put
  const failed = await repo.updateTaskProgress(event.eventId, 'P01', 'completed', 1)
  assert.equal(failed.kind, 'unavailable')
  db.events.put = originalPut as typeof db.events.put
  const after = await repo.getEvent(event.eventId)
  assert.equal(after.kind, 'ok')
  if (after.kind === 'ok') assert.deepEqual(after.value, event)
})

test('keeps existing input and progress when a save transaction fails', async () => {
  const { db, repo } = setup()
  const event = await create(repo)
  const progress = await repo.updateTaskProgress(event.eventId, 'P03', 'completed', 1)
  assert.equal(progress.kind, 'ok')
  const originalPut = db.events.put.bind(db.events)
  db.events.put = (() => Promise.reject(new DOMException('write failed', 'UnknownError'))) as typeof db.events.put
  const failed = await repo.saveEventInput(event.eventId, input({ date: { kind: 'month', value: '2027-03' } }), 2)
  assert.equal(failed.kind, 'unavailable')
  db.events.put = originalPut as typeof db.events.put
  const current = await repo.getEvent(event.eventId)
  assert.equal(current.kind, 'ok')
  if (current.kind === 'ok') {
    assert.deepEqual(current.value.input, input())
    assert.equal(current.value.progressByTask.P03?.status, 'completed')
    assert.equal(current.value.revision, 2)
  }
})

test('does not add a recheck when equipment selections only change order', async () => {
  const { repo } = setup()
  const event = await create(repo)
  const firstSave = await repo.saveEventInput(event.eventId, input({ equipmentCategories: ['tables_chairs', 'other'] }), 1)
  assert.equal(firstSave.kind, 'ok')
  const progress = await repo.updateTaskProgress(event.eventId, 'P09', 'completed', 2)
  assert.equal(progress.kind, 'ok')
  const saved = await repo.saveEventInput(event.eventId, input({ equipmentCategories: ['other', 'tables_chairs'] }), 3)
  assert.equal(saved.kind, 'ok')
  if (saved.kind === 'ok') {
    assert.equal(saved.value.progressByTask.P09?.needsRecheck, false)
    assert.deepEqual(saved.value.progressByTask.P09?.recheckReasonCodes, [])
    assert.equal(saved.value.revision, 4)
  }
})

test('rejects duplicate equipment categories and independent text limits', async () => {
  const { repo } = setup()
  assert.equal((await repo.createEvent(input({ equipmentCategories: ['other', 'other'] }))).kind, 'invalid_input')
  assert.equal((await repo.createEvent(input({ venueNameMemo: '😀'.repeat(101) }))).kind, 'invalid_input')
})
