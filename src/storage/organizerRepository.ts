import type { OrganizerRepository } from '../domain/repository'
import type {
  Audience,
  EquipmentCategory,
  EventDate,
  EventId,
  EventInput,
  EventRecord,
  BackupEnvelope,
  ImportPreview,
  ImportWarning,
  Known,
  OrganizerForm,
  ParentTaskProgress,
  RecheckCode,
  Region,
  RepoResult,
  TaskId,
  TaskStatus,
  VenueStatus,
} from '../domain/types'
import { organizerDb, type OrganizerDb } from './organizerDb.ts'
import { BackupValidationError, parseBackupV1, serializeBackupV1, warningsForTimestamps } from './backupV1.ts'

export type OrganizerRepositoryCore = OrganizerRepository

const RULES_VERSION = 'design-v1'
const EVENT_TYPES = ['workshop', 'lecture', 'exchange', 'other'] as const satisfies readonly EventInput['eventType'][]
const AUDIENCES = ['minors', 'adults', 'both', 'undecided'] as const satisfies readonly Audience[]
const VENUE_STATUSES = ['undecided', 'candidate', 'confirmed', 'no_physical_venue'] as const satisfies readonly VenueStatus[]
const REGIONS = ['takaoka', 'toyama_other', 'outside_toyama', 'undecided'] as const satisfies readonly Region[]
const ORGANIZER_FORMS = ['solo', 'group', 'undecided'] as const satisfies readonly OrganizerForm[]
const EQUIPMENT_CATEGORIES = ['tables_chairs', 'audio_visual', 'power_internet', 'other'] as const satisfies readonly EquipmentCategory[]
const TASK_IDS = ['P01', 'P02', 'P03', 'P04', 'P05', 'P06', 'P07', 'P08', 'P09', 'P10', 'P11', 'P12'] as const satisfies readonly TaskId[]
const TASK_STATUSES = ['not_started', 'in_progress', 'completed', 'not_applicable'] as const satisfies readonly TaskStatus[]
type ValidationResult = { ok: true } | { ok: false; field: string; detail: string }
const valid = (): ValidationResult => ({ ok: true })
const invalid = (field: string, detail: string): ValidationResult => ({ ok: false, field, detail })
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const isOneOf = <T extends string>(value: unknown, values: readonly T[]): value is T =>
  typeof value === 'string' && values.includes(value as T)
const hasOnlyKeys = (value: Record<string, unknown>, required: readonly string[], optional: readonly string[] = []): boolean => {
  const keys = Object.keys(value)
  return required.every((key) => Object.hasOwn(value, key)) && keys.every((key) => required.includes(key) || optional.includes(key))
}

function validKnown<T>(value: unknown, isValue: (candidate: unknown) => candidate is T): value is Known<T> {
  if (!isObject(value)) return false
  if (value.kind === 'unanswered' || value.kind === 'undecided') {
    return Object.keys(value).length === 1
  }
  return value.kind === 'answered' && Object.keys(value).length === 2 && isValue(value.value)
}

function countGraphemes(value: string): number | null {
  if (typeof Intl.Segmenter !== 'function') return null
  return [...new Intl.Segmenter('ja', { granularity: 'grapheme' }).segment(value)].length
}

function validateOptionalText(value: unknown, field: string, graphemeLimit: number, byteLimit: number): ValidationResult {
  if (value === undefined) return valid()
  if (typeof value !== 'string') return invalid(field, '文字列で入力してください。')
  const graphemes = countGraphemes(value)
  if (graphemes === null) return invalid(field, '書記素数を確認できる環境が必要です。')
  if (graphemes > graphemeLimit) return invalid(field, `${graphemeLimit}書記素以内で入力してください。`)
  if (new TextEncoder().encode(value).byteLength > byteLimit) return invalid(field, `${byteLimit} UTF-8バイト以内で入力してください。`)
  return valid()
}

