export type EventId = string

export type TaskId =
  | 'P01'
  | 'P02'
  | 'P03'
  | 'P04'
  | 'P05'
  | 'P06'
  | 'P07'
  | 'P08'
  | 'P09'
  | 'P10'
  | 'P11'
  | 'P12'

export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'not_applicable'

export type Known<T> =
  | { kind: 'unanswered' }
  | { kind: 'undecided' }
  | { kind: 'answered'; value: T }

export type EventDate =
  | { kind: 'date'; value: string }
  | { kind: 'month'; value: string }
  | { kind: 'undecided' }

export type EventType = 'workshop' | 'lecture' | 'exchange' | 'other'
export type Audience = 'minors' | 'adults' | 'both' | 'undecided'
export type VenueStatus = 'undecided' | 'candidate' | 'confirmed' | 'no_physical_venue'
export type Region = 'takaoka' | 'toyama_other' | 'outside_toyama' | 'undecided'
export type OrganizerForm = 'solo' | 'group' | 'undecided'
export type EquipmentCategory = 'tables_chairs' | 'audio_visual' | 'power_internet' | 'other'
export type VenueCategory = 'takaoka_community_center' | 'other'
export type FacilityUsersAge = 'minors_only' | 'includes_adults'

export type EventInput = {
  eventType: EventType
  audience: Audience
  date: EventDate
  venueStatus: VenueStatus
  region: Region
  organizerForm: OrganizerForm
  attendeeCount: Known<number>
  responsible: Known<'decided' | 'not_decided'>
  equipmentNeed: Known<'yes' | 'none_identified'>
  equipmentCategories: EquipmentCategory[]
  venueCategory: Known<VenueCategory>
  facilityUsersAge: Known<FacilityUsersAge>
  venueNameMemo?: string
  optionalDescription?: string
}

export type RecheckCode =
  | 'RECHECK_EVENT_TYPE_CHANGED'
  | 'RECHECK_AUDIENCE_CHANGED'
  | 'RECHECK_DATE_CHANGED'
  | 'RECHECK_ORGANIZER_CHANGED'
  | 'RECHECK_VENUE_CHANGED'
  | 'RECHECK_EQUIPMENT_CHANGED'
  | 'RECHECK_ATTENDEE_COUNT_CHANGED'
  | 'RECHECK_OFFICIAL_SOURCE_CHANGED'

export type ParentTaskProgress = {
  taskId: TaskId
  status: TaskStatus
  needsRecheck: boolean
  recheckReasonCodes: RecheckCode[]
  updatedAt: string
}

export type ImportedFrom = {
  originalEventId: EventId
  originalCreatedAt: string
  originalUpdatedAt: string
  importedAt: string
}

export type EventRecord = {
  eventId: EventId
  schemaVersion: 1
  rulesVersionAtLastReview: string
  revision: number
  createdAt: string
  updatedAt: string
  input: EventInput
  progressByTask: Partial<Record<TaskId, ParentTaskProgress>>
  importedFrom?: ImportedFrom
}

export type BackupEnvelope = {
  formatId: 'toyama-community-event-prep-backup'
  exportSchemaVersion: 1
  exportedAt: string
  sourceBuildId: string
  eventCount: number
  events: EventRecord[]
}

export type ImportPreview = {
  previewId: string
  events: EventRecord[]
  conflictingEventIds: EventId[]
  warnings: ImportWarning[]
}

export type ImportWarning =
  | { kind: 'future_exported_at'; exportedAt: string }
  | { kind: 'future_event_timestamps'; events: Array<{ eventId: EventId; timestamps: string[] }> }

export type RepoResult<T> =
  | { kind: 'ok'; value: T }
  | { kind: 'invalid_input'; field?: string; detail: string }
  | { kind: 'conflict'; latestRevision?: number }
  | { kind: 'not_found' }
  | { kind: 'unavailable'; detail: string }
  | { kind: 'unsupported_backup'; detail: string }
  | { kind: 'cancelled' }
