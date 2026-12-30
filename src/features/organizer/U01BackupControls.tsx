import { useState } from 'react'
import type { BackupEnvelope, EventId, EventRecord, ImportPreview } from '../../domain/types'
import { Button, Card, StatusMessage } from '../../ui/components'
import type { OrganizerRepositoryCore } from '../../storage/organizerRepository'
import { serializeBackupV1 } from '../../storage/backupV1'
import styles from './U01BackupControls.module.css'

type Props = { events: EventRecord[]; repository: OrganizerRepositoryCore; onImported?: () => void }

function warningText(preview: ImportPreview): string[] {
  return preview.warnings.map((warning) => warning.kind === 'future_exported_at'
    ? `書き出し日時 ${warning.exportedAt} がこの端末の現在日時より未来です。端末時計とファイル内容を確認してください。`
    : `保存日時が未来のイベントが${warning.events.length}件あります（${warning.events.map((event) => `${event.eventId}: ${event.timestamps.join('、')}`).join('／')}）。元の日時を変更せず復元します。`)
}

function download(envelope: BackupEnvelope) {
  const bytes = serializeBackupV1(envelope)
  const buffer = new ArrayBuffer(bytes.byteLength)
  new Uint8Array(buffer).set(bytes)
  const blob = new Blob([buffer], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `toyama-event-backup-${new Date().toISOString().slice(0, 10)}.json`
  anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}

export function U01BackupControls({ events, repository, onImported }: Props) {
  const [selected, setSelected] = useState<Set<EventId>>(new Set())
  const [selectedRevisions, setSelectedRevisions] = useState<Map<EventId, number>>(new Map())
  const [selectionNotice, setSelectionNotice] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [preview, setPreview] = useState<ImportPreview | null>(null)
  const [fileBytes, setFileBytes] = useState<Uint8Array | null>(null)
  const [reviewed, setReviewed] = useState(false)
  const [message, setMessage] = useState<{ tone: 'error' | 'success' | 'info'; text: string } | null>(null)

  const toggle = (event: EventRecord) => {
    const next = new Set(selected)
    if (next.has(event.eventId)) {
      next.delete(event.eventId)
      setSelectedRevisions((previous) => { const revisions = new Map(previous); revisions.delete(event.eventId); return revisions })
      setSelectionNotice(null)
    } else if (next.size < 100) {
      next.add(event.eventId)
      setSelectedRevisions((previous) => new Map(previous).set(event.eventId, event.revision))
      setSelectionNotice(null)
    } else {
      setSelectionNotice('1ファイルは100件までです。既存の選択を解除してから追加してください。')
    }
    setSelected(next)
  }

  const exportBackup = async () => {
    setBusy(true)
    setMessage(null)
    try {
      const result = await repository.exportSelected([...selected])
      if (result.kind !== 'ok') {
        setMessage({ tone: 'error', text: result.kind === 'unavailable' || result.kind === 'invalid_input' ? result.detail : '選択したイベントが見つかりません。保存済み一覧を更新して再選択してください。' })
        return
      }
      if (result.value.events.some((event) => selectedRevisions.get(event.eventId) !== event.revision)) {
        setMessage({ tone: 'error', text: '選択後に保存内容が変更されました。保存済み一覧を更新して対象を確認し直してください。バックアップファイルは作成していません。' })
        return
      }
      const omitted = Math.max(0, events.length - selected.size)
      if (!window.confirm(`このファイルには${selected.size}件を含み、${omitted}件は含みません。選択したデータには個人情報を含む可能性がある任意メモが含まれます。ダウンロードを開始しますか？`)) return
      download(result.value)
      setMessage({ tone: 'info', text: 'バックアップファイルのダウンロードを開始しました。保存先での保存完了はブラウザーで確認してください。' })
    } catch {
      setMessage({ tone: 'error', text: 'バックアップファイルを作成できませんでした。' })
    } finally { setBusy(false) }
  }

  const chooseFile = async (file: File | undefined) => {
    setPreview(null)
    setFileBytes(null)
    setReviewed(false)
    setMessage(null)
    if (!file) return
    if (file.size > 2_097_152) {
      setMessage({ tone: 'error', text: 'バックアップは2MiB以内にしてください。ファイルは読み込まず、元のデータも変更していません。' })
      return
    }
    setBusy(true)
    try {
      const bytes = new Uint8Array(await file.arrayBuffer())
      const result = await repository.previewImport(bytes)
      if (result.kind !== 'ok') {
        setMessage({ tone: 'error', text: result.kind === 'unsupported_backup' ? result.detail : 'バックアップを検証できませんでした。' })
        return
      }
      setPreview(result.value)
      setFileBytes(bytes)
    } catch {
      setMessage({ tone: 'error', text: 'ファイルを読み取れませんでした。元のデータは変更していません。' })
    } finally { setBusy(false) }
  }

  const confirm = async () => {
    if (!preview || (preview.warnings.length > 0 && !reviewed)) return
    setBusy(true)
    setMessage(null)
    try {
      const result = await repository.confirmImport(preview.previewId)
      if (result.kind === 'ok') {
        setPreview(null)
        setFileBytes(null)
        setReviewed(false)
        setSelected(new Set())
        setSelectedRevisions(new Map())
        setMessage({ tone: 'success', text: `${result.value.length}件を復元しました。` })
        onImported?.()
      } else if (result.kind === 'conflict' && fileBytes) {
        const refreshed = await repository.previewImport(fileBytes)
        if (refreshed.kind === 'ok') {
          setPreview(refreshed.value)
          setReviewed(false)
          setMessage({ tone: 'info', text: '保存済みイベントの状態が変わったため、プレビューを更新しました。内容をもう一度確認してください。' })
        } else {
          setPreview(null)
          setMessage({ tone: 'error', text: '保存済みイベントが変わり、プレビューを更新できませんでした。元のデータは変更していません。' })
        }
      } else {
        setMessage({ tone: 'error', text: result.kind === 'unavailable' ? `${result.detail} 既存データは変更されていません。` : '復元できませんでした。プレビューを作り直してください。既存データは変更されていません。' })
      }
    } catch {
      setMessage({ tone: 'error', text: '復元処理を完了できませんでした。既存データは変更されていません。再試行してください。' })
    } finally {
      setBusy(false)
    }
  }

  const conflicts = preview?.conflictingEventIds.length ?? 0
  const warnings = preview ? warningText(preview) : []
  return <Card className={styles.backupCard}>
    <h2>バックアップ</h2>
    {events.length ? <fieldset className={styles.selection} disabled={busy}>
      <legend>書き出すイベントを選択（0〜100件）</legend>
      <p>選択{selected.size}件／保存済み{events.length}件／今回含まれない{Math.max(0, events.length - selected.size)}件</p>
      {events.length > 100 ? <p>保存済みイベントが100件を超えているため、すべて選択は使えません。個別に100件まで選択してください。</p> : null}
      <Button variant="secondary" disabled={busy || events.length > 100} onClick={() => {
        if (selected.size === events.length) { setSelected(new Set()); setSelectedRevisions(new Map()) }
        else { setSelected(new Set(events.map((event) => event.eventId))); setSelectedRevisions(new Map(events.map((event): [EventId, number] => [event.eventId, event.revision]))) }
        setSelectionNotice(null)
      }}>{selected.size === events.length ? 'すべて解除' : 'すべて選択（100件以下）'}</Button>
      {events.map((event) => <label key={event.eventId}><input type="checkbox" checked={selected.has(event.eventId)} onChange={() => toggle(event)} />{event.input.optionalDescription || event.eventId}</label>)}
      {selectionNotice ? <StatusMessage tone="info">{selectionNotice}</StatusMessage> : null}
    </fieldset> : <p>保存済みイベントがないため、書き出すデータはありません。</p>}
    <Button variant="secondary" onClick={() => void exportBackup()} disabled={busy || selected.size === 0 || selected.size > 100} loading={busy}>選択したイベントを書き出す</Button>
    <label className={styles.filePicker}>バックアップJSONを選択<input type="file" accept="application/json,.json" disabled={busy} onChange={(event) => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; void chooseFile(file) }} /></label>
    {message ? <StatusMessage tone={message.tone}>{message.text}</StatusMessage> : null}
    {preview ? <section className={styles.preview} aria-live="polite">
      <h3>復元プレビュー</h3>
      <p>ファイル内：{preview.events.length}件／新しく追加：{preview.events.length}件（既存IDとの重複による別コピー：{conflicts}件）</p>
      <p>既存のイベントは変更せず、復元するイベントは revision 1 で追加します。同じファイルを再度取り込むとコピーが増える場合があります。</p>
      {warnings.length ? <div className={styles.warning}><strong>日時の確認が必要です</strong><ul>{warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul><label><input type="checkbox" checked={reviewed} onChange={(event) => setReviewed(event.currentTarget.checked)} />警告内容を確認しました。表示された日時を変更せず復元することを承認します。</label></div> : <p>日時に関する警告はありません。</p>}
      <Button onClick={() => void confirm()} disabled={busy || (warnings.length > 0 && !reviewed)} loading={busy}>{preview.events.length}件を復元</Button>
      <Button variant="secondary" disabled={busy} onClick={() => { setPreview(null); setFileBytes(null); setReviewed(false) }}>キャンセル</Button>
    </section> : null}
  </Card>
}
