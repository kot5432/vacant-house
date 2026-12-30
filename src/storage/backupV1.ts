import type { BackupEnvelope, EventInput, EventRecord, ImportWarning } from '../domain/types'

const FORMAT_ID = 'toyama-community-event-prep-backup'
const MAX_BYTES = 2_097_152
const MAX_EVENTS = 100
const TASK_IDS = ['P01', 'P02', 'P03', 'P04', 'P05', 'P06', 'P07', 'P08', 'P09', 'P10', 'P11', 'P12'] as const
const TASK_STATUSES = ['not_started', 'in_progress', 'completed', 'not_applicable'] as const
const RECHECK_CODES = [
  'RECHECK_EVENT_TYPE_CHANGED', 'RECHECK_AUDIENCE_CHANGED', 'RECHECK_DATE_CHANGED', 'RECHECK_ORGANIZER_CHANGED',
  'RECHECK_VENUE_CHANGED', 'RECHECK_EQUIPMENT_CHANGED', 'RECHECK_ATTENDEE_COUNT_CHANGED', 'RECHECK_OFFICIAL_SOURCE_CHANGED',
] as const
const EVENT_TYPES = ['workshop', 'lecture', 'exchange', 'other'] as const
const AUDIENCES = ['minors', 'adults', 'both', 'undecided'] as const
const VENUE_STATUSES = ['undecided', 'candidate', 'confirmed', 'no_physical_venue'] as const
const REGIONS = ['takaoka', 'toyama_other', 'outside_toyama', 'undecided'] as const
const ORGANIZER_FORMS = ['solo', 'group', 'undecided'] as const
const EQUIPMENT_CATEGORIES = ['tables_chairs', 'audio_visual', 'power_internet', 'other'] as const
const REASONS = new Set<string>(RECHECK_CODES)

export class BackupValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'BackupValidationError'
  }
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const exactKeys = (value: Record<string, unknown>, required: readonly string[], optional: readonly string[] = []) =>
  required.every((key) => Object.hasOwn(value, key)) && Object.keys(value).every((key) => required.includes(key) || optional.includes(key))
const oneOf = <T extends string>(value: unknown, values: readonly T[]): value is T => typeof value === 'string' && values.includes(value as T)
const nonempty = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0

function calendarDate(year: number, month: number, day: number): boolean {
  if (year < 1 || month < 1 || month > 12 || day < 1) return false
  const date = new Date(0)
  date.setUTCHours(0, 0, 0, 0)
  date.setUTCFullYear(year, month - 1, day)
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
}

export function timestampMillis(value: unknown): number | null {
  if (typeof value !== 'string') return null
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.exec(value)
  if (!match) return null
  const [, y, mo, d, h, mi, s, , zone] = match
  if (!calendarDate(Number(y), Number(mo), Number(d)) || Number(h) > 23 || Number(mi) > 59 || Number(s) > 59) return null
  if (zone !== 'Z' && (Number(zone.slice(1, 3)) > 23 || Number(zone.slice(4, 6)) > 59)) return null
  const time = Date.parse(value)
  return Number.isFinite(time) ? time : null
}

function timestampParts(value: string): { wholeSecond: number; fraction: string } | null {
  const fraction = /\.(\d+)(?=Z|[+-]\d{2}:\d{2}$)/.exec(value)?.[1] ?? ''
  const whole = value.replace(/\.\d+(?=Z|[+-]\d{2}:\d{2}$)/, '')
  const millis = Date.parse(whole)
  return Number.isFinite(millis) ? { wholeSecond: millis / 1000, fraction } : null
}

function compareTimestamps(left: string, right: string): number {
  const a = timestampParts(left)
  const b = timestampParts(right)
  if (!a || !b) return 0
  if (a.wholeSecond !== b.wholeSecond) return a.wholeSecond < b.wholeSecond ? -1 : 1
  const width = Math.max(a.fraction.length, b.fraction.length)
  const af = a.fraction.padEnd(width, '0')
  const bf = b.fraction.padEnd(width, '0')
  return af === bf ? 0 : af < bf ? -1 : 1
}