function validCalendarDate(value: string, pattern: RegExp): boolean {
  if (!pattern.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  if (year < 1) return false
  const date = new Date(0)
  date.setUTCHours(0, 0, 0, 0)
  date.setUTCFullYear(year, month - 1, day)
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
}

function validateDate(value: unknown): value is EventDate {
  if (!isObject(value)) return false
  if (value.kind === 'undecided') return hasOnlyKeys(value, ['kind'])
  if (value.kind === 'date') return hasOnlyKeys(value, ['kind', 'value']) && typeof value.value === 'string' && validCalendarDate(value.value, /^\d{4}-\d{2}-\d{2}$/)
  if (value.kind === 'month') return hasOnlyKeys(value, ['kind', 'value']) && typeof value.value === 'string' && validCalendarDate(`${value.value}-01`, /^\d{4}-\d{2}-\d{2}$/) && /^\d{4}-\d{2}$/.test(value.value)
  return false
}

function validateInput(value: unknown): ValidationResult {
  if (!isObject(value)) return invalid('input', 'イベント入力が正しい形式ではありません。')
  const requiredKeys = ['eventType', 'audience', 'date', 'venueStatus', 'region', 'organizerForm', 'attendeeCount', 'responsible', 'equipmentNeed', 'equipmentCategories', 'venueCategory', 'facilityUsersAge']
  if (!hasOnlyKeys(value, requiredKeys, ['venueNameMemo', 'optionalDescription'])) return invalid('input', '入力項目が不足しているか、未対応の項目が含まれています。')
  if (!isOneOf(value.eventType, EVENT_TYPES)) return invalid('eventType', 'イベント種別を確認してください。')
  if (!isOneOf(value.audience, AUDIENCES)) return invalid('audience', '参加対象を確認してください。')
  if (!validateDate(value.date)) return invalid('date', '開催時期を確認してください。')
  if (!isOneOf(value.venueStatus, VENUE_STATUSES)) return invalid('venueStatus', '会場の状態を確認してください。')
  if (!isOneOf(value.region, REGIONS)) return invalid('region', '地域を確認してください。')
  if (!isOneOf(value.organizerForm, ORGANIZER_FORMS)) return invalid('organizerForm', '主催形態を確認してください。')
  if (!validKnown(value.attendeeCount, (candidate): candidate is number => typeof candidate === 'number' && Number.isSafeInteger(candidate) && candidate >= 1)) {
    return invalid('attendeeCount', '参加人数は未回答・未定、または正の整数で入力してください。')
  }
  if (!validKnown(value.responsible, (candidate): candidate is 'decided' | 'not_decided' => isOneOf(candidate, ['decided', 'not_decided']))) return invalid('responsible', '責任者の状態を確認してください。')
  if (!validKnown(value.equipmentNeed, (candidate): candidate is 'yes' | 'none_identified' => isOneOf(candidate, ['yes', 'none_identified']))) return invalid('equipmentNeed', '設備の状態を確認してください。')
  if (!validKnown(value.venueCategory, (candidate): candidate is 'takaoka_community_center' | 'other' => isOneOf(candidate, ['takaoka_community_center', 'other']))) return invalid('venueCategory', '会場分類を確認してください。')
  if (!validKnown(value.facilityUsersAge, (candidate): candidate is 'minors_only' | 'includes_adults' => isOneOf(candidate, ['minors_only', 'includes_adults']))) return invalid('facilityUsersAge', '施設利用者の年齢区分を確認してください。')
  if (!Array.isArray(value.equipmentCategories) || value.equipmentCategories.some((category) => !isOneOf(category, EQUIPMENT_CATEGORIES)) || new Set(value.equipmentCategories).size !== value.equipmentCategories.length) {
    return invalid('equipmentCategories', '設備分類は既知の値を重複なく選んでください。')
  }
  if (value.equipmentNeed.kind !== 'answered' || value.equipmentNeed.value !== 'yes') {
    if (value.equipmentCategories.length > 0) return invalid('equipmentCategories', '設備が未回答または不要の場合、設備分類は空にしてください。')
  }
  const memo = validateOptionalText(value.venueNameMemo, 'venueNameMemo', 100, 4096)
  if (!memo.ok) return memo
  const description = validateOptionalText(value.optionalDescription, 'optionalDescription', 500, 16384)
  if (!description.ok) return description
  return valid()
}

function deepEqual(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) return true
  if (Array.isArray(left) && Array.isArray(right)) {
    return left.length === right.length && left.every((item, index) => deepEqual(item, right[index]))
  }
  if (!isObject(left) || !isObject(right)) return false
  const leftKeys = Object.keys(left).sort()
  const rightKeys = Object.keys(right).sort()
  return leftKeys.length === rightKeys.length && leftKeys.every((key, index) => key === rightKeys[index] && deepEqual(left[key], right[key]))
}

