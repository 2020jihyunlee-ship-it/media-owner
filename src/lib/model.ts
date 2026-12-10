export type Person = { id: string; name: string; emoji: string }
export type Goal = { title: string; why: string }
export type Check = 'yes' | 'some' | 'no'
export type WeekRecord = {
  goals: Goal[]
  goalsChosen?: boolean
  checks: Record<string, (Check | null)[]>
  answers: string[]
  praises: Record<string, string>
}
export type AppData = {
  people: Person[]
  active: string
  weeks: Record<string, Record<string, WeekRecord>>
}
export type ScreenProps = {
  data: AppData
  person: Person
  update: (fn: (prev: AppData) => AppData) => void
  notify: (msg: string) => void
}
export type Tab = 'goals' | 'today' | 'review'
export const emptyWeek = (): WeekRecord => ({
  goals: Array.from({ length: 3 }, () => ({ title: '', why: '' })),
  checks: {}, answers: ['', '', ''], praises: {},
})
export function todayKey(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
export function weekKey(date = new Date()) {
  const day = new Date(date)
  day.setDate(day.getDate() - (day.getDay() + 6) % 7)
  return todayKey(day)
}
export function shiftWeek(week: string, offset: number) {
  const day = new Date(`${week}T12:00:00`)
  day.setDate(day.getDate() + offset * 7)
  return todayKey(day)
}
export function weekRange(week: string) {
  const start = new Date(`${week}T12:00:00`)
  const end = new Date(start)
  end.setDate(end.getDate() + 6)
  const label = (d: Date) => `${d.getMonth() + 1}월 ${d.getDate()}일`
  return `${label(start)} – ${label(end)}`
}
export const STORAGE_KEY = 'media-owner-family-v1'
export const initialData = (): AppData => ({ people: [], active: '', weeks: {} })
export function readData(): { data: AppData; error: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { data: initialData(), error: '' }
    const d = JSON.parse(raw) as AppData
    if (!Array.isArray(d.people) || !d.weeks || typeof d.weeks !== 'object') throw Error()
    if (!d.people.every(p => p && typeof p.id === 'string' && typeof p.name === 'string' && p.name.trim()
      && typeof p.emoji === 'string')) throw Error()
    if (d.people.length && d.people.length < 2) throw Error()
    for (const people of Object.values(d.weeks)) {
      for (const rec of Object.values(people)) {
        if (!rec || !Array.isArray(rec.goals) || rec.goals.length !== 3 || !rec.checks || !rec.praises
          || (rec.goalsChosen !== undefined && typeof rec.goalsChosen !== 'boolean')
          || !Array.isArray(rec.answers) || !rec.goals.every(g => typeof g?.title === 'string'
          && typeof g?.why === 'string')) throw Error()
      }
    }
    if (!d.people.some(p => p.id === d.active)) d.active = d.people[0]?.id || ''
    return { data: d, error: '' }
  } catch {
    return { data: initialData(), error: '저장된 기록을 열 수 없어요. 브라우저의 저장 공간 설정을 확인해 주세요.' }
  }
}
