import type { EventId, EventRecord } from '../../domain/types'

export type BackupSelectionCheck = {
  selectedRevisions: Map<EventId, number>
  deletedEventIds: EventId[]
  changedEventIds: EventId[]
}

export function checkBackupSelection(selectedRevisions: Map<EventId, number>, events: EventRecord[]): BackupSelectionCheck {
  const currentRevisions = new Map(events.map((event) => [event.eventId, event.revision]))
  const deletedEventIds: EventId[] = []
  const changedEventIds: EventId[] = []
  const retained = new Map<EventId, number>()
  for (const [eventId, selectedRevision] of selectedRevisions) {
    const currentRevision = currentRevisions.get(eventId)
    if (currentRevision === undefined) {
      deletedEventIds.push(eventId)
      continue
    }
    retained.set(eventId, selectedRevision)
    if (currentRevision !== selectedRevision) changedEventIds.push(eventId)
  }
  return { selectedRevisions: retained, deletedEventIds, changedEventIds }
}