const CHANGED_RECHECKS: Array<{ code: RecheckCode; tasks: readonly TaskId[]; changed: (before: EventInput, after: EventInput) => boolean }> = [
  { code: 'RECHECK_EVENT_TYPE_CHANGED', tasks: ['P01', 'P06', 'P09', 'P10'], changed: (a, b) => !deepEqual(a.eventType, b.eventType) },
  { code: 'RECHECK_AUDIENCE_CHANGED', tasks: ['P02', 'P05', 'P11'], changed: (a, b) => !deepEqual(a.audience, b.audience) },
  { code: 'RECHECK_DATE_CHANGED', tasks: ['P03', 'P06', 'P10', 'P11', 'P12'], changed: (a, b) => !deepEqual(a.date, b.date) },
  { code: 'RECHECK_ORGANIZER_CHANGED', tasks: ['P04', 'P05', 'P06'], changed: (a, b) => !deepEqual(a.organizerForm, b.organizerForm) || !deepEqual(a.responsible, b.responsible) },
  { code: 'RECHECK_VENUE_CHANGED', tasks: ['P07', 'P08', 'P09', 'P11', 'P12'], changed: (a, b) => !deepEqual(a.venueStatus, b.venueStatus) || !deepEqual(a.region, b.region) || !deepEqual(a.venueCategory, b.venueCategory) || !deepEqual(a.facilityUsersAge, b.facilityUsersAge) || !deepEqual(a.venueNameMemo, b.venueNameMemo) },
  { code: 'RECHECK_EQUIPMENT_CHANGED', tasks: ['P07', 'P09'], changed: (a, b) => !deepEqual(a.equipmentNeed, b.equipmentNeed) || !sameCategories(a.equipmentCategories, b.equipmentCategories) },
  { code: 'RECHECK_ATTENDEE_COUNT_CHANGED', tasks: ['P02', 'P05', 'P07', 'P09'], changed: (a, b) => !deepEqual(a.attendeeCount, b.attendeeCount) },
]

function sameCategories(left: EquipmentCategory[], right: EquipmentCategory[]): boolean {
  return left.length === right.length && left.every((category) => right.includes(category))
}

function invalidResult(result: Extract<ValidationResult, { ok: false }>): RepoResult<never> {
  return { kind: 'invalid_input', field: result.field, detail: result.detail }
}

function errorResult(error: unknown): RepoResult<never> {
  const name = error instanceof Error ? error.name : ''
  const code = isObject(error) && typeof error.code === 'number' ? error.code : undefined
  if (name === 'QuotaExceededError' || code === 22 || code === 1014) {
    return { kind: 'unavailable', detail: '保存容量が不足しています。空き容量を確認して再試行してください。' }
  }
  return { kind: 'unavailable', detail: 'ブラウザー内の保存領域を利用できませんでした。ブラウザー設定を確認して再試行してください。' }
}

function validRevision(revision: number): boolean {
  return Number.isSafeInteger(revision) && revision >= 1
}

export class DexieOrganizerRepository implements OrganizerRepository {
  private readonly db: OrganizerDb
  private readonly importPreviews = new Map<string, { events: EventRecord[]; exportedAt: string; conflictingEventIds: string[]; warnings: ImportWarning[] }>()
  private readonly confirmingPreviews = new Set<string>()

  constructor(db: OrganizerDb = organizerDb) {
    this.db = db
  }

