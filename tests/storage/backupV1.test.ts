import 'fake-indexeddb/auto'
import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import type { BackupEnvelope, EventInput } from '../../src/domain/types.ts'
import { OrganizerDb } from '../../src/storage/organizerDb.ts'
import { DexieOrganizerRepository } from '../../src/storage/organizerRepository.ts'
import { parseBackupV1 } from '../../src/storage/backupV1.ts'

const databases: OrganizerDb[] = []
let sequence = 0
const setup = () => {
  const db = new OrganizerDb(`backup-test-${Date.now()}-${sequence++}`)
  databases.push(db)
  return { db, repo: new DexieOrganizerRepository(db) }
}

afterEach(async () => Promise.all(databases.splice(0).map(async (db) => { try { await db.delete() } catch { db.close() } })))

function input(): EventInput {
  return {
    eventType: 'workshop', audience: 'adults', date: { kind: 'date', value: '2027-06-15' }, venueStatus: 'candidate', region: 'takaoka',
    organizerForm: 'group', attendeeCount: { kind: 'answered', value: 12 }, responsible: { kind: 'answered', value: 'decided' },
    equipmentNeed: { kind: 'answered', value: 'yes' }, equipmentCategories: [], venueCategory: { kind: 'answered', value: 'other' },
    facilityUsersAge: { kind: 'answered', value: 'includes_adults' },
  }
}

const bytesOf = (value: unknown) => new TextEncoder().encode(JSON.stringify(value))
async function exported(repo: DexieOrganizerRepository): Promise<BackupEnvelope> {
  const created = await repo.createEvent(input())
  assert.equal(created.kind, 'ok')
  if (created.kind !== 'ok') throw new Error('create fixture failed')
  const result = await repo.exportSelected([created.value.eventId])
  assert.equal(result.kind, 'ok')
  if (result.kind !== 'ok') throw new Error('export fixture failed')
  return result.value
}

test('exports selected records and rejects empty, duplicate, and missing selections', async () => {
  const { repo } = setup()
  const event = await repo.createEvent(input())
  assert.equal(event.kind, 'ok')
  if (event.kind !== 'ok') return
  const backup = await repo.exportSelected([event.value.eventId])
  assert.equal(backup.kind, 'ok')
  if (backup.kind === 'ok') assert.equal(backup.value.eventCount, 1)
  assert.equal((await repo.exportSelected([])).kind, 'invalid_input')
  assert.equal((await repo.exportSelected([event.value.eventId, event.value.eventId])).kind, 'invalid_input')
  assert.equal((await repo.exportSelected(['missing'])).kind, 'not_found')
})

test('preview with no future timestamp warning does not write before explicit confirmation', async () => {
  const source = setup()
  const envelope = await exported(source.repo)
  const target = setup()
  const preview = await target.repo.previewImport(bytesOf(envelope))
  assert.equal(preview.kind, 'ok')
  if (preview.kind !== 'ok') return
  assert.deepEqual(preview.value.warnings, [])
  assert.equal((await target.repo.listEvents()).kind, 'ok')
  const before = await target.db.events.count()
  assert.equal(before, 0)
  const restored = await target.repo.confirmImport(preview.value.previewId)
  assert.equal(restored.kind, 'ok')
  assert.equal(await target.db.events.count(), 1)
})

test('future exported and saved timestamps become structured warnings and preview alone keeps DB unchanged', async () => {
  const source = setup()
  const envelope = await exported(source.repo)
  const future = '2999-01-01T00:00:00.000Z'
  envelope.exportedAt = future
  envelope.events[0].createdAt = future
  envelope.events[0].updatedAt = future
  const target = setup()
  const preview = await target.repo.previewImport(bytesOf(envelope))
  assert.equal(preview.kind, 'ok')
  if (preview.kind !== 'ok') return
  assert.deepEqual(preview.value.warnings.map((warning) => warning.kind), ['future_exported_at', 'future_event_timestamps'])
  assert.deepEqual(preview.value.warnings[1], { kind: 'future_event_timestamps', events: [{ eventId: envelope.events[0].eventId, timestamps: [future, future] }] })
  assert.equal(await target.db.events.count(), 0)
  const approved = await target.repo.confirmImport(preview.value.previewId)
  assert.equal(approved.kind, 'ok')
  assert.equal(await target.db.events.count(), 1)
})

