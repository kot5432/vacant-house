export type U01DeleteFailure = 'conflict' | 'not_found' | 'unavailable' | 'other'

export function deleteFailureMessage(kind: U01DeleteFailure, refreshError: string | null): string {
  const cause = kind === 'conflict'
    ? '別の画面でイベントが更新されています。'
    : kind === 'not_found'
      ? 'このイベントはすでに削除されています。'
      : kind === 'unavailable'
        ? 'イベントを削除できませんでした。'
        : '削除できませんでした。保存内容は変更されていません。'

  if (refreshError) return `${cause} 最新の一覧を再取得できませんでした。${refreshError}`
  if (kind === 'conflict' || kind === 'not_found') return `${cause} 最新の一覧を再取得しました。`
  return cause
}
