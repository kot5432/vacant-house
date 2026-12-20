import type { FacilityUsersAge } from '../../../domain/types'

export type OfficialSourceStatus = 'verified' | 'needs_review' | 'suspended' | 'retired'

/** Public catalog metadata. Actor IDs refer to E's separate review records. */
export type SourceReview = {
  checkedBy: string
  checkedAt: string
  reviewedBy: string
  reviewedAt: string
  reviewedMonth: string
  result: 'approved'
}

export type ReleaseReview = {
  catalogVersion: string
  buildId: string
  sourceRevision: string
  checkedBy: string
  checkedAt: string
  result: 'approved'
}

/** Only explicitly reviewed category-wide conditions are supported in this MVP. */
export type SourceApplicability = {
  region: 'takaoka'
  venueCategory: 'takaoka_community_center'
  venueStatuses: readonly ('candidate' | 'confirmed')[]
  facilityUsersAge: 'any' | FacilityUsersAge
}

export type OfficialSource = {
  sourceId: string
  sourceRevision: string
  baseStatus: OfficialSourceStatus
  publisher: string
  title: string
  officialUrl: string
  facilityScope: { kind: 'category_wide' | 'individual'; label: string }
  applicabilityPredicate: SourceApplicability
  shortSummary: string
  actionHint: string
  review?: SourceReview
  releaseReview?: ReleaseReview
}

export type OfficialSourceCatalog = {
  catalogVersion: string
  buildId: string
  sources: readonly OfficialSource[]
}

/** Display-only data, never part of EventRecord or its backup. */
export type DisplayOfficialSource = Pick<OfficialSource,
  'sourceId' | 'sourceRevision' | 'publisher' | 'title' | 'officialUrl' |
  'shortSummary' | 'actionHint'> & {
  facilityScope: string
  checkedAt: string
  reviewedAt: string
}

export type OfficialSourceEvaluation = {
  /** Defaults to the bundled catalog; tests may supply a separate fixture. */
  catalog?: OfficialSourceCatalog
  /** Canonical UTC ISO timestamp, including milliseconds, e.g. 2026-12-01T00:00:00.000Z. */
  evaluatedAt: string
}
