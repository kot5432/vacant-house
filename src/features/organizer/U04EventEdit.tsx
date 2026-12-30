import { useEffect, useState } from 'react'
import type { OrganizerRepository } from '../../domain/repository'
import type { EventRecord, RecheckCode } from '../../domain/types'
import { Button, Card, FormField, PageLayout, StatusMessage } from '../../ui/components'
import {
  areU04InputsEqual, conflictAfterLatestLoadFailure, convertU04Draft, createU04Draft,
  draftAfterU04SaveResult, type U04ConflictFeedback, type U04Draft,
} from './U04EventEditModel'
import type { U02DraftField } from './U02FormModel'
import styles from './U04EventEdit.module.css'

type U04EventEditProps = {
  event: EventRecord
  repository: OrganizerRepository
  onSaved: (event: EventRecord) => void
  onCancel: () => void
}

type Feedback =
  | { kind: 'idle' }
  | { kind: 'saving' }
  | { kind: 'saved'; event: EventRecord; changed: boolean }
  | { kind: 'error'; text: string }
  | U04ConflictFeedback
  | { kind: 'not_found' }

const eventTypeOptions = [
  ['workshop', '体験会・ワークショップ'],
  ['lecture', '勉強会・講座'],
  ['exchange', '交流会・意見交換会'],
  ['other', 'その他'],
] as const
const audienceOptions = [
  ['minors', '子ども・未成年'], ['adults', '大人'], ['both', '子ども・未成年と大人'], ['undecided', '未定'],
] as const
const venueStatusOptions = [
  ['undecided', '未定'], ['candidate', '候補あり'], ['confirmed', '場所が決まっている'], ['no_physical_venue', '物理会場なし'],
] as const
const regionOptions = [
  ['takaoka', '高岡市'], ['toyama_other', '富山県内のその他の地域'], ['outside_toyama', '富山県外'], ['undecided', '未定'],
] as const
const organizerOptions = [['solo', '一人'], ['group', '複数人'], ['undecided', '未定']] as const
const equipmentOptions = [
  ['tables_chairs', '机・いす'], ['audio_visual', '音響・映像'], ['power_internet', '電源・インターネット'], ['other', 'その他'],
] as const
const venueCategoryOptions = [
  ['takaoka_community_center', '高岡市地域交流センター'], ['other', 'その他の施設・場所'],
] as const
const facilityAgeOptions = [['minors_only', '子どものみ'], ['includes_adults', '大人を含む']] as const

const recheckLabels: Record<RecheckCode, string> = {
  RECHECK_EVENT_TYPE_CHANGED: 'イベントの種類の変更',
  RECHECK_AUDIENCE_CHANGED: '参加対象の変更',
  RECHECK_DATE_CHANGED: '開催時期の変更',
  RECHECK_ORGANIZER_CHANGED: '主催体制の変更',
  RECHECK_VENUE_CHANGED: '会場条件の変更',
  RECHECK_EQUIPMENT_CHANGED: '設備条件の変更',
  RECHECK_ATTENDEE_COUNT_CHANGED: '参加人数の変更',
  RECHECK_OFFICIAL_SOURCE_CHANGED: '公式情報の改訂',
}

function SelectField({
  label,
  value,
  options,
  onChange,
  disabled,
  includeUnanswered = false,
}: {
  label: string
  value: string
  options: readonly (readonly [string, string])[]
  onChange: (value: string) => void
  disabled: boolean
  includeUnanswered?: boolean
}) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>
        {label}
        <select className={styles.select} value={value} disabled={disabled} onChange={(event) => onChange(event.currentTarget.value)}>
          {includeUnanswered ? <option value="unanswered">未回答</option> : null}
          {options.map(([optionValue, optionLabel]) => <option key={optionValue} value={optionValue}>{optionLabel}</option>)}
        </select>
      </label>
    </div>
  )
}

function isValidDraftField(field: string): field is U02DraftField {
  return [
    'eventType', 'audience', 'dateKind', 'dateValue', 'venueStatus', 'region', 'organizerForm',
    'attendeeCountKind', 'attendeeCountValue', 'responsibleKind', 'equipmentNeed', 'equipmentCategories',
    'venueCategoryKind', 'facilityUsersAgeKind',
  ].includes(field)
}

function recheckSummary(event: EventRecord): Array<{ taskId: string; reasons: string[] }> {
  return Object.values(event.progressByTask)
    .filter((progress) => progress?.needsRecheck)
    .map((progress) => ({
      taskId: progress!.taskId,
      reasons: progress!.recheckReasonCodes.map((code) => recheckLabels[code]),
    }))
    .sort((left, right) => left.taskId.localeCompare(right.taskId))
}