test('future progress timestamps survive restore, re-export, and a second restore with ADR-018 direct provenance', async () => {
  const source = setup()
  const envelope = await exported(source.repo)
  const future = '2999-01-01T00:00:00.123456Z'
  envelope.events[0].progressByTask.P03 = {
    taskId: 'P03', status: 'completed', needsRecheck: true,
    recheckReasonCodes: ['RECHECK_DATE_CHANGED'], updatedAt: future,
  }
  const firstTarget = setup()
  const firstPreview = await firstTarget.repo.previewImport(bytesOf(envelope))
  assert.equal(firstPreview.kind, 'ok')
  if (firstPreview.kind !== 'ok') return
  assert.equal(firstPreview.value.warnings[0]?.kind, 'future_event_timestamps')
  const firstRestore = await firstTarget.repo.confirmImport(firstPreview.value.previewId)
  assert.equal(firstRestore.kind, 'ok')
  if (firstRestore.kind !== 'ok') return
  const restored = firstRestore.value[0]
  assert.equal(restored.createdAt, restored.updatedAt)
  assert.notEqual(restored.createdAt, envelope.events[0].createdAt)
  assert.equal(restored.progressByTask.P03?.updatedAt, future)
  assert.equal(restored.importedFrom?.originalCreatedAt, envelope.events[0].createdAt)
  assert.equal(restored.importedFrom?.originalUpdatedAt, envelope.events[0].updatedAt)

  const reExport = await firstTarget.repo.exportSelected([restored.eventId])
  assert.equal(reExport.kind, 'ok')
  if (reExport.kind !== 'ok') return
  const secondTarget = setup()
  const secondPreview = await secondTarget.repo.previewImport(bytesOf(reExport.value))
  assert.equal(secondPreview.kind, 'ok')
  if (secondPreview.kind !== 'ok') return
  const futureWarning = secondPreview.value.warnings.find((warning) => warning.kind === 'future_event_timestamps')
  assert.ok(futureWarning && futureWarning.events.some((event) => event.eventId === restored.eventId && event.timestamps.includes(future)))
  const secondRestore = await secondTarget.repo.confirmImport(secondPreview.value.previewId)
  assert.equal(secondRestore.kind, 'ok')
  if (secondRestore.kind !== 'ok') return
  assert.equal(secondRestore.value[0].createdAt, secondRestore.value[0].updatedAt)
  assert.equal(secondRestore.value[0].progressByTask.P03?.updatedAt, future)
  assert.equal(secondRestore.value[0].importedFrom?.originalCreatedAt, restored.createdAt)
  assert.equal(secondRestore.value[0].importedFrom?.originalUpdatedAt, restored.updatedAt)
})

test('rejects duplicate JSON object keys including escaped Unicode aliases', () => {
  const duplicate = '{"a":1,"\\u0061":2}'
  assert.throws(() => parseBackupV1(new TextEncoder().encode(duplicate)), /JSON構文または重複キー/)
})

test('rejects malformed UTF-8, oversized files, unsupported versions, and mismatched counts', async () => {
  const target = setup()
  assert.equal((await target.repo.previewImport(new Uint8Array([0xc3, 0x28]))).kind, 'unsupported_backup')
  assert.equal((await target.repo.previewImport(new Uint8Array(2_097_153))).kind, 'unsupported_backup')
  const source = setup()
  const envelope = await exported(source.repo)
  assert.equal((await target.repo.previewImport(bytesOf({ ...envelope, exportSchemaVersion: 2 }))).kind, 'unsupported_backup')
  assert.equal((await target.repo.previewImport(bytesOf({ ...envelope, eventCount: 0 }))).kind, 'unsupported_backup')
  assert.equal(await target.db.events.count(), 0)
})

test('rejects duplicate event IDs and progress key mismatches without partial preview', async () => {
  const source = setup()
  const envelope = await exported(source.repo)
  const duplicate = { ...envelope, eventCount: 2, events: [envelope.events[0], { ...envelope.events[0] }] }
  const target = setup()
  assert.equal((await target.repo.previewImport(bytesOf(duplicate))).kind, 'unsupported_backup')
  const mismatched = structuredClone(envelope)
  mismatched.events[0].progressByTask.P01 = { taskId: 'P02', status: 'completed', needsRecheck: false, recheckReasonCodes: [], updatedAt: '2026-01-01T00:00:00.000Z' }
  assert.equal((await target.repo.previewImport(bytesOf(mismatched))).kind, 'unsupported_backup')
  assert.equal(await target.db.events.count(), 0)
})