  async listEvents(): Promise<RepoResult<EventRecord[]>> {
    try {
      const events = await this.db.events.toArray()
      events.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.eventId.localeCompare(b.eventId))
      return { kind: 'ok', value: events }
    } catch (error) {
      return errorResult(error)
    }
  }

  async getEvent(eventId: EventId): Promise<RepoResult<EventRecord>> {
    if (typeof eventId !== 'string' || eventId.trim() === '') return { kind: 'invalid_input', field: 'eventId', detail: 'イベントIDが必要です。' }
    try {
      const event = await this.db.events.get(eventId)
      return event ? { kind: 'ok', value: event } : { kind: 'not_found' }
    } catch (error) {
      return errorResult(error)
    }
  }

  async createEvent(input: EventInput): Promise<RepoResult<EventRecord>> {
    let inputSnapshot: EventInput
    try {
      inputSnapshot = structuredClone(input)
    } catch {
      return { kind: 'invalid_input', field: 'input', detail: 'イベント入力を安全に読み取れませんでした。' }
    }
    const validation = validateInput(inputSnapshot)
    if (!validation.ok) return invalidResult(validation)
    const now = new Date().toISOString()
    const event: EventRecord = {
      eventId: crypto.randomUUID(),
      schemaVersion: 1,
      rulesVersionAtLastReview: RULES_VERSION,
      revision: 1,
      createdAt: now,
      updatedAt: now,
      input: inputSnapshot,
      progressByTask: {},
    }
    try {
      await this.db.transaction('rw', this.db.events, async () => {
        await this.db.events.add(event)
      })
      return { kind: 'ok', value: event }
    } catch (error) {
      return errorResult(error)
    }
  }

  async updateTaskProgress(eventId: EventId, taskId: TaskId, status: TaskStatus, expectedRevision: number): Promise<RepoResult<EventRecord>> {
    if (typeof eventId !== 'string' || eventId.trim() === '') return { kind: 'invalid_input', field: 'eventId', detail: 'イベントIDが必要です。' }
    if (!isOneOf(taskId, TASK_IDS)) return { kind: 'invalid_input', field: 'taskId', detail: '親タスクを確認してください。' }
    if (!isOneOf(status, TASK_STATUSES)) return { kind: 'invalid_input', field: 'status', detail: '進捗状態を確認してください。' }
    if (!validRevision(expectedRevision)) return { kind: 'invalid_input', field: 'expectedRevision', detail: 'revisionが正しくありません。' }
    try {
      return await this.db.transaction('rw', this.db.events, async () => {
        const current = await this.db.events.get(eventId)
        if (!current) return { kind: 'not_found' }
        if (current.revision !== expectedRevision) return { kind: 'conflict', latestRevision: current.revision }
        const previous = current.progressByTask[taskId]
        const progress: ParentTaskProgress = {
          taskId,
          status,
          needsRecheck: previous?.needsRecheck ?? false,
          recheckReasonCodes: previous ? [...previous.recheckReasonCodes] : [],
          updatedAt: new Date().toISOString(),
        }
        const next = { ...current, revision: current.revision + 1, updatedAt: progress.updatedAt, progressByTask: { ...current.progressByTask, [taskId]: progress } }
        await this.db.events.put(next)
        return { kind: 'ok', value: next }
      })
    } catch (error) {
      return errorResult(error)
    }
  }

  async clearRecheck(eventId: EventId, taskId: TaskId, expectedRevision: number): Promise<RepoResult<EventRecord>> {
    if (typeof eventId !== 'string' || eventId.trim() === '') return { kind: 'invalid_input', field: 'eventId', detail: 'イベントIDが必要です。' }
    if (!isOneOf(taskId, TASK_IDS)) return { kind: 'invalid_input', field: 'taskId', detail: '親タスクを確認してください。' }
    if (!validRevision(expectedRevision)) return { kind: 'invalid_input', field: 'expectedRevision', detail: 'revisionが正しくありません。' }
    try {
      return await this.db.transaction('rw', this.db.events, async () => {
        const current = await this.db.events.get(eventId)
        if (!current) return { kind: 'not_found' }
        if (current.revision !== expectedRevision) return { kind: 'conflict', latestRevision: current.revision }
        const previous = current.progressByTask[taskId]
        if (!previous?.needsRecheck) return { kind: 'ok', value: current }
        const now = new Date().toISOString()
        const progress: ParentTaskProgress = { ...previous, needsRecheck: false, recheckReasonCodes: [], updatedAt: now }
        const next = { ...current, revision: current.revision + 1, updatedAt: now, progressByTask: { ...current.progressByTask, [taskId]: progress } }
        await this.db.events.put(next)
        return { kind: 'ok', value: next }
      })
    } catch (error) {
      return errorResult(error)
    }
  }

  async saveEventInput(eventId: EventId, input: EventInput, expectedRevision: number): Promise<RepoResult<EventRecord>> {
    if (typeof eventId !== 'string' || eventId.trim() === '') return { kind: 'invalid_input', field: 'eventId', detail: 'イベントIDが必要です。' }
    if (!validRevision(expectedRevision)) return { kind: 'invalid_input', field: 'expectedRevision', detail: 'revisionが正しくありません。' }
    let inputSnapshot: EventInput
    try {
      inputSnapshot = structuredClone(input)
    } catch {
      return { kind: 'invalid_input', field: 'input', detail: 'イベント入力を安全に読み取れませんでした。' }
    }
    const validation = validateInput(inputSnapshot)
    if (!validation.ok) return invalidResult(validation)
    try {
      return await this.db.transaction('rw', this.db.events, async () => {
        const current = await this.db.events.get(eventId)
        if (!current) return { kind: 'not_found' }
        if (current.revision !== expectedRevision) return { kind: 'conflict', latestRevision: current.revision }
        if (deepEqual(current.input, inputSnapshot)) return { kind: 'ok', value: current }
        const progressByTask = { ...current.progressByTask }
        const now = new Date().toISOString()
        for (const change of CHANGED_RECHECKS) {
          if (!change.changed(current.input, inputSnapshot)) continue
          for (const taskId of change.tasks) {
            const previous = progressByTask[taskId]
            if (!previous || (previous.status !== 'completed' && previous.status !== 'not_applicable')) continue
            const codes = new Set(previous.recheckReasonCodes)
            codes.add(change.code)
            progressByTask[taskId] = { ...previous, needsRecheck: true, recheckReasonCodes: [...codes], updatedAt: now }
          }
        }
        const next = { ...current, input: inputSnapshot, progressByTask, revision: current.revision + 1, updatedAt: now }
        await this.db.events.put(next)
        return { kind: 'ok', value: next }
      })
    } catch (error) {
      return errorResult(error)
    }
  }

  async deleteEvent(eventId: EventId, expectedRevision: number): Promise<RepoResult<void>> {
    if (typeof eventId !== 'string' || eventId.trim() === '') return { kind: 'invalid_input', field: 'eventId', detail: 'イベントIDが必要です。' }
    if (!validRevision(expectedRevision)) return { kind: 'invalid_input', field: 'expectedRevision', detail: 'revisionが正しくありません。' }
    try {
      return await this.db.transaction('rw', this.db.events, async () => {
        const current = await this.db.events.get(eventId)
        if (!current) return { kind: 'not_found' }
        if (current.revision !== expectedRevision) return { kind: 'conflict', latestRevision: current.revision }
        await this.db.events.delete(eventId)
        return { kind: 'ok', value: undefined }
      })
    } catch (error) {
      return errorResult(error)
    }
  }

  async exportSelected(eventIds: EventId[]): Promise<RepoResult<BackupEnvelope>> {
    if (!Array.isArray(eventIds) || eventIds.length < 1 || eventIds.length > 100 || eventIds.some((id) => typeof id !== 'string' || id.trim() === '') || new Set(eventIds).size !== eventIds.length) {
      return { kind: 'invalid_input', field: 'eventIds', detail: '1〜100件の異なる保存済みイベントを選択してください。' }
    }
    try {
      const snapshot = await this.db.transaction('r', this.db.events, async () => this.db.events.bulkGet([...eventIds]))
      if (snapshot.some((event) => event === undefined)) return { kind: 'not_found' }
      const envelope: BackupEnvelope = {
        formatId: 'toyama-community-event-prep-backup',
        exportSchemaVersion: 1,
        exportedAt: new Date().toISOString(),
        sourceBuildId: 'toyama-community-events@0.1.0',
        eventCount: snapshot.length,
        events: snapshot as EventRecord[],
      }
      const bytes = serializeBackupV1(envelope)
      parseBackupV1(bytes)
      return { kind: 'ok', value: envelope }
    } catch (error) {
      if (error instanceof BackupValidationError) return { kind: 'invalid_input', field: 'events', detail: error.message }
      return errorResult(error)
    }
  }

  async previewImport(bytes: Uint8Array): Promise<RepoResult<ImportPreview>> {
    let byteSnapshot: Uint8Array
    try { byteSnapshot = new Uint8Array(bytes) } catch {
      return { kind: 'unsupported_backup', detail: 'バックアップファイルを読み取れません。' }
    }
    let parsed: ReturnType<typeof parseBackupV1>
    try { parsed = parseBackupV1(byteSnapshot) } catch (error) {
      return { kind: 'unsupported_backup', detail: error instanceof Error ? error.message : 'バックアップを検証できません。' }
    }
    try {
      const existingIds = await this.db.events.toCollection().primaryKeys()
      const existing = new Set(existingIds)
      const conflictingEventIds = parsed.envelope.events.filter((event) => existing.has(event.eventId)).map((event) => event.eventId)
      const previewId = crypto.randomUUID()
      const stored = { events: structuredClone(parsed.envelope.events), exportedAt: parsed.envelope.exportedAt, conflictingEventIds, warnings: structuredClone(parsed.warnings) }
      if (this.importPreviews.size >= 20) {
        const oldestPreviewId = this.importPreviews.keys().next().value
        if (oldestPreviewId) this.importPreviews.delete(oldestPreviewId)
      }
      this.importPreviews.set(previewId, stored)
      return { kind: 'ok', value: { previewId, events: structuredClone(stored.events), conflictingEventIds: [...conflictingEventIds], warnings: structuredClone(stored.warnings) } }
    } catch (error) {
      return errorResult(error)
    }
  }

  async confirmImport(previewId: string): Promise<RepoResult<EventRecord[]>> {
    if (typeof previewId !== 'string' || previewId.trim() === '') return { kind: 'invalid_input', field: 'previewId', detail: '復元内容をもう一度確認してください。' }
    const pending = this.importPreviews.get(previewId)
    if (!pending) return { kind: 'not_found' }
    if (this.confirmingPreviews.has(previewId)) return { kind: 'conflict' }
    this.confirmingPreviews.add(previewId)
    try {
      const result = await this.db.transaction('rw', this.db.events, async () => {
        const currentWarnings = warningsForTimestamps(pending.exportedAt, pending.events)
        if (JSON.stringify(currentWarnings) !== JSON.stringify(pending.warnings)) return { kind: 'conflict' as const }
        const currentIds = new Set(await this.db.events.toCollection().primaryKeys())
        const currentConflicts = pending.events.filter((event) => currentIds.has(event.eventId)).map((event) => event.eventId).sort()
        if (JSON.stringify(currentConflicts) !== JSON.stringify([...pending.conflictingEventIds].sort())) return { kind: 'conflict' as const }
        const now = new Date().toISOString()
        const usedIds = new Set(currentIds)
        const restored = pending.events.map((source) => {
          let eventId = source.eventId
          if (usedIds.has(eventId)) {
            do { eventId = crypto.randomUUID() } while (usedIds.has(eventId))
          }
          usedIds.add(eventId)
          return {
            ...structuredClone(source),
            eventId,
            revision: 1,
            createdAt: now,
            updatedAt: now,
            importedFrom: {
              originalEventId: source.eventId,
              originalCreatedAt: source.createdAt,
              originalUpdatedAt: source.updatedAt,
              importedAt: now,
            },
          } satisfies EventRecord
        })
        if (restored.length) await this.db.events.bulkAdd(restored)
        return { kind: 'ok' as const, value: restored }
      })
      if (result.kind === 'ok') this.importPreviews.delete(previewId)
      return result
    } catch (error) {
      return errorResult(error)
    } finally {
      this.confirmingPreviews.delete(previewId)
    }
  }
}

export const organizerRepository: OrganizerRepositoryCore = new DexieOrganizerRepository()