function isAfterNow(value: string, now: number): boolean {
  const current = new Date(now).toISOString()
  return compareTimestamps(value, current) > 0
}

function graphemeCount(value: string): number | null {
  if (typeof Intl.Segmenter !== 'function') return null
  return [...new Intl.Segmenter('ja', { granularity: 'grapheme' }).segment(value)].length
}

function optionalText(value: unknown, maxGraphemes: number, maxBytes: number): boolean {
  if (value === undefined) return true
  if (typeof value !== 'string') return false
  const count = graphemeCount(value)
  return count !== null && count <= maxGraphemes && new TextEncoder().encode(value).byteLength <= maxBytes
}

function validDate(value: unknown): boolean {
  if (!isObject(value)) return false
  if (value.kind === 'undecided') return exactKeys(value, ['kind'])
  if (value.kind === 'date') {
    if (!exactKeys(value, ['kind', 'value']) || typeof value.value !== 'string') return false
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.value)
    return !!match && calendarDate(Number(match[1]), Number(match[2]), Number(match[3]))
  }
  if (value.kind === 'month') {
    if (!exactKeys(value, ['kind', 'value']) || typeof value.value !== 'string') return false
    const match = /^(\d{4})-(\d{2})$/.exec(value.value)
    return !!match && calendarDate(Number(match[1]), Number(match[2]), 1)
  }
  return false
}

function validKnown(value: unknown, accepts: (candidate: unknown) => boolean): boolean {
  if (!isObject(value)) return false
  if (value.kind === 'unanswered' || value.kind === 'undecided') return exactKeys(value, ['kind'])
  return value.kind === 'answered' && exactKeys(value, ['kind', 'value']) && accepts(value.value)
}

function validateInput(value: unknown): value is EventInput {
  if (!isObject(value)) return false
  const required = ['eventType', 'audience', 'date', 'venueStatus', 'region', 'organizerForm', 'attendeeCount', 'responsible', 'equipmentNeed', 'equipmentCategories', 'venueCategory', 'facilityUsersAge']
  if (!exactKeys(value, required, ['venueNameMemo', 'optionalDescription'])) return false
  if (!oneOf(value.eventType, EVENT_TYPES) || !oneOf(value.audience, AUDIENCES) || !validDate(value.date)) return false
  if (!oneOf(value.venueStatus, VENUE_STATUSES) || !oneOf(value.region, REGIONS) || !oneOf(value.organizerForm, ORGANIZER_FORMS)) return false
  if (!validKnown(value.attendeeCount, (n) => typeof n === 'number' && Number.isSafeInteger(n) && n > 0)) return false
  if (!validKnown(value.responsible, (v) => v === 'decided' || v === 'not_decided')) return false
  if (!validKnown(value.equipmentNeed, (v) => v === 'yes' || v === 'none_identified')) return false
  if (!validKnown(value.venueCategory, (v) => v === 'takaoka_community_center' || v === 'other')) return false
  if (!validKnown(value.facilityUsersAge, (v) => v === 'minors_only' || v === 'includes_adults')) return false
  if (!Array.isArray(value.equipmentCategories) || value.equipmentCategories.some((v) => !oneOf(v, EQUIPMENT_CATEGORIES)) || new Set(value.equipmentCategories).size !== value.equipmentCategories.length) return false
  if (!(isObject(value.equipmentNeed) && value.equipmentNeed.kind === 'answered' && value.equipmentNeed.value === 'yes') && value.equipmentCategories.length !== 0) return false
  return optionalText(value.venueNameMemo, 100, 4096) && optionalText(value.optionalDescription, 500, 16384)
}