export function U04EventEdit({ event, repository, onSaved, onCancel }: U04EventEditProps) {
  const [baseEvent, setBaseEvent] = useState(event)
  const [draft, setDraft] = useState<U04Draft>(() => createU04Draft(event.input))
  const [feedback, setFeedback] = useState<Feedback>({ kind: 'idle' })
  const [latestEvent, setLatestEvent] = useState<EventRecord | null>(null)
  const [validationErrors, setValidationErrors] = useState<Partial<Record<U02DraftField, string>>>({})
  const [loadingLatest, setLoadingLatest] = useState(false)

  useEffect(() => {
    if (event.eventId !== baseEvent.eventId) {
      setBaseEvent(event)
      setDraft(createU04Draft(event.input))
      setFeedback({ kind: 'idle' })
      setLatestEvent(null)
      setValidationErrors({})
      setLoadingLatest(false)
    } else if (event.revision > baseEvent.revision) {
      setLatestEvent(event)
      setFeedback({ kind: 'conflict', latestRevision: event.revision })
    }
  }, [event.eventId, event.revision, baseEvent.eventId, baseEvent.revision])

  const isBusy = feedback.kind === 'saving' || loadingLatest
  const converted = convertU04Draft(draft)
  const hasChanges = converted.kind === 'valid' && !areU04InputsEqual(converted.input, baseEvent.input)
  const facilityAnswersApply = draft.region === 'takaoka'
    && (draft.venueStatus === 'candidate' || draft.venueStatus === 'confirmed')
  const facilityAgeApplies = facilityAnswersApply && draft.venueCategoryKind === 'takaoka_community_center'

  function update(patch: Partial<U04Draft>) {
    setDraft((current) => ({ ...current, ...patch }))
    setFeedback((current) => current.kind === 'conflict' || current.kind === 'not_found'
      ? current
      : { kind: 'idle' })
    setLatestEvent((current) => feedback.kind === 'conflict' ? current : null)
    setValidationErrors({})
  }

  async function loadLatestEvent() {
    setFeedback((current) => current.kind === 'conflict' ? { ...current, latestLoadError: undefined } : current)
    setLoadingLatest(true)
    try {
      const result = await repository.getEvent(baseEvent.eventId)
      if (result.kind === 'ok') {
        setLatestEvent(result.value)
        setFeedback({ kind: 'conflict', latestRevision: result.value.revision })
      } else if (result.kind === 'not_found') {
        setLatestEvent(null)
        setFeedback({ kind: 'not_found' })
      } else {
        const message = result.kind === 'invalid_input' || result.kind === 'unavailable'
          ? result.detail
          : '最新の保存内容を読み込めませんでした。編集草稿と競合状態は保持しています。'
        setFeedback((current) => current.kind === 'conflict'
          ? conflictAfterLatestLoadFailure(current, message)
          : { kind: 'error', text: message })
      }
    } catch {
      const message = '最新の保存内容を読み込めませんでした。編集草稿と競合状態は保持しています。'
      setFeedback((current) => current.kind === 'conflict'
        ? conflictAfterLatestLoadFailure(current, message)
        : { kind: 'error', text: message })
    } finally {
      setLoadingLatest(false)
    }
  }

  function replaceDraftWithLatest() {
    if (!latestEvent) return
    setBaseEvent(latestEvent)
    setDraft(createU04Draft(latestEvent.input))
    setLatestEvent(null)
    setValidationErrors({})
    setFeedback({ kind: 'idle' })
  }

  async function saveChanges() {
    if (isBusy) return
    const result = convertU04Draft(draft)
    if (result.kind === 'invalid') {
      setValidationErrors(result.errors)
      setFeedback({ kind: 'idle' })
      return
    }
    if (!hasChanges) {
      setFeedback({ kind: 'saved', event: baseEvent, changed: false })
      return
    }

    // Save the normalized input, but keep the user's editable draft unchanged
    // unless the repository confirms the transaction.
    setFeedback({ kind: 'saving' })
    setValidationErrors({})
    let saved: Awaited<ReturnType<OrganizerRepository['saveEventInput']>>
    try {
      saved = await repository.saveEventInput(baseEvent.eventId, result.input, baseEvent.revision)
    } catch {
      setFeedback({ kind: 'error', text: '変更を保存できませんでした。編集内容はこの画面に残っています。' })
      return
    }
    setDraft(draftAfterU04SaveResult(draft, saved))
    if (saved.kind === 'ok') {
      setBaseEvent(saved.value)
      setFeedback({ kind: 'saved', event: saved.value, changed: true })
      onSaved(saved.value)
      return
    }
    if (saved.kind === 'conflict') {
      setFeedback({ kind: 'conflict', latestRevision: saved.latestRevision })
      setLatestEvent(null)
      return
    }
    if (saved.kind === 'not_found') {
      setFeedback({ kind: 'not_found' })
      setLatestEvent(null)
      return
    }
    setFeedback({
      kind: 'error',
      text: saved.kind === 'invalid_input' || saved.kind === 'unavailable' || saved.kind === 'unsupported_backup'
        ? saved.detail
        : '変更を保存できませんでした。編集内容はこの画面に残っています。',
    })
  }

  const activeRechecks = feedback.kind === 'saved' ? recheckSummary(feedback.event) : []

  return (
    <PageLayout
      eyebrow="企画する · U04"
      title="イベント情報を編集"
      description="編集内容は保存するまで元の記録に反映されません。保存時は変更に関係する親タスクだけが再確認になります。"
      backAction={<Button variant="secondary" disabled={isBusy} onClick={onCancel}>編集をキャンセル</Button>}
    >
      <Card>
        <form className={styles.form} onSubmit={(event) => { event.preventDefault(); void saveChanges() }} noValidate>
          <StatusMessage tone="info">編集開始時のrevision：{baseEvent.revision}。別の画面で先に保存された場合は競合として扱い、草稿を黙って上書きしません。</StatusMessage>

          <fieldset className={styles.group} disabled={isBusy}>
            <legend>イベントの基本情報</legend>
            <SelectField label="イベントの種類" value={draft.eventType} options={eventTypeOptions}
              disabled={isBusy} onChange={(value) => update({ eventType: value })} />
            <SelectField label="参加する人" value={draft.audience} options={audienceOptions}
              disabled={isBusy} onChange={(value) => update({ audience: value })} />
            <SelectField label="開催時期" value={draft.dateKind} options={[
              ['date', '年月日で決める'], ['month', '年月で決める'], ['undecided', '未定'],
            ]} includeUnanswered disabled={isBusy} onChange={(value) => update({ dateKind: value, dateValue: value === draft.dateKind ? draft.dateValue : '' })} />
            {draft.dateKind === 'date' || draft.dateKind === 'month' ? (
              <FormField label={draft.dateKind === 'date' ? '開催日' : '開催する月'} name="event-date"
                type={draft.dateKind === 'date' ? 'date' : 'month'} value={draft.dateValue}
                error={validationErrors.dateValue} disabled={isBusy}
                onChange={(change) => update({ dateValue: change.currentTarget.value })} />
            ) : null}
            <SelectField label="会場の状況" value={draft.venueStatus} options={venueStatusOptions} includeUnanswered
              disabled={isBusy} onChange={(value) => update({ venueStatus: value })} />
            <SelectField label="開催する地域" value={draft.region} options={regionOptions} includeUnanswered
              disabled={isBusy} onChange={(value) => update({ region: value })} />
            <SelectField label="主催する人" value={draft.organizerForm} options={organizerOptions} includeUnanswered
              disabled={isBusy} onChange={(value) => update({ organizerForm: value })} />
          </fieldset>

          <fieldset className={styles.group} disabled={isBusy}>
            <legend>準備に関する補助情報</legend>
            <SelectField label="参加人数の見込み" value={draft.attendeeCountKind} options={[
              ['answered', '人数を入力する'], ['undecided', '未定'],
            ]} includeUnanswered disabled={isBusy} onChange={(value) => update({
              attendeeCountKind: value,
              ...(value !== 'answered' ? { attendeeCountValue: '' } : {}),
            })} />
            {draft.attendeeCountKind === 'answered' ? (
              <FormField label="参加人数（人）" name="attendee-count" type="text" inputMode="numeric"
                value={draft.attendeeCountValue} error={validationErrors.attendeeCountValue} disabled={isBusy}
                onChange={(change) => update({ attendeeCountValue: change.currentTarget.value })} />
            ) : null}
            <SelectField label="運営責任者の状況" value={draft.responsibleKind} options={[
              ['decided', '決まっている'], ['not_decided', 'まだ決まっていない'], ['undecided', '未定'],
            ]} includeUnanswered disabled={isBusy} onChange={(value) => update({ responsibleKind: value })} />
            <SelectField label="設備の準備" value={draft.equipmentNeed} options={[
              ['yes', '必要'], ['none_identified', '必要なものはない'], ['undecided', '未定'],
            ]} includeUnanswered disabled={isBusy} onChange={(value) => update({
              equipmentNeed: value,
              ...(value !== 'yes' ? { equipmentCategories: [] } : {}),
            })} />
            {draft.equipmentNeed === 'yes' ? (
              <fieldset className={styles.checkGroup}>
                <legend>設備カテゴリ（任意）</legend>
                {equipmentOptions.map(([value, label]) => (
                  <label className={styles.checkbox} key={value}>
                    <input type="checkbox" checked={draft.equipmentCategories.includes(value)} disabled={isBusy}
                      onChange={() => update({ equipmentCategories: draft.equipmentCategories.includes(value)
                        ? draft.equipmentCategories.filter((category) => category !== value)
                        : [...draft.equipmentCategories, value] })} />
                    {label}
                  </label>
                ))}
              </fieldset>
            ) : null}
          </fieldset>

          {facilityAnswersApply ? (
            <fieldset className={styles.group} disabled={isBusy}>
              <legend>会場の施設情報</legend>
              <SelectField label="施設カテゴリ" value={draft.venueCategoryKind} options={venueCategoryOptions} includeUnanswered
                disabled={isBusy} onChange={(value) => update({ venueCategoryKind: value })} />
              {facilityAgeApplies ? (
                <SelectField label="施設を利用する人の年齢構成" value={draft.facilityUsersAgeKind} options={facilityAgeOptions}
                  includeUnanswered disabled={isBusy} onChange={(value) => update({ facilityUsersAgeKind: value })} />
              ) : (
                <p className={styles.hint}>地域交流センター以外では、施設利用者の年齢構成は保存時に未回答へ戻します。</p>
              )}
              <FormField label="候補施設名のメモ（任意）" name="venue-name-memo" type="text"
                value={draft.venueNameMemo} disabled={isBusy}
                hint="候補施設が変わった場合は、このメモも新しい候補名に書き換えるか空にしてください。施設名からカテゴリは推測しません。"
                onChange={(change) => update({ venueNameMemo: change.currentTarget.value })} />
            </fieldset>
          ) : (
            <StatusMessage tone="info">地域または会場条件が変わったため、施設固有の回答と施設名メモは保存時にクリアします。キャンセルすれば元の保存内容は変わりません。</StatusMessage>
          )}

          <label className={styles.field}>
            <span className={styles.label}>補足（任意）</span>
            <textarea className={styles.textarea} value={draft.optionalDescription} disabled={isBusy}
              onChange={(change) => update({ optionalDescription: change.currentTarget.value })} />
          </label>

          {feedback.kind === 'saving' ? <StatusMessage tone="info">変更を保存中です。</StatusMessage> : null}
          {feedback.kind === 'saved' ? (
            <StatusMessage tone="success">
              {feedback.changed
                ? `変更を保存しました（revision ${feedback.event.revision}）。`
                : '保存内容を確認しました。変更はありません。'}
              {activeRechecks.length > 0 ? (
                <ul>{activeRechecks.map(({ taskId, reasons }) => <li key={taskId}>{taskId}：{reasons.join('、') || '要再確認'}</li>)}</ul>
              ) : null}
            </StatusMessage>
          ) : null}
          {feedback.kind === 'error' ? <StatusMessage tone="error">{feedback.text}</StatusMessage> : null}
          {loadingLatest ? <StatusMessage tone="info">最新の保存内容を読み込み中です。草稿はそのまま保持しています。</StatusMessage> : null}
          {feedback.kind === 'conflict' ? (
            <div className={styles.feedbackGroup}>
              <StatusMessage tone="error">
                別の画面で企画が更新されました。こちらの編集草稿は保持しています。最新revision：{feedback.latestRevision ?? '確認中'}。自動で統合・上書きはしていません。
              </StatusMessage>
              {feedback.latestLoadError ? <StatusMessage tone="error">{feedback.latestLoadError}</StatusMessage> : null}
              {latestEvent ? (
                <Button variant="secondary" onClick={replaceDraftWithLatest}>
                  草稿を破棄して最新の保存内容から編集し直す
                </Button>
              ) : (
                <Button variant="secondary" loading={loadingLatest} onClick={() => void loadLatestEvent()}>
                  最新の保存内容を確認する
                </Button>
              )}
            </div>
          ) : null}
          {feedback.kind === 'not_found' ? (
            <StatusMessage tone="error">この企画は見つかりません。保存したとは表示せず、現在の編集内容は画面に残しています。</StatusMessage>
          ) : null}

          {converted.kind === 'invalid' ? (
            <div className={styles.errorList} role="alert">
              {Object.entries(converted.errors).map(([field, message]) => <p key={field}>{message}</p>)}
            </div>
          ) : null}
          {Object.entries(validationErrors).map(([field, message]) => isValidDraftField(field) && message
            ? <p className={styles.error} key={field}>{message}</p>
            : null)}

          <div className={styles.actions}>
            <Button variant="secondary" disabled={isBusy} onClick={onCancel}>キャンセル</Button>
            <Button type="submit" loading={feedback.kind === 'saving'} disabled={!hasChanges || feedback.kind === 'conflict' || feedback.kind === 'not_found'}>
              変更を反映する
            </Button>
          </div>
        </form>
      </Card>
    </PageLayout>
  )
}
