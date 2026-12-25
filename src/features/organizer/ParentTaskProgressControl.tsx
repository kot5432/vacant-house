import { useId } from 'react'
import type { ParentTaskProgress, TaskId, TaskStatus } from '../../domain/types'
import { Button, StatusMessage } from '../../ui/components'
import styles from './ParentTaskProgressControl.module.css'

const statusOptions: ReadonlyArray<{ value: TaskStatus; label: string }> = [
  { value: 'not_started', label: '未着手' },
  { value: 'in_progress', label: '進行中' },
  { value: 'completed', label: '完了' },
  { value: 'not_applicable', label: '非該当（自分の判断）' },
]

const saveMessages = {
  saving: { tone: 'info', text: '進捗を保存中です。' },
  saved: { tone: 'success', text: '変更を保存しました。' },
  conflict: { tone: 'error', text: '別の画面で企画が更新されました。最新の記録を確認してから操作してください。' },
  not_found: { tone: 'error', text: 'この企画が見つかりません。企画一覧を確認してください。' },
  error: { tone: 'error', text: '変更を保存できませんでした。進捗を確認してからもう一度操作してください。' },
} as const

type ParentTaskProgressControlProps = {
  taskId: TaskId
  // The caller keeps this at the last saved value until the Repository succeeds.
  progress?: ParentTaskProgress
} & (
  | { saveState: 'unconnected' }
  | {
      saveState: 'idle' | keyof typeof saveMessages
      onStatusChange: (taskId: TaskId, status: TaskStatus) => void
      onClearRecheck: (taskId: TaskId) => void
    }
)

export function ParentTaskProgressControl(props: ParentTaskProgressControlProps) {
  const { taskId, progress, saveState } = props
  const statusId = useId()
  const currentStatus = progress?.status ?? 'not_started'
  const needsRecheck = progress?.needsRecheck === true
  const controlsDisabled = saveState === 'unconnected' || saveState === 'saving'
    || saveState === 'conflict' || saveState === 'not_found'
  const saveMessage = saveState === 'idle' || saveState === 'unconnected'
    ? undefined
    : saveMessages[saveState]

  function changeStatus(value: string) {
    if (props.saveState === 'unconnected' || controlsDisabled || value === currentStatus) return

    const option = statusOptions.find(option => option.value === value)
    if (option) props.onStatusChange(taskId, option.value)
  }

  function clearRecheck() {
    if (props.saveState === 'unconnected' || controlsDisabled || !needsRecheck) return

    props.onClearRecheck(taskId)
  }

  return (
    <div className={styles.control}>
      <div className={styles.statusField}>
        <label htmlFor={statusId}>{taskId} の進捗</label>
        <select
          className={styles.select}
          id={statusId}
          value={currentStatus}
          disabled={controlsDisabled}
          onChange={event => changeStatus(event.currentTarget.value)}
        >
          {statusOptions.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {needsRecheck && (
        <div className={styles.control}>
          <StatusMessage tone="warning">要再確認。条件が変わったため、もう一度確認してください。</StatusMessage>
          <Button variant="secondary" disabled={controlsDisabled} onClick={clearRecheck}>
            {taskId} の再確認を終えた
          </Button>
        </div>
      )}

      {saveState === 'unconnected' && (
        <StatusMessage tone="info">保存機能は未接続です。進捗の変更や再確認の解除はできません。</StatusMessage>
      )}
      {saveMessage && <StatusMessage tone={saveMessage.tone}>{saveMessage.text}</StatusMessage>}
    </div>
  )
}