function validRecord(value: unknown): value is EventRecord {
  if (!isObject(value) || !exactKeys(value, ['eventId', 'schemaVersion', 'rulesVersionAtLastReview', 'revision', 'createdAt', 'updatedAt', 'input', 'progressByTask'], ['importedFrom'])) return false
  if (!nonempty(value.eventId) || value.schemaVersion !== 1 || !nonempty(value.rulesVersionAtLastReview)) return false
  if (!Number.isSafeInteger(value.revision) || (value.revision as number) < 1 || !validateInput(value.input)) return false
  const created = timestampMillis(value.createdAt)
  const updated = timestampMillis(value.updatedAt)
  if (created === null || updated === null || compareTimestamps(value.updatedAt as string, value.createdAt as string) < 0) return false
  if (!isObject(value.progressByTask) || Object.keys(value.progressByTask).length > 12) return false
  for (const [key, progress] of Object.entries(value.progressByTask)) {
    if (!oneOf(key, TASK_IDS) || !isObject(progress) || !exactKeys(progress, ['taskId', 'status', 'needsRecheck', 'recheckReasonCodes', 'updatedAt'])) return false
    if (progress.taskId !== key || !oneOf(progress.status, TASK_STATUSES) || typeof progress.needsRecheck !== 'boolean') return false
    if (!Array.isArray(progress.recheckReasonCodes) || progress.recheckReasonCodes.some((reason) => typeof reason !== 'string' || !REASONS.has(reason)) || new Set(progress.recheckReasonCodes).size !== progress.recheckReasonCodes.length) return false
    if (progress.needsRecheck ? progress.recheckReasonCodes.length === 0 : progress.recheckReasonCodes.length !== 0) return false
    if (timestampMillis(progress.updatedAt) === null) return false
  }
  if (value.importedFrom !== undefined) {
    const from = value.importedFrom
    if (!isObject(from) || !exactKeys(from, ['originalEventId', 'originalCreatedAt', 'originalUpdatedAt', 'importedAt'])) return false
    const originalCreated = timestampMillis(from.originalCreatedAt)
    const originalUpdated = timestampMillis(from.originalUpdatedAt)
    if (!nonempty(from.originalEventId) || originalCreated === null || originalUpdated === null || compareTimestamps(from.originalUpdatedAt as string, from.originalCreatedAt as string) < 0 || timestampMillis(from.importedAt) === null) return false
  }
  return true
}

function parseJsonNoDuplicateKeys(text: string): unknown {
  let at = 0
  let tokens = 0
  const whitespace = () => { while (at < text.length && /[\u0009\u000a\u000d\u0020]/.test(text[at])) at++ }
  const fail = (): never => { throw new BackupValidationError('JSON構文または重複キーを確認してください。') }
  const string = (): string => {
    const start = at
    if (text[at] !== '"') return fail()
    at++
    while (at < text.length) {
      const code = text.charCodeAt(at)
      if (code === 0x22) { at++; return JSON.parse(text.slice(start, at)) as string }
      if (code < 0x20) return fail()
      if (code === 0x5c) {
        at++
        if (at >= text.length) return fail()
        if (text[at] === 'u') {
          if (!/^[0-9a-fA-F]{4}$/.test(text.slice(at + 1, at + 5))) return fail()
          at += 5
          continue
        }
        if (!'"\\/bfnrt'.includes(text[at])) return fail()
      }
      at++
    }
    return fail()
  }
  const value = (depth: number): unknown => {
    whitespace()
    if (++tokens > 100_000 || depth > 64) return fail()
    const char = text[at]
    if (char === '"') return string()
    if (char === '{') {
      at++
      whitespace()
      const object: Record<string, unknown> = Object.create(null) as Record<string, unknown>
      const keys = new Set<string>()
      if (text[at] === '}') { at++; return object }
      while (true) {
        whitespace()
        const key = string()
        if (keys.has(key)) return fail()
        keys.add(key)
        whitespace()
        if (text[at++] !== ':') return fail()
        const item = value(depth + 1)
        Object.defineProperty(object, key, { value: item, enumerable: true, configurable: true, writable: true })
        whitespace()
        if (text[at] === '}') { at++; return object }
        if (text[at++] !== ',') return fail()
      }
    }
    if (char === '[') {
      at++
      whitespace()
      const array: unknown[] = []
      if (text[at] === ']') { at++; return array }
      while (true) {
        array.push(value(depth + 1))
        whitespace()
        if (text[at] === ']') { at++; return array }
        if (text[at++] !== ',') return fail()
      }
    }
    for (const literal of ['true', 'false', 'null']) {
      if (text.startsWith(literal, at)) { at += literal.length; return literal === 'true' ? true : literal === 'false' ? false : null }
    }
    const number = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(text.slice(at))
    if (number) { at += number[0].length; return Number(number[0]) }
    return fail()
  }
  const parsed = value(0)
  whitespace()
  if (at !== text.length) return fail()
  return parsed
}

