import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyWeek } from '../src/lib/model.ts'
import type { AppData } from '../src/lib/model.ts'
import { parseBackup, recordPeriod, serializeBackup } from '../src/lib/backup.ts'

function diary(): AppData {
  const first = { id: 'family-1', name: '엄마', emoji: '🐻' }
  const second = { id: 'family-2', name: '민준', emoji: '🐰' }
  const week = emptyWeek()
  week.goals[0] = { title: '학습 영상 보기', why: '같이 연습하려고' }
  week.goalsChosen = true
  week.checks['2026-01-07'] = ['yes', null, 'some']
  week.answers = ['함께했어요', '', '한 가지씩']
  week.praises[second.id] = '잘했어!'
  return { people: [first, second], active: first.id, weeks: { '2026-01-05': { [first.id]: week } } }
}

test('백업은 모든 가족 정보와 주간 기록을 그대로 복원한다', () => {
  const before = diary()
  const after = parseBackup(serializeBackup(before, new Date('2026-01-12T00:00:00Z')))
  assert.equal(after.version, 1)
  assert.equal(after.exportedAt, '2026-01-12T00:00:00.000Z')
  assert.deepEqual(after.data, before)
  assert.match(recordPeriod(after.data), /1주/)
})
test('주간 기록이 없거나 이전 버전에서 만든 목표 선택 표시가 없어도 복원한다', () => {
  const family = diary()
  delete family.weeks['2026-01-05']['family-1'].goalsChosen
  assert.deepEqual(parseBackup(serializeBackup(family)).data, family)
  family.weeks = {}
  assert.deepEqual(parseBackup(serializeBackup(family)).data, family)
  assert.match(recordPeriod(family), /기록이 없어요/)
})
test('다른 파일, 손상된 자료와 지원하지 않는 버전은 거부한다', () => {
  for (const text of ['{', 'null', '[]', '{}', JSON.stringify(diary())]) {
    assert.throws(() => parseBackup(text))
  }
  const raw = JSON.parse(serializeBackup(diary()))
  assert.throws(() => parseBackup(JSON.stringify({ ...raw, version: 2 })), /버전/)
  assert.throws(() => parseBackup(JSON.stringify({ ...raw, exportedAt: '다음 달' })))
})
test('날짜, 선택값, 순위, 가족 참조를 확인한다', () => {
  const raw = JSON.parse(serializeBackup(diary()))
  const mutations = [
    (b: typeof raw) => { b.data.active = 'no-member' },
    (b: typeof raw) => { b.data.people[1].id = b.data.people[0].id },
    (b: typeof raw) => { b.data.weeks['2026-02-30'] = {} },
    (b: typeof raw) => { b.data.weeks['2026-01-06'] = {} },
    (b: typeof raw) => { b.data.weeks['2026-01-05']['family-1'].goals.pop() },
    (b: typeof raw) => { b.data.weeks['2026-01-05']['family-1'].checks['2026-01-07'][0] = 'maybe' },
    (b: typeof raw) => { b.data.weeks['2026-01-05']['family-1'].checks['2026-01-12'] = [null,null,null] },
    (b: typeof raw) => { b.data.weeks['2026-01-05']['family-1'].praises.unknown = '칭찬' },
    (b: typeof raw) => { b.data.weeks['2026-01-05']['family-1'].answers[0] = {} },
  ]
  for (const mutate of mutations) {
    const b = structuredClone(raw)
    mutate(b)
    assert.throws(() => parseBackup(JSON.stringify(b)))
  }
})
