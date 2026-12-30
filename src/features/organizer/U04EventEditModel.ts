import type { EventInput, EventRecord, Known, RepoResult } from '../../domain/types'
import {
  convertU02Draft, createEmptyU02Draft, type U02ConversionResult, type U02Draft,
} from './U02FormModel.ts'

export type U04Draft = U02Draft & {
  venueNameMemo: string
  optionalDescription: string
}

export type U04ConversionResult =
  | Extract<U02ConversionResult, { kind: 'invalid' }>
  | { kind: 'valid'; input: EventInput; warnings: string[] }

export type U04ConflictFeedback = {
  kind: 'conflict'
  latestRevision?: number
  latestLoadError?: string
}

function toSelection<T extends string>(value: Known<T>): string {
  return value.kind === 'answered' ? value.value : value.kind
}

export function createU04Draft(input: EventInput): U04Draft {
  const base = createEmptyU02Draft()
  const draft: U04Draft = {
    ...base,
    eventType: input.eventType,
    audience: input.audience,
    dateKind: input.date.kind,
    dateValue: input.date.kind === 'undecided' ? '' : input.date.value,
    venueStatus: input.venueStatus,
    region: input.region,
    organizerForm: input.organizerForm,
    attendeeCountKind: input.attendeeCount.kind,
    attendeeCountValue: input.attendeeCount.kind === 'answered' ? String(input.attendeeCount.value) : '',
    responsibleKind: toSelection(input.responsible),
    equipmentNeed: toSelection(input.equipmentNeed),
    equipmentCategories: [...input.equipmentCategories],
    venueCategoryKind: toSelection(input.venueCategory),
    facilityUsersAgeKind: toSelection(input.facilityUsersAge),
    venueNameMemo: input.venueNameMemo ?? '',
    optionalDescription: input.optionalDescription ?? '',
  }
  return draft
}

/**
 * Apply ADR-005 to the new input only. Call this before saveEventInput; the
 * repository then commits the normalized input and recheck changes atomically.
 */
export function normalizeInapplicableFacilityInput(input: EventInput): EventInput {
  if (input.region !== 'takaoka' || input.venueStatus === 'undecided' || input.venueStatus === 'no_physical_venue') {
    return {
      ...input,
      venueCategory: { kind: 'unanswered' },
      facilityUsersAge: { kind: 'unanswered' },
      venueNameMemo: undefined,
      equipmentCategories: [...input.equipmentCategories],
    }
  }

  const isTakaokaCommunityCenter = input.venueCategory.kind === 'answered'
    && input.venueCategory.value === 'takaoka_community_center'
  return {
    ...input,
    facilityUsersAge: isTakaokaCommunityCenter ? input.facilityUsersAge : { kind: 'unanswered' },
    equipmentCategories: [...input.equipmentCategories],
  }
}

export function convertU04Draft(draft: U04Draft): U04ConversionResult {
  const converted = convertU02Draft(draft)
  if (converted.kind === 'invalid') return converted

  const withOptionalText: EventInput = {
    ...converted.input,
    ...(draft.venueNameMemo === '' ? {} : { venueNameMemo: draft.venueNameMemo }),
    ...(draft.optionalDescription === '' ? {} : { optionalDescription: draft.optionalDescription }),
  }

  return {
    kind: 'valid',
    input: normalizeInapplicableFacilityInput(withOptionalText),
    warnings: converted.warnings,
  }
}

function sameKnownValue<T>(left: Known<T>, right: Known<T>): boolean {
  return left.kind === right.kind
    && (left.kind !== 'answered' || (right.kind === 'answered' && left.value === right.value))
}

/** Equipment categories are a set in the domain, so selection order has no meaning. */
export function areU04InputsEqual(left: EventInput, right: EventInput): boolean {
  const sameDate = left.date.kind === right.date.kind
    && (left.date.kind === 'undecided' || (right.date.kind !== 'undecided' && left.date.value === right.date.value))
  const leftEquipmentCategories = new Set(left.equipmentCategories)
  const rightEquipmentCategories = new Set(right.equipmentCategories)
  const sameEquipmentCategories = leftEquipmentCategories.size === rightEquipmentCategories.size
    && [...leftEquipmentCategories].every((category) => rightEquipmentCategories.has(category))

  return left.eventType === right.eventType
    && left.audience === right.audience
    && sameDate
    && left.venueStatus === right.venueStatus
    && left.region === right.region
    && left.organizerForm === right.organizerForm
    && sameKnownValue(left.attendeeCount, right.attendeeCount)
    && sameKnownValue(left.responsible, right.responsible)
    && sameKnownValue(left.equipmentNeed, right.equipmentNeed)
    && sameEquipmentCategories
    && sameKnownValue(left.venueCategory, right.venueCategory)
    && sameKnownValue(left.facilityUsersAge, right.facilityUsersAge)
    && left.venueNameMemo === right.venueNameMemo
    && left.optionalDescription === right.optionalDescription
}

export function conflictAfterLatestLoadFailure(
  current: U04ConflictFeedback,
  message: string,
): U04ConflictFeedback {
  return { ...current, latestLoadError: message }
}

/** Keep the user's draft on every unsuccessful save; adopt persisted values only after success. */
export function draftAfterU04SaveResult(
  currentDraft: U04Draft,
  result: RepoResult<EventRecord>,
): U04Draft {
  return result.kind === 'ok' ? createU04Draft(result.value.input) : currentDraft
}
