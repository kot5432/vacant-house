import type { EventInput } from '../../../domain/types'
import type {
  DisplayOfficialSource, OfficialSource, OfficialSourceEvaluation,
} from './officialSourceTypes'
import { officialSourceCatalog } from './officialSourceCatalog.ts'

type RecordValue = Record<string, unknown>

function isRecord(value: unknown): value is RecordValue {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value.trim() === value
}

function hasOnlyKeys(value: RecordValue, keys: string[]): boolean {
  return Object.keys(value).every((key) => keys.includes(key))
}

/** Accept one unambiguous, canonical timestamp format and reject calendar rollover. */
function parseInstant(value: unknown): number | null {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) return null
  const date = new Date(value)
  const time = date.getTime()
  if (!Number.isFinite(time) || date.toISOString() !== value || date.getUTCFullYear() < 1000 || date.getUTCFullYear() > 9998) return null
  return time
}

function jstMonth(time: number, offset = 0): string {
  const jst = new Date(time + 9 * 60 * 60 * 1000)
  const month = new Date(Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth() + offset, 1))
  return `${month.getUTCFullYear()}-${String(month.getUTCMonth() + 1).padStart(2, '0')}`
}

function isOfficialUrl(value: unknown): boolean {
  if (!isText(value)) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password
  } catch {
    return false
  }
}

function isSource(value: unknown): value is OfficialSource {
  if (!isRecord(value) || !hasOnlyKeys(value, [
    'sourceId', 'sourceRevision', 'baseStatus', 'publisher', 'title', 'officialUrl',
    'facilityScope', 'applicabilityPredicate', 'shortSummary', 'actionHint', 'review', 'releaseReview',
  ]) || !isText(value.sourceId) || !isText(value.sourceRevision)
    || !isText(value.publisher) || !isText(value.title) || !isOfficialUrl(value.officialUrl)
    || !isText(value.shortSummary) || !isText(value.actionHint)
    || typeof value.baseStatus !== 'string'
    || !['verified', 'needs_review', 'suspended', 'retired'].includes(value.baseStatus)) return false

  const scope = value.facilityScope
  const predicate = value.applicabilityPredicate
  if (!isRecord(scope) || !hasOnlyKeys(scope, ['kind', 'label'])
    || scope.kind !== 'category_wide' || !isText(scope.label)) return false
  if (!isRecord(predicate) || !hasOnlyKeys(predicate, ['region', 'venueCategory', 'venueStatuses', 'facilityUsersAge'])
    || predicate.region !== 'takaoka' || predicate.venueCategory !== 'takaoka_community_center'
    || !Array.isArray(predicate.venueStatuses) || predicate.venueStatuses.length === 0
    || !predicate.venueStatuses.every((status) => status === 'candidate' || status === 'confirmed')
    || new Set(predicate.venueStatuses).size !== predicate.venueStatuses.length
    || typeof predicate.facilityUsersAge !== 'string'
    || !['any', 'minors_only', 'includes_adults'].includes(predicate.facilityUsersAge)) return false

  const review = value.review
  const release = value.releaseReview
  return isRecord(review) && hasOnlyKeys(review, ['checkedBy', 'checkedAt', 'reviewedBy', 'reviewedAt', 'reviewedMonth', 'result'])
    && isText(review.checkedBy) && isText(review.checkedAt)
    && isText(review.reviewedBy) && isText(review.reviewedAt) && isText(review.reviewedMonth)
    && review.result === 'approved'
    && isRecord(release) && hasOnlyKeys(release, ['catalogVersion', 'buildId', 'sourceRevision', 'checkedBy', 'checkedAt', 'result'])
    && isText(release.catalogVersion) && isText(release.buildId)
    && isText(release.sourceRevision) && isText(release.checkedBy) && isText(release.checkedAt)
    && release.result === 'approved'
}

function isApplicable(source: OfficialSource, input: EventInput): boolean {
  const predicate = source.applicabilityPredicate
  return input.region === predicate.region
    && (input.venueStatus === 'candidate' || input.venueStatus === 'confirmed')
    && predicate.venueStatuses.includes(input.venueStatus)
    && input.venueCategory.kind === 'answered' && input.venueCategory.value === predicate.venueCategory
    && (predicate.facilityUsersAge === 'any'
      || (input.facilityUsersAge.kind === 'answered' && input.facilityUsersAge.value === predicate.facilityUsersAge))
}

/**
 * Resolve display-only sources from a bundled catalog. Invalid or incomplete
 * metadata never produces facility-specific guidance. No clock or storage reads.
 */
export function resolveOfficialSources(input: EventInput, evaluation?: OfficialSourceEvaluation): DisplayOfficialSource[] {
  if (!isRecord(evaluation)) return []
  const catalog = evaluation.catalog === undefined ? officialSourceCatalog : evaluation.catalog
  const now = parseInstant(evaluation.evaluatedAt)
  if (now === null || !isRecord(catalog) || !hasOnlyKeys(catalog, ['catalogVersion', 'buildId', 'sources'])
    || !isText(catalog.catalogVersion) || !isText(catalog.buildId) || !Array.isArray(catalog.sources)) return []

  // Reject all occurrences of an ambiguous ID, including an invalid duplicate.
  const counts = new Map<string, number>()
  for (const entry of catalog.sources) {
    if (isRecord(entry) && typeof entry.sourceId === 'string') {
      const id = entry.sourceId.trim()
      counts.set(id, (counts.get(id) ?? 0) + 1)
    }
  }

  const result: DisplayOfficialSource[] = []
  for (const source of catalog.sources) {
    if (!isSource(source) || source.baseStatus !== 'verified' || counts.get(source.sourceId) !== 1) continue
    const review = source.review!
    const release = source.releaseReview!
    if (review.checkedBy.toLowerCase() === review.reviewedBy.toLowerCase()
      || release.catalogVersion !== catalog.catalogVersion || release.buildId !== catalog.buildId
      || release.sourceRevision !== source.sourceRevision) continue
    const checked = parseInstant(review.checkedAt)
    const reviewed = parseInstant(review.reviewedAt)
    const released = parseInstant(release.checkedAt)
    if (checked === null || reviewed === null || released === null
      || checked > reviewed || reviewed > released || released > now) continue
    if (jstMonth(checked) !== review.reviewedMonth || jstMonth(reviewed) !== review.reviewedMonth
      || ![jstMonth(now), jstMonth(now, -1)].includes(review.reviewedMonth)) continue
    if (!isApplicable(source, input)) continue
    result.push({
      sourceId: source.sourceId, sourceRevision: source.sourceRevision,
      publisher: source.publisher, title: source.title, officialUrl: source.officialUrl,
      facilityScope: source.facilityScope.label, shortSummary: source.shortSummary,
      actionHint: source.actionHint, checkedAt: review.checkedAt, reviewedAt: review.reviewedAt,
    })
  }
  return result.sort((a, b) => a.sourceId < b.sourceId ? -1 : a.sourceId > b.sourceId ? 1 : 0)
}
