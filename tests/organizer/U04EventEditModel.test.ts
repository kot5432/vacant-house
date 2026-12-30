import assert from 'node:assert/strict'
import test from 'node:test'
import type { EventInput } from '../../src/domain/types.ts'
import {
  areU04InputsEqual, conflictAfterLatestLoadFailure, convertU04Draft, createU04Draft, draftAfterU04SaveResult,
} from '../../src/features/organizer/U04EventEditModel.ts'

function completeInput(overrides: Partial<EventInput> = {}): EventInput {
  return {
    eventType: 'workshop',
    audience: 'adults',
    date: { kind: 'month', value: '2027-06' },
    venueStatus: 'candidate',
    region: 'takaoka',
    organizerForm: 'group',
    attendeeCount: { kind: 'unanswered' },
    responsible: { kind: 'undecided' },
    equipmentNeed: { kind: 'answered', value: 'yes' },
    equipmentCategories: ['tables_chairs'],
    venueCategory: { kind: 'answered', value: 'takaoka_community_center' },
    facilityUsersAge: { kind: 'answered', value: 'includes_adults' },
    venueNameMemo: '候補施設A',
    optionalDescription: '持ち物を確認する',
    ...overrides,
  }
}

test('creates an independent draft containing all event input fields', () => {
  const input = completeInput()
  const draft = createU04Draft(input)

  assert.equal(draft.dateKind, 'month')
  assert.equal(draft.dateValue, '2027-06')
  assert.equal(draft.venueNameMemo, '候補施設A')
  assert.equal(draft.optionalDescription, '持ち物を確認する')
  draft.equipmentCategories.push('audio_visual')
  assert.deepEqual(input.equipmentCategories, ['tables_chairs'])
})

test('converts an edited draft and does not mutate the saved input', () => {
  const input = completeInput()
  const draft = createU04Draft(input)
  draft.audience = 'both'
  const converted = convertU04Draft(draft)

  assert.equal(converted.kind, 'valid')
  if (converted.kind === 'valid') {
    assert.equal(converted.input.audience, 'both')
    assert.equal(converted.input.venueNameMemo, '候補施設A')
  }
  assert.equal(input.audience, 'adults')
})

test('clears facility-specific answers when the saved conditions no longer apply', () => {
  const draft = createU04Draft(completeInput({ region: 'toyama_other' }))
  const converted = convertU04Draft(draft)

  assert.equal(converted.kind, 'valid')
  if (converted.kind === 'valid') {
    assert.deepEqual(converted.input.venueCategory, { kind: 'unanswered' })
    assert.deepEqual(converted.input.facilityUsersAge, { kind: 'unanswered' })
    assert.equal(converted.input.venueNameMemo, undefined)
  }
})

test('keeps facility-specific draft values when changed facility conditions hit a save conflict', () => {
  const draft = createU04Draft(completeInput())
  draft.region = 'toyama_other'
  // ADR-005 normalization is applied to the save payload, not the editable draft.
  const converted = convertU04Draft(draft)
  assert.equal(converted.kind, 'valid')
  if (converted.kind === 'valid') {
    assert.deepEqual(converted.input.venueCategory, { kind: 'unanswered' })
    assert.deepEqual(converted.input.facilityUsersAge, { kind: 'unanswered' })
    assert.equal(converted.input.venueNameMemo, undefined)
  }

  const afterConflict = draftAfterU04SaveResult(draft, { kind: 'conflict', latestRevision: 2 })

  assert.equal(afterConflict, draft)
  assert.equal(afterConflict.region, 'toyama_other')
  assert.equal(afterConflict.venueCategoryKind, 'takaoka_community_center')
  assert.equal(afterConflict.facilityUsersAgeKind, 'includes_adults')
  assert.equal(afterConflict.venueNameMemo, '候補施設A')
})

test('keeps the conflict state and retry path after loading the latest event fails', () => {
  const conflict = conflictAfterLatestLoadFailure(
    { kind: 'conflict', latestRevision: 2 },
    '最新の保存内容を読み込めませんでした。編集草稿と競合状態は保持しています。',
  )

  assert.equal(conflict.kind, 'conflict')
  assert.equal(conflict.latestRevision, 2)
  assert.match(conflict.latestLoadError ?? '', /競合状態は保持/)
})

test('treats equipment category order as unchanged but detects actual input changes', () => {
  const input = completeInput({ equipmentCategories: ['tables_chairs', 'audio_visual'] })
  const reorderedDraft = createU04Draft(input)
  reorderedDraft.equipmentCategories.reverse()
  const reordered = convertU04Draft(reorderedDraft)

  assert.equal(reordered.kind, 'valid')
  if (reordered.kind === 'valid') assert.equal(areU04InputsEqual(reordered.input, input), true)

  reorderedDraft.optionalDescription = '別の説明'
  const changed = convertU04Draft(reorderedDraft)
  assert.equal(changed.kind, 'valid')
  if (changed.kind === 'valid') assert.equal(areU04InputsEqual(changed.input, input), false)
})

test('clears facility-specific answers when no physical venue is planned', () => {
  const draft = createU04Draft(completeInput({ venueStatus: 'no_physical_venue' }))
  const converted = convertU04Draft(draft)

  assert.equal(converted.kind, 'valid')
  if (converted.kind === 'valid') {
    assert.deepEqual(converted.input.venueCategory, { kind: 'unanswered' })
    assert.deepEqual(converted.input.facilityUsersAge, { kind: 'unanswered' })
    assert.equal(converted.input.venueNameMemo, undefined)
  }
})

test('clears facility user age for a non-community-center category but keeps the current venue memo', () => {
  const draft = createU04Draft(completeInput({
    venueCategory: { kind: 'answered', value: 'other' },
    facilityUsersAge: { kind: 'answered', value: 'includes_adults' },
  }))
  const converted = convertU04Draft(draft)

  assert.equal(converted.kind, 'valid')
  if (converted.kind === 'valid') {
    assert.deepEqual(converted.input.venueCategory, { kind: 'answered', value: 'other' })
    assert.deepEqual(converted.input.facilityUsersAge, { kind: 'unanswered' })
    assert.equal(converted.input.venueNameMemo, '候補施設A')
  }
})

test('does not silently treat an unanswered date as undecided', () => {
  const draft = createU04Draft(completeInput())
  draft.dateKind = 'unanswered'
  draft.dateValue = ''

  const converted = convertU04Draft(draft)
  assert.equal(converted.kind, 'invalid')
})
