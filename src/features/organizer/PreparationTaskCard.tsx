import { Card } from '../../ui/components'
import type { DerivedParentTask } from './rules/deriveParentTasks'

export type PreparationTaskCardProps = {
  task: DerivedParentTask
}

/** Read-only U03 task summary. Progress controls belong to the C-owned feature. */
export function PreparationTaskCard({ task }: PreparationTaskCardProps) {
  return (
    <Card>
      <p>{task.taskId} · {task.area} · 優先度 {task.priority}</p>
      <h3>{task.title}</h3>
      <p>{task.reasonText}</p>
      {task.applicable === 'needs_information' && (
        <p>今の回答だけでは確認の要否を判断できません。</p>
      )}
      <p>
        <strong>次の一歩：</strong>{task.nextAction}
      </p>
      {task.officialSources && task.officialSources.length > 0 && (
        <section aria-label="確認済みの公式出典">
          <h4>確認済みの公式出典</h4>
          <ul>
            {task.officialSources.map((source) => (
              <li key={source.sourceId}>
                <h5>{source.title}</h5>
                <p><strong>発行元：</strong>{source.publisher}</p>
                <p><strong>対象範囲：</strong>{source.facilityScope}</p>
                <p>{source.shortSummary}</p>
                <p><strong>次にすること：</strong>{source.actionHint}</p>
                <p>
                  原ページ確認：{formatReviewDate(source.checkedAt)}
                  {' · '}
                  独立レビュー：{formatReviewDate(source.reviewedAt)}
                </p>
                <a href={source.officialUrl} target="_blank" rel="noopener noreferrer">
                  公式ページを開く
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Card>
  )
}

function formatReviewDate(value: string): string {
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return '日付を確認できません'

  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}
