import type { EventInput, TaskId } from '../../../domain/types'
import type { DisplayOfficialSource, OfficialSourceEvaluation } from './officialSourceTypes'
import { resolveOfficialSources } from './resolveOfficialSources.ts'

export type TaskPriority = 'P1' | 'P2' | 'P3'
export type TaskApplicability = 'yes' | 'needs_information'

/**
 * Display reasons derived from input, separate from stored recheckReasonCodes.
 * VENUE_NO_PHYSICAL means no physical venue is planned. It does not imply
 * an online event or any other particular format.
 * FACILITY_CONDITIONS_CHECK means checking general usage conditions. It does
 * not imply an application is required or permission has been granted.
 */
export type PriorityReasonCode =
  | 'CONTENT_GENERAL' | 'CONTENT_OTHER'
  | 'AUDIENCE_GENERAL' | 'AUDIENCE_UNDECIDED'
  | 'SCHEDULE_GENERAL' | 'SCHEDULE_MONTH_ONLY' | 'SCHEDULE_UNDECIDED'
  | 'RESPONSIBLE_GENERAL' | 'ORGANIZER_UNDECIDED' | 'RESPONSIBLE_UNDECIDED'
  | 'SAFETY_GENERAL' | 'AUDIENCE_INCLUDES_MINORS'
  | 'RUN_OF_SHOW_GENERAL'
  | 'VENUE_GENERAL' | 'VENUE_UNDECIDED' | 'VENUE_CANDIDATE' | 'VENUE_NO_PHYSICAL'
  | 'FACILITY_CONDITIONS_CHECK'
  | 'EQUIPMENT_GENERAL' | 'EQUIPMENT_SPECIFIED'
  | 'ANNOUNCEMENT_GENERAL' | 'CONTACT_GENERAL' | 'FINAL_REVIEW_GENERAL'

/** A read-only view derived from the current EventInput. It is never persisted. */
export type DerivedParentTask = {
  taskId: TaskId
  area: '企画' | '運営' | '会場' | '募集'
  title: string
  applicable: TaskApplicability
  priority: TaskPriority
  /**
   * Nonempty, unique codes in deterministic order. The reason for priority
   * comes first, followed by context. For P04, organizer precedes responsible;
   * for P08 and P09, the facility/equipment reason precedes venue context.
   * Derived for display only and never persisted.
   */
  priorityReasonCodes: PriorityReasonCode[]
  reasonText: string
  nextAction: string
  /** Present on P08 only when a reviewed, applicable source can be displayed. */
  officialSources?: DisplayOfficialSource[]
}

type TaskCopy = Pick<DerivedParentTask, 'area' | 'title'>

const TASK_COPY: Record<TaskId, TaskCopy> = {
  P01: { area: '企画', title: '目的・内容の整理' },
  P02: { area: '企画', title: '参加対象・人数' },
  P03: { area: '企画', title: '時期・費用' },
  P04: { area: '運営', title: '責任者・役割分担' },
  P05: { area: '運営', title: '見守り・安全' },
  P06: { area: '運営', title: '当日の進行・緊急時' },
  P07: { area: '会場', title: '会場・開催方法の確認' },
  P08: { area: '会場', title: '利用条件・手続きの確認' },
  P09: { area: '会場', title: '設備・備品' },
  P10: { area: '募集', title: '募集・告知' },
  P11: { area: '募集', title: '参加方法・連絡' },
  P12: { area: '募集', title: '開催前の最終確認' },
}

const TASK_IDS: TaskId[] = [
  'P01', 'P02', 'P03', 'P04', 'P05', 'P06',
  'P07', 'P08', 'P09', 'P10', 'P11', 'P12',
]

const GENERAL_REASON_CODES: Record<TaskId, PriorityReasonCode> = {
  P01: 'CONTENT_GENERAL', P02: 'AUDIENCE_GENERAL', P03: 'SCHEDULE_GENERAL',
  P04: 'RESPONSIBLE_GENERAL', P05: 'SAFETY_GENERAL', P06: 'RUN_OF_SHOW_GENERAL',
  P07: 'VENUE_GENERAL', P08: 'FACILITY_CONDITIONS_CHECK', P09: 'EQUIPMENT_GENERAL',
  P10: 'ANNOUNCEMENT_GENERAL', P11: 'CONTACT_GENERAL', P12: 'FINAL_REVIEW_GENERAL',
}

