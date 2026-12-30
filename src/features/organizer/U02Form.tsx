import { useState, type FormEvent } from 'react'
import { Button, Card, FormField, PageLayout, StatusMessage } from '../../ui/components'
import {
  convertU02Draft, createEmptyU02Draft, type U02ConversionResult, type U02Draft,
  type U02DraftField,
} from './U02FormModel'
import styles from './U02Form.module.css'

const equipmentOptions = [
  ['tables_chairs', '机・いす'],
  ['audio_visual', '音響・映像'],
  ['power_internet', '電源・インターネット'],
  ['other', 'その他'],
] as const

const fieldLabels: Partial<Record<U02DraftField, string>> = {
  eventType: 'イベントの種類',
  audience: '参加する人',
  dateKind: '開催時期',
  dateValue: '開催日・月',
  venueStatus: '会場の状況',
  region: '開催する地域',
  organizerForm: '主催する人',
  attendeeCountKind: '参加人数',
  attendeeCountValue: '参加人数',
  responsibleKind: '運営責任者',
  equipmentNeed: '設備の準備',
  equipmentCategories: '設備カテゴリ',
  venueCategoryKind: '施設カテゴリ',
  facilityUsersAgeKind: '施設利用者の年齢構成',
}

function localCalendarDate(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function U02Form() {
  const [draft, setDraft] = useState<U02Draft>(createEmptyU02Draft)
  const [conversion, setConversion] = useState<U02ConversionResult | null>(null)

  function update(patch: Partial<U02Draft>) {
    setDraft((current) => ({ ...current, ...patch }))
    setConversion(null)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setConversion(convertU02Draft(draft, localCalendarDate()))
  }

  function handleDateKindChange(value: string) {
    update({ dateKind: value, dateValue: '' })
  }

  function handleRegionChange(value: string) {
    update({ region: value })
  }

  function handleVenueStatusChange(value: string) {
    update({ venueStatus: value })
  }

  function handleVenueCategoryChange(value: string) {
    update({ venueCategoryKind: value })
  }

  function handleEquipmentNeedChange(value: string) {
    update({
      equipmentNeed: value,
      ...(value !== 'yes' ? { equipmentCategories: [] } : {}),
    })
  }

  function toggleEquipmentCategory(value: string) {
    const categories = draft.equipmentCategories
    update({
      equipmentCategories: categories.includes(value)
        ? categories.filter((category) => category !== value)
        : [...categories, value],
    })
  }

  function errorFor(field: U02DraftField): string | undefined {
    return conversion?.kind === 'invalid' ? conversion.errors[field] : undefined
  }

  const errors = conversion?.kind === 'invalid'
    ? Object.entries(conversion.errors).map(([field, message]) => `${fieldLabels[field as U02DraftField] ?? '入力'}：${message}`)
    : []
  const facilityQuestionsApply = draft.region === 'takaoka'
    && (draft.venueStatus === 'candidate' || draft.venueStatus === 'confirmed')
  const hasHiddenFacilityAnswers = (!facilityQuestionsApply
    && (draft.venueCategoryKind !== 'unanswered' || draft.facilityUsersAgeKind !== 'unanswered'))
    || (draft.venueCategoryKind !== 'takaoka_community_center'
      && draft.facilityUsersAgeKind !== 'unanswered')

  return (
    <PageLayout
      eyebrow="企画する · U02"
      title="イベントのことを教えてください"
      description="決まっていない項目は「未定」、まだ答えていない項目は「未回答」のままにできます。"
    >
      <Card>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <fieldset className={styles.group}>
            <legend>1. イベントの種類</legend>
            <SelectField label="どんなイベントですか？" value={draft.eventType}
              error={errorFor('eventType')} onChange={(value) => update({ eventType: value })}>
              <option value="">選択してください（未回答）</option>
              <option value="workshop">体験会・ワークショップ</option>
              <option value="lecture">勉強会・講座</option>
              <option value="exchange">交流会・意見交換会</option>
              <option value="other">その他</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>2. 参加する人</legend>
            <SelectField label="どなたが参加しますか？" value={draft.audience}
              error={errorFor('audience')} onChange={(value) => update({ audience: value })}>
              <option value="">選択してください（未回答）</option>
              <option value="minors">子ども・未成年</option>
              <option value="adults">大人</option>
              <option value="both">子ども・未成年と大人</option>
              <option value="undecided">未定</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>3. 開催する時期</legend>
            <SelectField label="開催時期" value={draft.dateKind} error={errorFor('dateKind')}
              onChange={handleDateKindChange}>
              <option value="unanswered">選択してください（未回答）</option>
              <option value="date">年月日で決める</option>
              <option value="month">年月で決める</option>
              <option value="undecided">未定</option>
            </SelectField>
            <p className={styles.hint}>種類を切り替えると、入力済みの日付や月は消去されます。</p>
            {draft.dateKind === 'date' ? (
              <FormField label="開催日" name="date" type="date" value={draft.dateValue}
                error={errorFor('dateValue')} onChange={(event) => update({ dateValue: event.target.value })} />
            ) : null}
            {draft.dateKind === 'month' ? (
              <FormField label="開催する月" name="date" type="month" value={draft.dateValue}
                error={errorFor('dateValue')} onChange={(event) => update({ dateValue: event.target.value })} />
            ) : null}
            {draft.dateKind === 'undecided' ? (
              <p className={styles.hint}>開催時期はまだ決まっていない状態として扱います。</p>
            ) : null}
          </fieldset>

          <fieldset className={styles.group}>
            <legend>4. 会場の状況</legend>
            <SelectField label="会場はどこまで決まっていますか？" value={draft.venueStatus}
              error={errorFor('venueStatus')} onChange={handleVenueStatusChange}>
              <option value="">選択してください（未回答）</option>
              <option value="undecided">未定</option>
              <option value="candidate">候補あり</option>
              <option value="confirmed">場所が決まっている</option>
              <option value="no_physical_venue">物理会場なし</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>5. 開催する地域</legend>
            <SelectField label="どの地域で開きたいですか？" value={draft.region}
              error={errorFor('region')} onChange={handleRegionChange}>
              <option value="">選択してください（未回答）</option>
              <option value="takaoka">高岡市</option>
              <option value="toyama_other">富山県内のその他の地域</option>
              <option value="outside_toyama">富山県外</option>
              <option value="undecided">未定</option>
            </SelectField>
            {hasHiddenFacilityAnswers ? (
              <p className={styles.hint}>条件に合わない施設の回答はこの画面を開いている間保持し、判定には使いません。</p>
            ) : null}
          </fieldset>

          <fieldset className={styles.group}>
            <legend>6. 主催する人</legend>
            <SelectField label="何人で主催しますか？" value={draft.organizerForm}
              error={errorFor('organizerForm')} onChange={(value) => update({ organizerForm: value })}>
              <option value="">選択してください（未回答）</option>
              <option value="solo">一人</option>
              <option value="group">複数人</option>
              <option value="undecided">未定</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>補助回答：想定参加人数</legend>
            <SelectField label="参加人数の見込み" value={draft.attendeeCountKind}
              error={errorFor('attendeeCountKind')} onChange={(value) => update({
                attendeeCountKind: value,
                ...(value !== 'answered' ? { attendeeCountValue: '' } : {}),
              })}>
              <option value="unanswered">未回答</option>
              <option value="undecided">未定</option>
              <option value="answered">人数を入力する</option>
            </SelectField>
            {draft.attendeeCountKind === 'answered' ? (
              <FormField label="参加人数（人）" name="attendee-count" type="text" inputMode="numeric"
                pattern="[0-9]*" value={draft.attendeeCountValue} error={errorFor('attendeeCountValue')}
                hint="1以上の整数を入力してください。1,001人以上も入力できます。"
                onChange={(event) => update({ attendeeCountValue: event.target.value })} />
            ) : null}
          </fieldset>

          <fieldset className={styles.group}>
            <legend>補助回答：運営責任者</legend>
            <SelectField label="運営責任者の状況" value={draft.responsibleKind}
              error={errorFor('responsibleKind')} onChange={(value) => update({ responsibleKind: value })}>
              <option value="unanswered">未回答</option>
              <option value="undecided">未定</option>
              <option value="decided">決まっている</option>
              <option value="not_decided">まだ決まっていない</option>
            </SelectField>
          </fieldset>

          {facilityQuestionsApply ? (
            <fieldset className={styles.group}>
              <legend>補助回答：施設の条件</legend>
              <SelectField label="会場の施設カテゴリ" value={draft.venueCategoryKind}
                error={errorFor('venueCategoryKind')} onChange={handleVenueCategoryChange}>
                <option value="unanswered">未回答</option>
                <option value="undecided">未定</option>
                <option value="takaoka_community_center">高岡市地域交流センター</option>
                <option value="other">その他の施設・場所</option>
              </SelectField>
              {draft.venueCategoryKind === 'takaoka_community_center' ? (
                <>
                  <SelectField label="施設を利用する人の年齢構成" value={draft.facilityUsersAgeKind}
                    error={errorFor('facilityUsersAgeKind')}
                    onChange={(value) => update({ facilityUsersAgeKind: value })}>
                    <option value="unanswered">未回答</option>
                    <option value="undecided">未定</option>
                    <option value="minors_only">未成年のみ</option>
                    <option value="includes_adults">成人を含む</option>
                  </SelectField>
                  <p className={styles.hint}>参加者の年齢とは別に、施設を使う主催者・利用者について回答してください。</p>
                </>
              ) : null}
            </fieldset>
          ) : null}

          <fieldset className={styles.group}>
            <legend>補助回答：設備</legend>
            <SelectField label="設備の準備が必要ですか？" value={draft.equipmentNeed}
              error={errorFor('equipmentNeed')} onChange={handleEquipmentNeedChange}>
              <option value="unanswered">未回答</option>
              <option value="undecided">未定</option>
              <option value="yes">必要</option>
              <option value="none_identified">今のところ必要な設備はない</option>
            </SelectField>
            <p className={styles.hint}>「必要」から別の選択に変えると、選んだ設備カテゴリは消去されます。</p>
            {draft.equipmentNeed === 'yes' ? (
              <fieldset className={styles.checkGroup}>
                <legend>必要そうな設備（複数選択・未選択でもかまいません）</legend>
                {equipmentOptions.map(([value, label]) => (
                  <label className={styles.checkbox} key={value}>
                    <input type="checkbox" checked={draft.equipmentCategories.includes(value)}
                      onChange={() => toggleEquipmentCategory(value)} />
                    <span>{label}</span>
                  </label>
                ))}
              </fieldset>
            ) : null}
          </fieldset>

          <div className={styles.actions}>
            <Button type="submit" variant="secondary">入力内容を確認</Button>
          </div>
        </form>
      </Card>

      {errors.length > 0 ? (
        <StatusMessage tone="error">
          <p>入力内容を確認してください。直した内容はこの画面に保持されます。</p>
          <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
        </StatusMessage>
      ) : null}
      {conversion?.kind === 'valid' ? (
        <StatusMessage tone="info">
          <p>入力を正式なEventInput型に変換できました。まだ保存されていません。画面を閉じると入力は失われます。</p>
          {conversion.warnings.map((warning) => <p key={warning}>{warning}</p>)}
        </StatusMessage>
      ) : null}
      {!conversion ? (
        <StatusMessage tone="info">
          入力途中の内容はこの画面を開いている間だけ保持されます。保存機能と画面接続はまだありません。
        </StatusMessage>
      ) : null}
    </PageLayout>
  )
}

type SelectFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  children: React.ReactNode
  error?: string
}

function SelectField({ label, value, onChange, children, error }: SelectFieldProps) {
  const id = `u02-${label.replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase()}`
  const errorId = error ? `${id}-error` : undefined
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      <select className={styles.select} id={id} value={value} aria-invalid={error ? true : undefined}
        aria-describedby={errorId} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
      {error ? <p className={styles.error} id={errorId}>{error}</p> : null}
    </div>
  )
}
