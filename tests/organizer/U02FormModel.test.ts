import assert from 'node:assert/strict'
import test from 'node:test'
import {
  convertU02Draft, createEmptyU02Draft, type U02Draft,
} from '../../src/features/organizer/U02FormModel.ts'

function completeDraft(overrides: Partial<U02Draft> = {}): U02Draft {
  return {
    ...createEmptyU02Draft(),
    eventType: 'workshop',
    audience: 'undecided',
    dateKind: 'month',
    dateValue: '2027-06',
    venueStatus: 'candidate',
    region: 'takaoka',
    organizerForm: 'solo',
    ...overrides,
  }
}

test('does not convert unanswered basic answers into undecided or other', () => {
  const result = convertU02Draft(createEmptyU02Draft())

  assert.equal(result.kind, 'invalid')
  if (result.kind === 'invalid') {
    for (const field of ['eventType', 'audience', 'dateKind', 'venueStatus', 'region', 'organizerForm'] as const) {
      assert.ok(result.errors[field], field)
    }
  }
})

test('converts explicit basic answers and keeps optional unanswered values distinct', () => {
  const result = convertU02Draft(completeDraft())

  assert.equal(result.kind, 'valid')
  if (result.kind === 'valid') {
    assert.deepEqual(result.input.date, { kind: 'month', value: '2027-06' })
    assert.deepEqual(result.input.attendeeCount, { kind: 'unanswered' })
    assert.deepEqual(result.input.responsible, { kind: 'unanswered' })
    assert.deepEqual(result.input.equipmentNeed, { kind: 'unanswered' })
    assert.deepEqual(result.input.venueCategory, { kind: 'unanswered' })
    assert.deepEqual(result.input.facilityUsersAge, { kind: 'unanswered' })
  }
})

test('keeps explicit undecided answers separate from unanswered', () => {
  const result = convertU02Draft(completeDraft({
    dateKind: 'undecided',
    dateValue: '',
    attendeeCountKind: 'undecided',
    responsibleKind: 'undecided',
    equipmentNeed: 'undecided',
    venueCategoryKind: 'undecided',
  }))

  assert.equal(result.kind, 'valid')
  if (result.kind === 'valid') {
    assert.deepEqual(result.input.date, { kind: 'undecided' })
    assert.deepEqual(result.input.attendeeCount, { kind: 'undecided' })
    assert.deepEqual(result.input.responsible, { kind: 'undecided' })
    assert.deepEqual(result.input.equipmentNeed, { kind: 'undecided' })
    assert.deepEqual(result.input.venueCategory, { kind: 'undecided' })
  }
})

test('validates real calendar dates and months while allowing past dates with a warning', () => {
  const validLeap = convertU02Draft(completeDraft({ dateKind: 'date', dateValue: '2024-02-29' }), '2026-12-01')
  assert.equal(validLeap.kind, 'valid')
  if (validLeap.kind === 'valid') assert.match(validLeap.warnings[0] ?? '', /過去/)

  for (const value of ['2026-02-29', '2026-02-30', '2026-13-01', 'not-a-date']) {
    const result = convertU02Draft(completeDraft({ dateKind: 'date', dateValue: value }))
    assert.equal(result.kind, 'invalid', value)
  }
  for (const value of ['', '0000-01', '2026-00', '2026-13', '2026-2']) {
    const result = convertU02Draft(completeDraft({ dateKind: 'month', dateValue: value }))
    assert.equal(result.kind, 'invalid', value)
  }
  const current = convertU02Draft(completeDraft({ dateKind: 'month', dateValue: '2026-12' }), '2026-12-01')
  assert.equal(current.kind, 'valid')
  if (current.kind === 'valid') assert.deepEqual(current.warnings, [])
})

