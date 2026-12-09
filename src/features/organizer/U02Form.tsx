import { useState, type FormEvent } from 'react'
import { Button, Card, FormField, PageLayout, StatusMessage } from '../../ui/components'
import styles from './U02Form.module.css'

const equipmentOptions = [
  ['tables_chairs', '机・いす'],
  ['audio_visual', '音響・映像'],
  ['power_internet', '電源・インターネット'],
  ['other', 'その他'],
] as const

/**
 * U02 form-only draft UI. Its local strings are presentation state, not an
 * EventInput replacement. Connect to D's canonical type/repository when present.
 */
export function U02Form() {
  const [eventType, setEventType] = useState('')
  const [audience, setAudience] = useState('')
  const [dateKind, setDateKind] = useState('unanswered')
  const [dateValue, setDateValue] = useState('')
  const [venueStatus, setVenueStatus] = useState('')
  const [region, setRegion] = useState('')
  const [organizerForm, setOrganizerForm] = useState('')
  const [equipmentNeed, setEquipmentNeed] = useState('unanswered')
  const [equipmentCategories, setEquipmentCategories] = useState<string[]>([])
  const [saveAttempted, setSaveAttempted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Persistence is intentionally not simulated as successful.
    setSaveAttempted(true)
  }

  function handleEquipmentNeedChange(value: string) {
    setEquipmentNeed(value)
    if (value !== 'yes') setEquipmentCategories([])
  }

  function toggleEquipmentCategory(value: string) {
    setEquipmentCategories((current) =>
      current.includes(value)
        ? current.filter((category) => category !== value)
        : [...current, value],
    )
  }

  return (
    <PageLayout
      eyebrow="企画する · U02"
      title="イベントのことを教えてください"
      description="決まっていない項目は「未定」、まだ答えたくない項目は「未回答」のままにできます。入力内容はこの画面を開いている間だけ保持されます。"
    >
      <Card>
        <form className={styles.form} onSubmit={handleSubmit}>
          <fieldset className={styles.group}>
            <legend>1. イベントの種類</legend>
            <SelectField label="どんなイベントですか？" value={eventType} onChange={setEventType}>
              <option value="">選択してください（未回答）</option>
              <option value="workshop">体験会・ワークショップ</option>
              <option value="lecture">勉強会・講座</option>
              <option value="exchange">交流会・意見交換会</option>
              <option value="other">その他</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>2. 参加する人</legend>
            <SelectField label="どなたが参加しますか？" value={audience} onChange={setAudience}>
              <option value="">選択してください（未回答）</option>
              <option value="minors">子ども・未成年</option>
              <option value="adults">大人</option>
              <option value="both">子ども・未成年と大人</option>
              <option value="undecided">未定</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>3. 開催する時期</legend>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="u02-date-kind">開催時期</label>
              <select
                className={styles.select}
                id="u02-date-kind"
                value={dateKind}
                onChange={(event) => {
                  setDateKind(event.target.value)
                  setDateValue('')
                }}
              >
                <option value="unanswered">選択してください（未回答）</option>
                <option value="date">年月日で決める</option>
                <option value="month">年月で決める</option>
                <option value="undecided">未定</option>
              </select>
            </div>
            <p className={styles.hint}>開催時期の種類を切り替えると、入力済みの日付や月は消去されます。</p>
            {dateKind === 'date' ? (
              <FormField label="開催日" name="date" type="date" value={dateValue} onChange={(event) => setDateValue(event.target.value)} />
            ) : null}
            {dateKind === 'month' ? (
              <FormField label="開催する月" name="date" type="month" value={dateValue} onChange={(event) => setDateValue(event.target.value)} />
            ) : null}
            {(dateKind === 'date' || dateKind === 'month') && !dateValue ? (
              <p className={styles.hint}>日付または月が未入力の間は、正式な開催日データは作成されません。</p>
            ) : null}
          </fieldset>

          <fieldset className={styles.group}>
            <legend>4. 会場の状況</legend>
            <SelectField label="会場はどこまで決まっていますか？" value={venueStatus} onChange={setVenueStatus}>
              <option value="">選択してください（未回答）</option>
              <option value="undecided">未定</option>
              <option value="candidate">候補あり</option>
              <option value="confirmed">場所が決まっている</option>
              <option value="no_physical_venue">物理会場なし</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>5. 開催する地域</legend>
            <SelectField label="どの地域で開きたいですか？" value={region} onChange={setRegion}>
              <option value="">選択してください（未回答）</option>
              <option value="takaoka">高岡市</option>
              <option value="toyama_other">富山県内のその他の地域</option>
              <option value="outside_toyama">富山県外</option>
              <option value="undecided">未定</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>6. 主催する人</legend>
            <SelectField label="何人で主催しますか？" value={organizerForm} onChange={setOrganizerForm}>
              <option value="">選択してください（未回答）</option>
              <option value="solo">一人</option>
              <option value="group">複数人</option>
              <option value="undecided">未定</option>
            </SelectField>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>補助回答：設備</legend>
            <SelectField label="設備の準備が必要ですか？" value={equipmentNeed} onChange={handleEquipmentNeedChange}>
              <option value="unanswered">選択してください（未回答）</option>
              <option value="undecided">未定</option>
              <option value="yes">必要</option>
              <option value="none_identified">今のところ必要な設備はない</option>
            </SelectField>
            <p className={styles.hint}>「必要」から別の選択に変えると、選んだ設備カテゴリは消去されます。</p>
            {equipmentNeed === 'yes' ? (
              <fieldset className={styles.checkGroup}>
                <legend>必要そうな設備（複数選択・未選択でもかまいません）</legend>
                {equipmentOptions.map(([value, label]) => (
                  <label className={styles.checkbox} key={value}>
                    <input
                      type="checkbox"
                      checked={equipmentCategories.includes(value)}
                      onChange={() => toggleEquipmentCategory(value)}
                    />
                    <span>{label}</span>
                  </label>
                ))}
                <p className={styles.hint}>設備カテゴリは未選択の状態から始まります。必要なものを推測して選ぶことはありません。</p>
              </fieldset>
            ) : null}
          </fieldset>

          <div className={styles.actions}>
            <Button type="submit" variant="secondary">保存を試す（未接続）</Button>
          </div>
        </form>
      </Card>

      {saveAttempted ? (
        <StatusMessage tone="warning">
          保存機能はまだ接続されていません。入力内容は消さず、この画面に保持しています。保存済みではなく、次の画面にも進みません。
        </StatusMessage>
      ) : (
        <StatusMessage tone="info">
          この画面は入力確認用の仮画面です。データは保存されず、画面を閉じると失われます。
        </StatusMessage>
      )}
    </PageLayout>
  )
}

type SelectFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  children: React.ReactNode
}

function SelectField({ label, value, onChange, children }: SelectFieldProps) {
  const id = `u02-${label.replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase()}`
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      <select className={styles.select} id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </div>
  )
}
