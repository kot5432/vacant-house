import type {
  BackupEnvelope,
  EventId,
  EventInput,
  EventRecord,
  ImportPreview,
  RepoResult,
  TaskId,
  TaskStatus,
} from './types'

export interface OrganizerRepository {
  listEvents(): Promise<RepoResult<EventRecord[]>>
  getEvent(eventId: EventId): Promise<RepoResult<EventRecord>>
  createEvent(input: EventInput): Promise<RepoResult<EventRecord>>
  updateTaskProgress(
    eventId: EventId,
    taskId: TaskId,
    status: TaskStatus,
    expectedRevision: number,
  ): Promise<RepoResult<EventRecord>>
  clearRecheck(
    eventId: EventId,
    taskId: TaskId,
    expectedRevision: number,
  ): Promise<RepoResult<EventRecord>>
  saveEventInput(
    eventId: EventId,
    input: EventInput,
    expectedRevision: number,
  ): Promise<RepoResult<EventRecord>>
  deleteEvent(eventId: EventId, expectedRevision: number): Promise<RepoResult<void>>
  exportSelected(eventIds: EventId[]): Promise<RepoResult<BackupEnvelope>>
  previewImport(bytes: Uint8Array): Promise<RepoResult<ImportPreview>>
  confirmImport(previewId: string): Promise<RepoResult<EventRecord[]>>
}
