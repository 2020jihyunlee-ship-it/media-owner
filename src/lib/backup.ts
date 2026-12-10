import { todayKey, weekKey } from './model.ts'
import type { AppData } from './model.ts'

const FORMAT = '미디어의 주인은 나야 나!'
export const MAX_FILE_SIZE = 32 * 1024 * 1024
export type Backup = { format: string; version: 1; exportedAt: string; data: AppData }
const invalid = '가족 기록의 형식이 맞지 않아요. 이 앱에서 내려받은 백업 파일을 선택해 주세요.'

type Dict = Record<string, unknown>
function object(v: unknown): v is Dict {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}
function shape(v: unknown, required: string[], optional: string[] = []): v is Dict {
  if (!object(v)) return false
  const keys = Object.keys(v)
  return required.every(key => keys.includes(key)) && keys.every(k => required.includes(k) || optional.includes(k))
}
function validId(v: unknown): v is string {
  return typeof v === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(v) && !(v in Object.prototype) && v !== 'prototype'
}
function day(v: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null
  const date = new Date(`${v}T12:00:00`)
  return Number.isFinite(date.getTime()) && todayKey(date) === v ? date : null
}
function three(v: unknown, valid: (value: unknown) => boolean) {
  return Array.isArray(v) && v.length === 3 && v.every(valid)
}
function validRecord(v: unknown, week: string, ids: Set<string>) {
  if (!shape(v, ['goals', 'checks', 'answers', 'praises'], ['goalsChosen'])) return false
  if ('goalsChosen' in v && typeof v.goalsChosen !== 'boolean') return false
  if (!three(v.goals, g => shape(g, ['title', 'why']) && typeof g.title === 'string' && g.title.length <= 80
    && typeof g.why === 'string' && g.why.length <= 120)) return false
  if (!three(v.answers, a => typeof a === 'string') || !object(v.checks) || !object(v.praises)) return false
  if (!Object.entries(v.praises).every(([id, text]) => ids.has(id) && typeof text === 'string')) return false
  return Object.entries(v.checks).every(([key, values]) => {
    const date = day(key)
    return date && weekKey(date) === week && three(values, v => v === null || v === 'yes' || v === 'some' || v === 'no')
  })
}
function validData(v: unknown): v is AppData {
  if (!shape(v, ['people', 'active', 'weeks']) || !Array.isArray(v.people) || v.people.length < 2) return false
  const ids = new Set<string>()
  const names = new Set<string>()
  for (const p of v.people) {
    if (!shape(p, ['id', 'name', 'emoji']) || !validId(p.id) || ids.has(p.id)) return false
    if (typeof p.name !== 'string' || !p.name.trim() || p.name.length > 16 || names.has(p.name.trim())) return false
    if (typeof p.emoji !== 'string' || !p.emoji.trim() || p.emoji.length > 16 || p.emoji in Object.prototype) return false
    ids.add(p.id)
    names.add(p.name.trim())
  }
  if (typeof v.active !== 'string' || !ids.has(v.active) || !object(v.weeks)) return false
  return Object.entries(v.weeks).every(([week, people]) => day(week)?.getDay() === 1 && object(people)
    && Object.entries(people).every(([id, record]) => ids.has(id) && validRecord(record, week, ids)))
}
export function serializeBackup(data: AppData, date = new Date()): string {
  if (!validData(data)) throw new Error('가족 기록의 형식을 확인할 수 없어 백업하지 못했어요.')
  const backup: Backup = { format: FORMAT, version: 1, exportedAt: date.toISOString(), data }
  return JSON.stringify(backup)
}
export function parseBackup(text: string): Backup {
  let raw: unknown
  try { raw = JSON.parse(text.replace(/^\uFEFF/, '')) }
  catch { throw new Error('파일을 읽을 수 없어요. 이 앱에서 내려받은 백업 파일인지 확인해 주세요.') }
  if (!object(raw) || raw.format !== FORMAT) throw new Error(invalid)
  if (raw.version !== 1) throw new Error('지원하지 않는 백업 버전이에요. 기록은 바뀌지 않았어요.')
  if (!shape(raw, ['format', 'version', 'exportedAt', 'data']) || typeof raw.exportedAt !== 'string') throw new Error(invalid)
  const stamp = new Date(raw.exportedAt)
  if (!Number.isFinite(stamp.getTime()) || stamp.toISOString() !== raw.exportedAt || !validData(raw.data)) throw new Error(invalid)
  return { format: FORMAT, version: 1, exportedAt: raw.exportedAt, data: raw.data }
}
export function recordPeriod(data: AppData) {
  const weeks = Object.keys(data.weeks).sort()
  if (!weeks.length) return '아직 주간 기록이 없어요'
  const start = day(weeks[0])!
  const end = day(weeks[weeks.length - 1])!
  end.setDate(end.getDate() + 6)
  const format = (d: Date) => d.toLocaleDateString('ko-KR')
  return `${format(start)} – ${format(end)} (${weeks.length}주)`
}