test('rejects unsupported and invalid backup data without changing existing records', async () => {
  const target = setup()
  const existing = await target.repo.createEvent(input())
  assert.equal(existing.kind, 'ok')
  const before = await target.db.events.toArray()
  const invalid = { formatId: 'toyama-community-event-prep-backup', exportSchemaVersion: 1, exportedAt: '0000-01-01T00:00:00Z', sourceBuildId: 'x', eventCount: 0, events: [] }
  const result = await target.repo.previewImport(bytesOf(invalid))
  assert.equal(result.kind, 'unsupported_backup')
  assert.deepEqual(await target.db.events.toArray(), before)
})

test('compares timestamp ordering below millisecond precision and rejects reversed instants', async () => {
  const source = setup()
  const envelope = await exported(source.repo)
  envelope.events[0].createdAt = '2027-01-01T00:00:00.0009Z'
  envelope.events[0].updatedAt = '2027-01-01T00:00:00.0001Z'
  const target = setup()
  const result = await target.repo.previewImport(bytesOf(envelope))
  assert.equal(result.kind, 'unsupported_backup')
  assert.equal(await target.db.events.count(), 0)
})

test('failed bulk import keeps all existing events and adds none', async () => {
  const source = setup()
  const first = await source.repo.createEvent(input())
  const second = await source.repo.createEvent(input())
  assert.equal(first.kind, 'ok')
  assert.equal(second.kind, 'ok')
  if (first.kind !== 'ok' || second.kind !== 'ok') return
  const exportResult = await source.repo.exportSelected([first.value.eventId, second.value.eventId])
  assert.equal(exportResult.kind, 'ok')
  if (exportResult.kind !== 'ok') return
  const envelope = exportResult.value
  const target = setup()
  const existing = await target.repo.createEvent(input())
  assert.equal(existing.kind, 'ok')
  const preview = await target.repo.previewImport(bytesOf(envelope))
  assert.equal(preview.kind, 'ok')
  if (preview.kind !== 'ok') return
  const before = await target.db.events.toArray()
  const bulkAdd = target.db.events.bulkAdd.bind(target.db.events)
  target.db.events.bulkAdd = (async (records, ...args) => {
    await bulkAdd((records as typeof before).slice(0, 1), ...args)
    throw new DOMException('quota', 'QuotaExceededError')
  }) as typeof target.db.events.bulkAdd
  const failed = await target.repo.confirmImport(preview.value.previewId)
  target.db.events.bulkAdd = bulkAdd
  assert.equal(failed.kind, 'unavailable')
  assert.deepEqual(await target.db.events.toArray(), before)
})

test('imports ID conflicts as new revision-one copies and refuses changed collision classification', async () => {
  const source = setup()
  const envelope = await exported(source.repo)
  const target = setup()
  const original = envelope.events[0]
  await target.db.events.add(original)
  const preview = await target.repo.previewImport(bytesOf(envelope))
  assert.equal(preview.kind, 'ok')
  if (preview.kind !== 'ok') return
  assert.deepEqual(preview.value.conflictingEventIds, [original.eventId])
  const result = await target.repo.confirmImport(preview.value.previewId)
  assert.equal(result.kind, 'ok')
  assert.equal(await target.db.events.count(), 2)
  if (result.kind === 'ok') {
    assert.equal(result.value[0].revision, 1)
    assert.notEqual(result.value[0].eventId, original.eventId)
    assert.equal(result.value[0].importedFrom?.originalEventId, original.eventId)
  }
  const secondEnvelope: BackupEnvelope = { ...envelope, eventCount: 2, events: [envelope.events[0], { ...envelope.events[0], eventId: 'new-source-event' }] }
  const second = await target.repo.previewImport(bytesOf(secondEnvelope))
  assert.equal(second.kind, 'ok')
  if (second.kind !== 'ok') return
  const after = await target.repo.createEvent(input())
  assert.equal(after.kind, 'ok')
  if (after.kind === 'ok') await target.db.events.put({ ...after.value, eventId: 'new-source-event' })
  const stale = await target.repo.confirmImport(second.value.previewId)
  assert.equal(stale.kind, 'conflict')
})