test('validates attendee counts and treats the 1000 threshold as a warning only', () => {
  const count1000 = convertU02Draft(completeDraft({
    attendeeCountKind: 'answered', attendeeCountValue: '1000',
  }))
  assert.equal(count1000.kind, 'valid')
  if (count1000.kind === 'valid') {
    assert.deepEqual(count1000.input.attendeeCount, { kind: 'answered', value: 1000 })
    assert.deepEqual(count1000.warnings, [])
  }
  const count1001 = convertU02Draft(completeDraft({
    attendeeCountKind: 'answered', attendeeCountValue: '1001',
  }))
  assert.equal(count1001.kind, 'valid')
  if (count1001.kind === 'valid') assert.match(count1001.warnings[0] ?? '', /小規模/)
  const maxSafe = convertU02Draft(completeDraft({
    attendeeCountKind: 'answered', attendeeCountValue: String(Number.MAX_SAFE_INTEGER),
  }))
  assert.equal(maxSafe.kind, 'valid')

  for (const value of ['0', '-1', '1.5', '1e2', '9007199254740992', '１２']) {
    assert.equal(convertU02Draft(completeDraft({
      attendeeCountKind: 'answered', attendeeCountValue: value,
    })).kind, 'invalid', value)
  }
})

test('converts responsible and facility answers using D canonical Known values', () => {
  const result = convertU02Draft(completeDraft({
    responsibleKind: 'not_decided',
    venueCategoryKind: 'takaoka_community_center',
    facilityUsersAgeKind: 'minors_only',
  }))

  assert.equal(result.kind, 'valid')
  if (result.kind === 'valid') {
    assert.deepEqual(result.input.responsible, { kind: 'answered', value: 'not_decided' })
    assert.deepEqual(result.input.venueCategory, { kind: 'answered', value: 'takaoka_community_center' })
    assert.deepEqual(result.input.facilityUsersAge, { kind: 'answered', value: 'minors_only' })
  }
})

test('does not infer facility category or facility user age from unrelated answers', () => {
  const otherVenue = convertU02Draft(completeDraft({
    venueCategoryKind: 'other', facilityUsersAgeKind: 'unanswered',
  }))
  assert.equal(otherVenue.kind, 'valid')
  if (otherVenue.kind === 'valid') assert.deepEqual(otherVenue.input.facilityUsersAge, { kind: 'unanswered' })

  const outsideRegion = convertU02Draft(completeDraft({
    region: 'toyama_other', venueCategoryKind: 'unanswered', facilityUsersAgeKind: 'unanswered',
    audience: 'minors',
  }))
  assert.equal(outsideRegion.kind, 'valid')
  if (outsideRegion.kind === 'valid') {
    assert.deepEqual(outsideRegion.input.venueCategory, { kind: 'unanswered' })
    assert.deepEqual(outsideRegion.input.facilityUsersAge, { kind: 'unanswered' })
  }

  const staleFacility = convertU02Draft(completeDraft({
    venueStatus: 'no_physical_venue', venueCategoryKind: 'takaoka_community_center',
    facilityUsersAgeKind: 'minors_only',
  }))
  assert.equal(staleFacility.kind, 'valid')
  if (staleFacility.kind === 'valid') {
    assert.deepEqual(staleFacility.input.venueCategory, {
      kind: 'answered', value: 'takaoka_community_center',
    })
    assert.deepEqual(staleFacility.input.facilityUsersAge, {
      kind: 'answered', value: 'minors_only',
    })
  }
})

test('clears equipment categories from the canonical value unless need is explicitly yes', () => {
  const valid = convertU02Draft(completeDraft({
    equipmentNeed: 'yes', equipmentCategories: ['audio_visual'],
  }))
  assert.equal(valid.kind, 'valid')
  if (valid.kind === 'valid') {
    assert.deepEqual(valid.input.equipmentNeed, { kind: 'answered', value: 'yes' })
    assert.deepEqual(valid.input.equipmentCategories, ['audio_visual'])
  }

  const inconsistent = convertU02Draft(completeDraft({
    equipmentNeed: 'unanswered', equipmentCategories: ['audio_visual'],
  }))
  assert.equal(inconsistent.kind, 'invalid')
})
