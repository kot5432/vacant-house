import assert from 'node:assert/strict'
import test from 'node:test'
import type { EventInput } from '../../src/domain/types.ts'
import { deriveParentTasks } from '../../src/features/organizer/rules/deriveParentTasks.ts'
import { officialSourceCatalog } from '../../src/features/organizer/rules/officialSourceCatalog.ts'
import { resolveOfficialSources } from '../../src/features/organizer/rules/resolveOfficialSources.ts'
import type {
  OfficialSource, OfficialSourceCatalog, OfficialSourceEvaluation,
} from '../../src/features/organizer/rules/officialSourceTypes.ts'

// Fictional fixtures only. No test source is included in the bundled catalog.
function input(overrides: Partial<EventInput> = {}): EventInput {
  return {
    eventType: 'workshop', audience: 'adults', date: { kind: 'date', value: '2027-06-01' },
    venueStatus: 'confirmed', region: 'takaoka', organizerForm: 'group',
    attendeeCount: { kind: 'unanswered' }, responsible: { kind: 'unanswered' },
    equipmentNeed: { kind: 'unanswered' }, equipmentCategories: [],
    venueCategory: { kind: 'answered', value: 'takaoka_community_center' },
    facilityUsersAge: { kind: 'answered', value: 'minors_only' },
    ...overrides,
  }
}

function source(overrides: Partial<OfficialSource> = {}): OfficialSource {
  return {
    sourceId: 'TEST-A', sourceRevision: 'r1', baseStatus: 'verified',
    publisher: '架空の発行元', title: '架空の確認事項', officialUrl: 'https://example.org/test',
    facilityScope: { kind: 'category_wide', label: '架空のカテゴリ共通' },
    applicabilityPredicate: {
      region: 'takaoka', venueCategory: 'takaoka_community_center',
      venueStatuses: ['candidate', 'confirmed'], facilityUsersAge: 'minors_only',
    },
    shortSummary: 'テスト用の架空情報', actionHint: '管理者に確認する',
    review: {
      checkedBy: 'checker', checkedAt: '2026-11-30T05:00:00.000Z',
      reviewedBy: 'reviewer', reviewedAt: '2026-11-30T06:00:00.000Z',
      reviewedMonth: '2026-11', result: 'approved',
    },
    releaseReview: {
      catalogVersion: 'v1', buildId: 'build-1', sourceRevision: 'r1',
      checkedBy: 'release-checker', checkedAt: '2026-11-30T07:00:00.000Z', result: 'approved',
    },
    ...overrides,
  }
}

function evaluation(sources: OfficialSource[] = [source()], evaluatedAt = '2026-12-01T00:00:00.000Z'): OfficialSourceEvaluation {
  const catalog: OfficialSourceCatalog = { catalogVersion: 'v1', buildId: 'build-1', sources }
  return { catalog, evaluatedAt }
}

test('bundled catalog is versioned and missing evaluation keeps existing output', () => {
  assert.ok(officialSourceCatalog.catalogVersion)
  assert.ok(officialSourceCatalog.buildId)
  assert.deepEqual(resolveOfficialSources(input()), [])
  assert.deepEqual(resolveOfficialSources(input(), { evaluatedAt: 'invalid' }), [])
  assert.deepEqual(deriveParentTasks(input()), deriveParentTasks(input(), evaluation([])))
})

test('JST month boundary, year rollover and leap month use calendar months', () => {
  assert.equal(resolveOfficialSources(input(), evaluation([source()], '2026-12-31T14:59:59.999Z')).length, 1)
  assert.equal(resolveOfficialSources(input(), evaluation([source()], '2026-12-31T15:00:00.000Z')).length, 0)
  const december = source({
    review: { ...source().review!, checkedAt: '2026-12-31T05:00:00.000Z', reviewedAt: '2026-12-31T06:00:00.000Z', reviewedMonth: '2026-12' },
    releaseReview: { ...source().releaseReview!, checkedAt: '2026-12-31T07:00:00.000Z' },
  })
  assert.equal(resolveOfficialSources(input(), evaluation([december], '2026-12-31T15:00:00.000Z')).length, 1)
  const february = source({
    review: { ...source().review!, checkedAt: '2028-02-29T05:00:00.000Z', reviewedAt: '2028-02-29T06:00:00.000Z', reviewedMonth: '2028-02' },
    releaseReview: { ...source().releaseReview!, checkedAt: '2028-02-29T07:00:00.000Z' },
  })
  assert.equal(resolveOfficialSources(input(), evaluation([february], '2028-02-29T15:00:00.000Z')).length, 1)
  assert.equal(resolveOfficialSources(input(), evaluation([february], '2028-03-31T15:00:00.000Z')).length, 0)
})

test('accepts a newly reviewed current-month source only after both reviews and release check', () => {
  const current = source({
    review: { ...source().review!, checkedAt: '2026-11-30T15:00:00.000Z', reviewedAt: '2026-11-30T15:01:00.000Z', reviewedMonth: '2026-12' },
    releaseReview: { ...source().releaseReview!, checkedAt: '2026-11-30T15:02:00.000Z' },
  })
  assert.equal(resolveOfficialSources(input(), evaluation([current], '2026-11-30T15:02:00.000Z')).length, 1)
  assert.equal(resolveOfficialSources(input(), evaluation([current], '2026-11-30T15:01:00.000Z')).length, 0)
})

test('uses the JST review month when the original page was checked in the previous month', () => {
  const crossing = source({
    review: {
      ...source().review!,
      checkedAt: '2026-10-31T14:59:59.999Z',
      reviewedAt: '2026-10-31T15:00:00.000Z',
      reviewedMonth: '2026-11',
    },
  })
  assert.equal(resolveOfficialSources(input(), evaluation([crossing], '2026-12-31T14:59:59.999Z')).length, 1)
  assert.equal(resolveOfficialSources(input(), evaluation([crossing], '2026-12-31T15:00:00.000Z')).length, 0)
  assert.equal(resolveOfficialSources(input(), evaluation([crossing], '2026-10-31T14:59:59.999Z')).length, 0)
})

