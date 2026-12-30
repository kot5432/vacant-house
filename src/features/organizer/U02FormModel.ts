import type {
  Audience, EventDate, EventInput, EventType, FacilityUsersAge, Known,
  OrganizerForm, Region, VenueCategory, VenueStatus, EquipmentCategory,
} from '../../domain/types'

export type U02Draft = {
  eventType: string
  audience: string
  dateKind: string
  dateValue: string
  venueStatus: string
  region: string
  organizerForm: string
  attendeeCountKind: string
  attendeeCountValue: string
  responsibleKind: string
  equipmentNeed: string
  equipmentCategories: string[]
  venueCategoryKind: string
  facilityUsersAgeKind: string
}

export type U02DraftField = keyof U02Draft
export type U02ConversionResult =
  | { kind: 'invalid'; errors: Partial<Record<U02DraftField, string>> }
  | { kind: 'valid'; input: EventInput; warnings: string[] }

export function createEmptyU02Draft(): U02Draft {
  return {
    eventType: '', audience: '', dateKind: 'unanswered', dateValue: '',
    venueStatus: '', region: '', organizerForm: '',
    attendeeCountKind: 'unanswered', attendeeCountValue: '',
    responsibleKind: 'unanswered',
    equipmentNeed: 'unanswered', equipmentCategories: [],
    venueCategoryKind: 'unanswered', facilityUsersAgeKind: 'unanswered',
  }
}

const eventTypes: readonly EventType[] = ['workshop', 'lecture', 'exchange', 'other']
const audiences: readonly Audience[] = ['minors', 'adults', 'both', 'undecided']
const venueStatuses: readonly VenueStatus[] = ['undecided', 'candidate', 'confirmed', 'no_physical_venue']
const regions: readonly Region[] = ['takaoka', 'toyama_other', 'outside_toyama', 'undecided']
const organizerForms: readonly OrganizerForm[] = ['solo', 'group', 'undecided']
const venueCategories: readonly VenueCategory[] = ['takaoka_community_center', 'other']
const facilityAgeAnswers: readonly FacilityUsersAge[] = ['minors_only', 'includes_adults']
const equipmentValues: readonly EquipmentCategory[] = ['tables_chairs', 'audio_visual', 'power_internet', 'other']

function isOneOf<T extends string>(value: string, values: readonly T[]): value is T {
  return values.includes(value as T)
}

function isRealDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (year < 1 || month < 1 || month > 12) return false
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
  const daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  return day >= 1 && day <= daysInMonth[month - 1]
}

function isRealMonth(value: string): boolean {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value)
  return Boolean(match && Number(match[1]) >= 1)
}

function optionalValue<T extends string>(
  selection: string,
  values: readonly T[],
  field: U02DraftField,
  label: string,
  errors: Partial<Record<U02DraftField, string>>,
): Known<T> | null {
  if (selection === 'unanswered') {
    return { kind: 'unanswered' }
  }
  if (selection === 'undecided') {
    return { kind: 'undecided' }
  }
  if (!isOneOf(selection, values)) {
    errors[field] = `${label}を選び直してください。`
    return null
  }
  return { kind: 'answered', value: selection }
}

function parseDate(draft: U02Draft, errors: Partial<Record<U02DraftField, string>>): EventDate | null {
  if (draft.dateKind === 'undecided') {
    if (draft.dateValue !== '') errors.dateKind = '未定を選んだ場合、日付や月は入力できません。'
    return { kind: 'undecided' }
  }
  if (draft.dateKind === 'date' && isRealDate(draft.dateValue)) {
    return { kind: 'date', value: draft.dateValue }
  }
  if (draft.dateKind === 'month' && isRealMonth(draft.dateValue)) {
    return { kind: 'month', value: draft.dateValue }
  }
  if (draft.dateKind === 'date') errors.dateValue = '実在する開催日を入力してください。'
  else if (draft.dateKind === 'month') errors.dateValue = '開催する年月を入力してください。'
  else errors.dateKind = '開催時期を選んでください。'
  return null
}

