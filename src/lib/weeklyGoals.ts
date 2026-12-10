import { emptyWeek, shiftWeek } from './model.ts'
import type { AppData, Goal, WeekRecord } from './model.ts'

export function hasGoalTitle(goals: readonly Goal[]) {
  return goals.some(goal => goal.title.trim() !== '')
}

export function copyGoals(goals: readonly Goal[]): Goal[] {
  return goals.map(({ title, why }) => ({ title, why }))
}

export function getPreviousGoals(data: AppData, week: string, personId: string) {
  const current = data.weeks[week]?.[personId]
  // Keep goals that were entered before the choice flag existed, including a reason on its own.
  if (current?.goalsChosen || current?.goals.some(goal => goal.title.trim() || goal.why.trim())) return null

  const previousWeek = shiftWeek(week, -1)
  const goals = data.weeks[previousWeek]?.[personId]?.goals
  return goals && hasGoalTitle(goals) ? { week: previousWeek, goals } : null
}

export function changeGoal(goals: readonly Goal[], index: number, field: keyof Goal, value: string): Goal[] {
  return goals.map((goal, i) => i === index ? { ...goal, [field]: value } : goal)
}

export function saveManualGoal(record: WeekRecord, index: number, field: keyof Goal, value: string): WeekRecord {
  return { ...record, goals: changeGoal(record.goals, index, field, value), goalsChosen: true }
}

export function carryGoals(data: AppData, week: string, personId: string, source: readonly Goal[], draft = source): AppData {
  // Re-check the latest record and source before applying a preview or draft.
  const previous = getPreviousGoals(data, week, personId)
  if (!previous || previous.goals.length !== source.length || draft.length !== source.length || !hasGoalTitle(draft)
    || previous.goals.some((goal, i) => goal.title !== source[i].title || goal.why !== source[i].why)) return data

  const group = data.weeks[week] ?? {}
  const record = group[personId] ?? emptyWeek()
  return { ...data, weeks: { ...data.weeks, [week]: {
    ...group, [personId]: { ...record, goals: copyGoals(draft), goalsChosen: true },
  } } }
}