test('rejects incomplete, inconsistent or non-independent reviews and release records', () => {
  const original = source()
  const review = original.review!
  const release = original.releaseReview!
  const cases = [
    source({ review: undefined }), source({ releaseReview: undefined }),
    source({ review: { ...review, reviewedBy: 'CHECKER' } }),
    source({ review: { ...review, checkedAt: '2026-11-30T06:30:00.000Z' } }),
    source({ review: { ...review, reviewedMonth: '2026-10' } }),
    source({ review: { ...review, checkedAt: '2026-11-31T05:00:00.000Z' } }),
    source({ review: { ...review, reviewedAt: '2026-12-02T06:00:00.000Z', reviewedMonth: '2026-12' } }),
    source({ releaseReview: { ...release, buildId: 'other' } }),
    source({ releaseReview: { ...release, catalogVersion: 'other' } }),
    source({ releaseReview: { ...release, sourceRevision: 'other' } }),
    source({ releaseReview: { ...release, checkedAt: '2026-11-30T05:30:00.000Z' } }),
    source({ releaseReview: { ...release, checkedAt: '2026-12-02T07:00:00.000Z' } }),
  ]
  for (const item of cases) assert.deepEqual(resolveOfficialSources(input(), evaluation([item])), [])
})

test('invalid evaluation times, statuses and malformed catalog data fall back', () => {
  for (const time of ['', '2026-12-01', '2026-12-01T00:00:00', '2026-02-30T00:00:00.000Z', 'not-a-date']) {
    assert.deepEqual(resolveOfficialSources(input(), evaluation([source()], time)), [], time)
  }
  for (const baseStatus of ['needs_review', 'suspended', 'retired'] as const) {
    assert.deepEqual(resolveOfficialSources(input(), evaluation([source({ baseStatus })])), [])
  }
  const bad = [
    null, {}, { ...source(), officialUrl: 'not a URL' },
    { ...source(), facilityScope: { kind: 'individual', label: '個別施設' } },
    { ...source(), applicabilityPredicate: { ...source().applicabilityPredicate, unknownCondition: true } },
    { ...source(), applicabilityPredicate: { ...source().applicabilityPredicate, facilityUsersAge: 'unknown' } },
    { ...source(), applicabilityPredicate: { ...source().applicabilityPredicate, venueStatuses: [] } },
    { ...source(), additionalCondition: 'unknown' },
  ]
  for (const item of bad) {
    assert.deepEqual(resolveOfficialSources(input(), evaluation([item as OfficialSource])), [])
  }
  const broken = { catalog: { sources: [source()] }, evaluatedAt: '2026-12-01T00:00:00.000Z' }
  assert.deepEqual(resolveOfficialSources(input(), broken as OfficialSourceEvaluation), [])
})

test('matches explicit region, venue category, status and facility users independently of audience', () => {
  const conditions: Partial<EventInput>[] = [
    { region: 'toyama_other' }, { region: 'undecided' }, { venueStatus: 'undecided' },
    { venueStatus: 'no_physical_venue' }, { venueCategory: { kind: 'unanswered' } },
    { venueCategory: { kind: 'undecided' } }, { venueCategory: { kind: 'answered', value: 'other' } },
    { facilityUsersAge: { kind: 'unanswered' }, audience: 'minors' },
    { facilityUsersAge: { kind: 'answered', value: 'includes_adults' }, audience: 'both' },
  ]
  for (const condition of conditions) {
    assert.deepEqual(resolveOfficialSources(input(condition), evaluation()), [], JSON.stringify(condition))
  }
  assert.equal(resolveOfficialSources(input({ venueStatus: 'candidate', audience: 'adults' }), evaluation()).length, 1)
  const ageIndependent = source({
    applicabilityPredicate: { ...source().applicabilityPredicate, facilityUsersAge: 'any' },
  })
  assert.equal(resolveOfficialSources(input({ facilityUsersAge: { kind: 'unanswered' } }), evaluation([ageIndependent])).length, 1)
})

test('sorts sources by ID and excludes all duplicate IDs, including malformed duplicates', () => {
  const a = source()
  const b = source({ sourceId: 'TEST-B' })
  assert.deepEqual(resolveOfficialSources(input(), evaluation([b, a])).map((item) => item.sourceId), ['TEST-A', 'TEST-B'])
  assert.deepEqual(resolveOfficialSources(input(), evaluation([b, a, a])).map((item) => item.sourceId), ['TEST-B'])
  const invalid = { sourceId: 'TEST-A' } as OfficialSource
  assert.deepEqual(resolveOfficialSources(input(), evaluation([a, invalid])), [])
})

test('attaches display data to P08 only without changing priorities, progress or input', () => {
  const event = input({ audience: 'both' })
  const context = evaluation()
  const before = structuredClone({ event, context })
  const tasks = deriveParentTasks(event, context)
  const p08 = tasks.find((task) => task.taskId === 'P08')!
  assert.equal(p08.priority, 'P2')
  assert.equal(p08.officialSources?.[0].sourceId, 'TEST-A')
  assert.equal(tasks.find((task) => task.taskId === 'P05')?.priority, 'P1')
  assert.ok(tasks.filter((task) => task.taskId !== 'P08').every((task) => task.officialSources === undefined))
  assert.deepEqual(tasks.map(({ officialSources: _sources, ...task }) => task), deriveParentTasks(event))
  assert.deepEqual({ event, context }, before)
})