export function convertU02Draft(draft: U02Draft, asOfLocalCalendarDate?: string): U02ConversionResult {
  const errors: Partial<Record<U02DraftField, string>> = {}
  if (!isOneOf(draft.eventType, eventTypes)) errors.eventType = 'イベントの種類を選んでください。'
  if (!isOneOf(draft.audience, audiences)) errors.audience = '参加する人を選んでください。未定も選べます。'
  const date = parseDate(draft, errors)
  if (!isOneOf(draft.venueStatus, venueStatuses)) errors.venueStatus = '会場の状況を選んでください。未定も選べます。'
  if (!isOneOf(draft.region, regions)) errors.region = '開催する地域を選んでください。未定も選べます。'
  if (!isOneOf(draft.organizerForm, organizerForms)) errors.organizerForm = '主催する人を選んでください。未定も選べます。'

  let attendeeCount: Known<number> = { kind: 'unanswered' }
  if (draft.attendeeCountKind === 'undecided') {
    if (draft.attendeeCountValue !== '') errors.attendeeCountValue = '未定を選んだ場合、人数は入力できません。'
    attendeeCount = { kind: 'undecided' }
  } else if (draft.attendeeCountKind === 'answered') {
    if (!/^\d+$/.test(draft.attendeeCountValue)) {
      errors.attendeeCountValue = '参加人数は1以上の整数で入力してください。'
    } else {
      const count = Number(draft.attendeeCountValue)
      if (!Number.isSafeInteger(count) || count < 1) {
        errors.attendeeCountValue = '参加人数は1以上の安全な整数で入力してください。'
      } else {
        attendeeCount = { kind: 'answered', value: count }
      }
    }
  } else if (draft.attendeeCountKind !== 'unanswered' || draft.attendeeCountValue !== '') {
    errors.attendeeCountKind = '参加人数の状態を選び直してください。'
  }

  const responsible = optionalValue(
    draft.responsibleKind, ['decided', 'not_decided'],
    'responsibleKind', '責任者の状況', errors,
  )
  const equipmentNeed = optionalValue(
    draft.equipmentNeed, ['yes', 'none_identified'],
    'equipmentNeed', '設備の準備', errors,
  )
  const equipmentCategories = Array.isArray(draft.equipmentCategories) ? draft.equipmentCategories : []
  const canonicalEquipmentCategories = equipmentCategories.filter(
    (item): item is EquipmentCategory => isOneOf(item, equipmentValues),
  )
  if (!Array.isArray(draft.equipmentCategories)
    || equipmentCategories.some((item) => !isOneOf(item, equipmentValues))
    || new Set(equipmentCategories).size !== equipmentCategories.length) {
    errors.equipmentCategories = '設備カテゴリを選び直してください。'
  }
  if (equipmentNeed?.kind !== 'answered' || equipmentNeed.value !== 'yes') {
    if (equipmentCategories.length > 0) errors.equipmentCategories = '設備が必要な場合だけカテゴリを選べます。'
  }

  const venueCategory = optionalValue(
    draft.venueCategoryKind, venueCategories,
    'venueCategoryKind', '施設カテゴリ', errors,
  ) ?? { kind: 'unanswered' }
  const facilityUsersAge = optionalValue(
    draft.facilityUsersAgeKind, facilityAgeAnswers,
    'facilityUsersAgeKind', '施設を利用する人の年齢構成', errors,
  ) ?? { kind: 'unanswered' }

  if (Object.keys(errors).length > 0 || !date || !isOneOf(draft.eventType, eventTypes)
    || !isOneOf(draft.audience, audiences) || !isOneOf(draft.venueStatus, venueStatuses)
    || !isOneOf(draft.region, regions) || !isOneOf(draft.organizerForm, organizerForms)
    || !responsible || !equipmentNeed) {
    return { kind: 'invalid', errors }
  }

  const warnings: string[] = []
  if (asOfLocalCalendarDate && isRealDate(asOfLocalCalendarDate) && date.kind !== 'undecided') {
    const isPast = date.kind === 'date'
      ? date.value < asOfLocalCalendarDate
      : date.value < asOfLocalCalendarDate.slice(0, 7)
    if (isPast) warnings.push(date.kind === 'date'
      ? '選択された開催日は過去です。この日付のまま準備プランを作成できます。'
      : '選択された開催月は過去です。この月のまま準備プランを作成できます。')
  }
  if (attendeeCount.kind === 'answered' && attendeeCount.value > 1000) {
    warnings.push('このアプリは小規模な地域イベントの準備を中心に案内します。参加人数が多い場合、必要な確認事項を網羅できないことがあります。')
  }

  return {
    kind: 'valid',
    input: {
      eventType: draft.eventType,
      audience: draft.audience,
      date,
      venueStatus: draft.venueStatus,
      region: draft.region,
      organizerForm: draft.organizerForm,
      attendeeCount,
      responsible,
      equipmentNeed,
      equipmentCategories: equipmentNeed.kind === 'answered' && equipmentNeed.value === 'yes'
        ? [...canonicalEquipmentCategories] : [],
      venueCategory,
      facilityUsersAge,
    },
    warnings,
  }
}
