import { useCallback, useEffect, useRef, useState } from 'react'
import type { EventRecord } from '../../domain/types'
import { Button, Card, StatusMessage } from '../../ui/components'
import type { OrganizerRepositoryCore } from '../../storage/organizerRepository'
import { organizerRepository } from '../../storage/organizerRepository.ts'
import { LatestRequestGuard } from './latestRequestGuard.ts'
import { deleteFailureMessage } from './u01Messages.ts'
import { U01BackupControls } from './U01BackupControls.tsx'
import styles from './U01EventList.module.css'

export type U01EventListProps = {
  repository?: OrganizerRepositoryCore
  onOpenEvent?: (event: EventRecord) => void
}

function eventDateLabel(event: EventRecord): string {
  switch (event.input.date.kind) {
    case 'date': return event.input.date.value
    case 'month': return `${event.input.date.value}（予定月）`
    case 'undecided': return '開催時期未定'
  }
}

function eventTypeLabel(event: EventRecord): string {
  const labels = { workshop: '体験・ワークショップ', lecture: '講座・学習会', exchange: '交流会', other: 'その他' }
  return labels[event.input.eventType]
}

export function U01EventList({ repository = organizerRepository, onOpenEvent }: U01EventListProps) {
  const [events, setEvents] = useState<EventRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [backupBusy, setBackupBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const listRequests = useRef(new LatestRequestGuard())
  const backupBusyRef = useRef(false)

  const onBackupBusyChange = useCallback((busy: boolean) => {
    backupBusyRef.current = busy
    setBackupBusy(busy)
  }, [])

  const reload = useCallback(async (afterImport = false): Promise<string | null> => {
    if (backupBusyRef.current && !afterImport) return 'バックアップ処理中は一覧を更新できません。'
    const requestId = listRequests.current.begin()
    setLoading(true)
    setError(null)
    try {
      const result = await repository.listEvents()
      if (!listRequests.current.isCurrent(requestId)) return '一覧の再取得が別の更新に置き換わりました。'
      if (result.kind === 'ok') {
        setEvents(result.value)
        return null
      }
      const message = result.kind === 'unavailable' ? result.detail : '保存済みイベント一覧を読み込めませんでした。'
      setError(message)
      return message
    } catch {
      if (!listRequests.current.isCurrent(requestId)) return '一覧の再取得が別の更新に置き換わりました。'
      const message = '保存済みイベント一覧を読み込めませんでした。再試行してください。'
      setError(message)
      return message
    } finally {
      if (listRequests.current.isCurrent(requestId)) setLoading(false)
    }
  }, [repository])

  useEffect(() => {
    void reload()
    return () => listRequests.current.invalidate()
  }, [reload])

  const deleteEvent = async (event: EventRecord) => {
    if (backupBusyRef.current) return
    const label = `${eventTypeLabel(event)}・${eventDateLabel(event)}`
    if (!window.confirm(`「${label}」を削除しますか？この操作は取り消せません。`)) return
    setDeletingId(event.eventId)
    setError(null)
    setNotice(null)
    let result
    try {
      result = await repository.deleteEvent(event.eventId, event.revision)
    } catch {
      setDeletingId(null)
      setError(deleteFailureMessage('other', null))
      return
    }
    if (result.kind === 'ok') {
      listRequests.current.invalidate()
      setEvents((current) => current.filter((item) => item.eventId !== event.eventId))
      setNotice('イベントを削除しました。')
      setDeletingId(null)
      return
    }
    const refreshError = result.kind === 'conflict' || result.kind === 'not_found' ? await reload() : null
    const kind = result.kind === 'conflict' || result.kind === 'not_found' || result.kind === 'unavailable' ? result.kind : 'other'
    setError(result.kind === 'unavailable'
      ? `${result.detail} ${deleteFailureMessage('unavailable', refreshError)}`
      : deleteFailureMessage(kind, refreshError))
    setDeletingId(null)
  }

  return (
    <main className={styles.u01Page}>
      <header className={styles.u01Header}>
        <div>
          <p className={styles.u01Eyebrow}>企画する</p>
          <h1>保存したイベント</h1>
          <p>このブラウザー内に保存した企画を確認できます。</p>
        </div>
        <Button variant="secondary" onClick={() => void reload()} loading={loading} disabled={deletingId !== null || backupBusy}>一覧を更新</Button>
      </header>

      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      {notice ? <StatusMessage tone="success">{notice}</StatusMessage> : null}
      {loading ? <StatusMessage tone="info">保存済みイベントを読み込んでいます。</StatusMessage> : null}

      {!loading && events.length === 0 && !error ? (
        <Card className={styles.u01Empty}>
          <h2>保存済みイベントはありません</h2>
          <p>新しい企画を作成すると、ここに表示されます。</p>
        </Card>
      ) : null}

      <ul className={styles.u01List} aria-label="保存済みイベント">
        {events.map((event) => {
          const label = eventTypeLabel(event)
          return (
            <li key={event.eventId}>
              <Card className={styles.u01EventCard}>
                <div className={styles.u01EventCopy}>
                  <h2>{label}</h2>
                  <p>{eventDateLabel(event)}</p>
                  {event.input.optionalDescription ? <p>{event.input.optionalDescription}</p> : null}
                  <p className={styles.u01Updated}>最終保存：{new Date(event.updatedAt).toLocaleString('ja-JP')}</p>
                </div>
                <div className={styles.u01Actions}>
                  {onOpenEvent ? <Button variant="secondary" disabled={loading || deletingId !== null || backupBusy} onClick={() => onOpenEvent(event)}>企画を開く</Button> : null}
                  <Button variant="danger" loading={deletingId === event.eventId} disabled={loading || deletingId !== null || backupBusy} onClick={() => void deleteEvent(event)}>
                    削除
                  </Button>
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
      <U01BackupControls events={events} repository={repository} disabled={loading || deletingId !== null} onBusyChange={onBackupBusyChange} onImported={() => { void reload(true) }} />
    </main>
  )
}
