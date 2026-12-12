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
    </Card>
  )
}
