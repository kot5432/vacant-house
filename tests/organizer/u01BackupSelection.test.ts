import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { EventId, EventRecord } from '../../src/domain/types.ts'
import { checkBackupSelection } from '../../src/features/organizer/u01BackupSelection.ts'

const row = (eventId: string, revision: number) => ({ eventId, revision }) as EventRecord

test('removes deleted events from a selection and reports the removal for the UI', () => {
  const selected = new Map<EventId, number>([['still-here', 2], ['deleted', 1]])
  const result = checkBackupSelection(selected, [row('still-here', 2)])
  assert.deepEqual(result.deletedEventIds, ['deleted'])
  assert.deepEqual([...result.selectedRevisions], [['still-here', 2]])
  assert.deepEqual(result.changedEventIds, [])
})

test('keeps a changed event selected but marks it stale until the user reselects it', () => {
  const selected = new Map<EventId, number>([['changed', 2], ['same', 3]])
  const result = checkBackupSelection(selected, [row('changed', 3), row('same', 3)])
  assert.deepEqual(result.changedEventIds, ['changed'])
  assert.deepEqual([...result.selectedRevisions], [['changed', 2], ['same', 3]])
})