export function parseBackupV1(bytes: Uint8Array, now = Date.now()): { envelope: BackupEnvelope; warnings: ImportWarning[] } {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength > MAX_BYTES) throw new BackupValidationError('バックアップは2MiB以内にしてください。')
  let text: string
  try { text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes) } catch { throw new BackupValidationError('UTF-8として読み取れません。') }
  const root = parseJsonNoDuplicateKeys(text)
  if (!isObject(root) || !exactKeys(root, ['formatId', 'exportSchemaVersion', 'exportedAt', 'sourceBuildId', 'eventCount', 'events'])) throw new BackupValidationError('バックアップの項目を確認してください。')
  const exportedAt = timestampMillis(root.exportedAt)
  if (root.formatId !== FORMAT_ID || root.exportSchemaVersion !== 1 || exportedAt === null || !nonempty(root.sourceBuildId)) throw new BackupValidationError('未対応形式または不正なバックアップです。')
  if (!Array.isArray(root.events) || root.events.length > MAX_EVENTS || root.eventCount !== root.events.length) throw new BackupValidationError('件数が上限を超えているか、記録と一致しません。')
  const ids = new Set<string>()
  for (const event of root.events) {
    if (!validRecord(event)) throw new BackupValidationError('イベントの入力、進捗、日時または形式が正しくありません。')
    if (ids.has(event.eventId)) throw new BackupValidationError('ファイル内のイベントIDが重複しています。')
    ids.add(event.eventId)
  }
  const warnings = warningsForTimestamps(root.exportedAt as string, root.events as EventRecord[], now)
  return { envelope: root as unknown as BackupEnvelope, warnings }
}

export function warningsForTimestamps(exportedAt: string, events: EventRecord[], now = Date.now()): ImportWarning[] {
  const warnings: ImportWarning[] = []
  if (isAfterNow(exportedAt, now)) warnings.push({ kind: 'future_exported_at', exportedAt })
  const futureEvents = events.flatMap((event) => {
    const timestamps = [
      event.createdAt,
      event.updatedAt,
      ...Object.values(event.progressByTask).map((progress) => progress.updatedAt),
      ...(event.importedFrom ? [event.importedFrom.originalCreatedAt, event.importedFrom.originalUpdatedAt, event.importedFrom.importedAt] : []),
    ]
      .filter((timestamp) => isAfterNow(timestamp, now))
    return timestamps.length ? [{ id: event.eventId, timestamps }] : []
  })
  if (futureEvents.length) warnings.push({ kind: 'future_event_timestamps', events: futureEvents.map((event) => ({ eventId: event.id, timestamps: event.timestamps })) })
  return warnings
}

export function serializeBackupV1(envelope: BackupEnvelope): Uint8Array {
  const bytes = new TextEncoder().encode(JSON.stringify(envelope, null, 2))
  if (bytes.byteLength > MAX_BYTES) throw new BackupValidationError('書き出すJSONが2MiBを超えています。')
  return bytes
}