const PRIORITY_RANK: Record<TaskPriority, number> = { P1: 1, P2: 2, P3: 3 }

/**
 * Derive the twelve parent tasks from the formal, normalized input only.
 * This function does not read or mutate persisted progress or repository state.
 */
export function deriveParentTasks(input: EventInput, evaluation?: OfficialSourceEvaluation): DerivedParentTask[] {
  const sources = resolveOfficialSources(input, evaluation)
  return TASK_IDS.map((taskId) => {
    const task = deriveTask(taskId, input)
    if (taskId === 'P08' && sources.length > 0) task.officialSources = sources
    return task
  }).sort((left, right) =>
    PRIORITY_RANK[left.priority] - PRIORITY_RANK[right.priority]
      || Number(left.taskId.slice(1)) - Number(right.taskId.slice(1)),
  )
}

function deriveTask(taskId: TaskId, input: EventInput): DerivedParentTask {
  const base = TASK_COPY[taskId]
  const task: DerivedParentTask = {
    taskId,
    ...base,
    applicable: 'yes',
    priority: 'P3',
    priorityReasonCodes: [GENERAL_REASON_CODES[taskId]],
    reasonText: '準備の全体像を整理するための一般的な確認です。',
    nextAction: 'この項目について確認したいことを書き出す',
  }

  switch (taskId) {
    case 'P01':
      if (input.eventType === 'other') {
        task.priority = 'P2'
        task.priorityReasonCodes = ['CONTENT_OTHER']
        task.reasonText = 'イベントの内容をもう少し整理すると、次の準備を決めやすくなります。'
        task.nextAction = '実施したい体験を一文でまとめる'
      } else {
        task.reasonText = '目的や内容を整理すると、準備することを考えやすくなります。'
        task.nextAction = '参加する人にどんな体験をしてほしいか考える'
      }
      break
    case 'P02':
      if (input.audience === 'undecided') {
        task.priority = 'P2'
        task.priorityReasonCodes = ['AUDIENCE_UNDECIDED']
        task.reasonText = '参加する人の範囲を決めると、準備の目安が立てやすくなります。'
        task.nextAction = '対象を候補から考える'
      } else {
        task.reasonText = '参加対象や人数の目安を整理する確認です。'
        task.nextAction = '参加してほしい人と人数の目安を考える'
      }
      break
    case 'P03':
      if (input.date.kind === 'month' || input.date.kind === 'undecided') {
        task.priority = 'P2'
        task.priorityReasonCodes = [input.date.kind === 'month' ? 'SCHEDULE_MONTH_ONLY' : 'SCHEDULE_UNDECIDED']
        task.reasonText = input.date.kind === 'month'
          ? '開催月は決まっています。具体的な日程の確認が次の手掛かりになります。'
          : '開催時期を考えると、次の準備を整理しやすくなります。'
        task.nextAction = input.date.kind === 'month' ? '候補日を考える' : '開催時期の候補を考える'
      } else {
        task.reasonText = '開催時期と準備費用を整理する確認です。'
        task.nextAction = '準備に必要な費用の項目を書き出す'
      }
      break
    case 'P04': {
      const responsibleNotDecided = input.responsible.kind === 'undecided'
        || (input.responsible.kind === 'answered' && input.responsible.value === 'not_decided')
      if (input.organizerForm === 'undecided' || responsibleNotDecided) {
        task.priority = 'P2'
        task.priorityReasonCodes = []
        if (input.organizerForm === 'undecided') task.priorityReasonCodes.push('ORGANIZER_UNDECIDED')
        if (responsibleNotDecided) task.priorityReasonCodes.push('RESPONSIBLE_UNDECIDED')
        task.reasonText = '運営担当を整理すると、当日の役割を考えやすくなります。'
        task.nextAction = '担当候補と連絡方法を考える'
      } else {
        task.reasonText = '当日の運営体制を確認する項目です。'
        task.nextAction = '責任者や緊急時の連絡役を確認する'
      }
      break
    }
    case 'P05':
      task.priority = input.audience === 'minors' || input.audience === 'both' ? 'P1' : 'P2'
      if (task.priority === 'P1') task.priorityReasonCodes = ['AUDIENCE_INCLUDES_MINORS']
      task.reasonText = input.audience === 'minors' || input.audience === 'both'
        ? '未成年の参加があるため、当日に誰が見守り、困ったときにどう連絡するかを先に確認します。'
        : '参加対象に合わせて、当日の安全や困ったときの連絡方法を確認します。'
      task.nextAction = '安全上気になる点と当日の連絡方法を確認する'
      break
    case 'P06':
      task.reasonText = '当日の進行と連絡方法を整理する項目です。'
      task.nextAction = '受付から終了までの大まかな流れを作る'
      break
    case 'P07':
      if (input.venueStatus === 'no_physical_venue') {
        task.applicable = 'needs_information'
        task.priorityReasonCodes = ['VENUE_NO_PHYSICAL']
        task.reasonText = '物理的な会場を設けない場合も、開催方法や場所に応じた確認が残ります。'
        task.nextAction = '開催方法や場所の利用条件を確認する先を考える'
      } else if (input.venueStatus === 'undecided' || input.venueStatus === 'candidate') {
        task.priority = 'P2'
        task.priorityReasonCodes = [input.venueStatus === 'undecided' ? 'VENUE_UNDECIDED' : 'VENUE_CANDIDATE']
        task.reasonText = '会場の状況を確認すると、必要な準備を整理できます。'
        task.nextAction = '会場候補と確認先を書き出す'
      } else {
        task.reasonText = '会場が決まっていても、利用できる場所・方法を確認する項目です。'
        task.nextAction = '会場の利用条件や当日の使い方を確認する'
      }
      break
    case 'P08':
      task.priority = 'P2'
      if (input.venueStatus === 'no_physical_venue') {
        task.applicable = 'needs_information'
        task.priorityReasonCodes.push('VENUE_NO_PHYSICAL')
        task.reasonText = '物理的な会場を設けない場合も、開催方法や場所の利用条件を確認する必要があるかは、今の回答だけでは判断できません。'
        task.nextAction = '開催方法に応じた利用条件の確認先を探す'
      } else {
        task.reasonText = '利用する会場・場所の条件を確認しましょう。'
        task.nextAction = '対象となる施設・場所の公式ページや窓口で確認する'
      }
      break
    case 'P09':
      if (input.venueStatus === 'no_physical_venue') {
        task.applicable = 'needs_information'
        task.priorityReasonCodes = ['VENUE_NO_PHYSICAL']
        if (input.equipmentNeed.kind === 'answered' && input.equipmentNeed.value === 'yes') {
          task.priority = 'P2'
          task.priorityReasonCodes.unshift('EQUIPMENT_SPECIFIED')
        }
        task.reasonText = input.equipmentNeed.kind === 'answered' && input.equipmentNeed.value === 'yes'
          ? '設備が必要と回答されています。物理的な会場を設けない場合は、開催方法に必要な環境や備品を確認します。'
          : '物理的な会場を設けない場合、会場の設備確認は対象外ですが、開催方法に必要な環境は今の回答だけでは判断できません。'
        task.nextAction = '開催方法に必要な環境や備品を確認する'
      } else if (input.equipmentNeed.kind === 'answered' && input.equipmentNeed.value === 'yes') {
        task.priority = 'P2'
        task.priorityReasonCodes = ['EQUIPMENT_SPECIFIED']
        task.reasonText = '必要と考えている備品を確認しましょう。'
        task.nextAction = '使える設備と持参するものを整理する'
      } else {
        task.reasonText = '設備や備品について、必要なものを確認する項目です。'
        task.nextAction = '会場で使える設備と必要なものを照らし合わせる'
      }
      break
    case 'P10':
      task.reasonText = '募集・告知の方法を考える項目です。'
      task.nextAction = '告知先と伝える内容を簡単に整理する'
      break
    case 'P11':
      task.reasonText = '参加方法と参加者への連絡方法を考える項目です。'
      task.nextAction = input.audience === 'minors' || input.audience === 'both'
        ? '参加者への案内と必要な連絡を整理する'
        : '参加希望者への案内と連絡方法を整理する'
      break
    case 'P12':
      task.reasonText = '開催前に当日の準備を見直す項目です。'
      task.nextAction = '当日の担当・持ち物・連絡方法を見直す'
      break
  }

  return task
}
