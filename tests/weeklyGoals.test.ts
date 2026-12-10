// Run with Node 22.18+: node --test tests/weeklyGoals.test.ts
import assert from 'node:assert/strict'
import test from 'node:test'
import { emptyWeek, shiftWeek, weekKey } from '../src/lib/model.ts'
import type { AppData, WeekRecord } from '../src/lib/model.ts'
import { carryGoals, changeGoal, copyGoals, getPreviousGoals, saveManualGoal } from '../src/lib/weeklyGoals.ts'

const last = '2025-12-29'
const current = '2026-01-05'
const first = 'parent'
const second = 'child'

function fixture(): AppData {
  const lastWeek: WeekRecord = {
    ...emptyWeek(), goals: [{ title: '영어 영상 보기', why: '듣기를 연습하고 싶어요.' },
      { title: '', why: '' }, { title: '게임은 주말에', why: '평일에 일찍 자고 싶어요.' }],
    checks: { [last]: ['yes', null, 'some'] }, answers: ['잘된 일', '', ''], praises: { [second]: '잘했어요.' },
  }
  return {
    people: [{ id: first, name: '엄마', emoji: '🐻' }, { id: second, name: '민준', emoji: '🐰' }], active: first,
    weeks: { [last]: { [first]: lastWeek, [second]: { ...emptyWeek(), goals: changeGoal(emptyWeek().goals, 1, 'title', '그림 배우기') } } },
  }
}

test('일요일과 월요일의 경계를 구분하며 가장 가까운 지난주만 살펴본다', () => {
  const data = fixture()
  assert.equal(weekKey(new Date(2026, 0, 4, 23, 59)), last)
  assert.equal(weekKey(new Date(2026, 0, 5, 0, 0)), current)
  assert.equal(getPreviousGoals(data, last, first), null)
  assert.equal(getPreviousGoals(data, current, first)?.week, last)
  assert.equal(getPreviousGoals(data, shiftWeek(current, 1), first), null)
  const previous = data.weeks[last][first]
  previous.goals = [{ title: '   ', why: '이유만 있어요.' }, ...emptyWeek().goals.slice(1)]
  assert.equal(getPreviousGoals(data, current, first), null)
})

test('그대로 쓰기는 순위별 목표와 이유만 복사하며 다른 가족의 선택과 무관하다', () => {
  const data = fixture()
  const prior = data.weeks[last][first]
  const next = carryGoals(data, current, first, prior.goals)
  const record = next.weeks[current][first]
  assert.deepEqual(record, { ...emptyWeek(), goals: prior.goals, goalsChosen: true })
  assert.notEqual(record.goals, prior.goals)
  assert.notEqual(record.goals[0], prior.goals[0])
  assert.equal(next.weeks[last], data.weeks[last])
  assert.equal(data.weeks[current], undefined)
  assert.equal(getPreviousGoals(next, current, first), null)
  assert.equal(getPreviousGoals(next, current, second)?.goals[1].title, '그림 배우기')
})

test('초안은 승인 전 기록을 바꾸지 않으며 빈 초안은 적용하지 않는다', () => {
  const data = fixture()
  const original = data.weeks[last][first].goals
  const draft = changeGoal(copyGoals(original), 0, 'title', '영어 영상 15분 보기')
  assert.equal(data.weeks[current], undefined)
  assert.equal(original[0].title, '영어 영상 보기')
  assert.equal(carryGoals(data, current, first, original, emptyWeek().goals), data)
  const next = carryGoals(data, current, first, original, draft)
  assert.deepEqual(next.weeks[current][first].goals, draft)
  draft[0].title = '다시 고쳤어요.'
  assert.equal(next.weeks[current][first].goals[0].title, '영어 영상 15분 보기')
  assert.equal(next.weeks[last][first].goals[0].title, '영어 영상 보기')
})

test('이번 주 체크, 답과 칭찬은 보존하며 이미 기록한 목표나 이유는 덮어쓰지 않는다', () => {
  const data = fixture()
  const prior = data.weeks[last][first].goals
  const existing: WeekRecord = {
    ...emptyWeek(), checks: { [current]: ['some', null, null] }, answers: ['이번 주 답', '', ''], praises: { [second]: '이번 주 칭찬' },
  }
  data.weeks[current] = { [first]: existing }
  const next = carryGoals(data, current, first, prior)
  assert.deepEqual(next.weeks[current][first], { ...existing, goals: prior, goalsChosen: true })
  for (const field of ['title', 'why'] as const) {
    data.weeks[current][first] = { ...existing, goals: changeGoal(existing.goals, 0, field, '이미 적은 내용') }
    assert.equal(carryGoals(data, current, first, prior), data)
  }
})

test('지난주 기록이 바뀌면 이전 내용으로 만든 선택을 적용하지 않는다', () => {
  const data = fixture()
  const prior = data.weeks[last][first]
  const source = copyGoals(prior.goals)
  data.weeks[last][first] = { ...prior, goals: changeGoal(prior.goals, 2, 'why', '좋은 수면을 위해서') }
  assert.equal(carryGoals(data, current, first, source), data)
})

test('수동 입력으로 정한 뒤 목표를 지우거나 다시 열어도 선택 표시를 유지한다', () => {
  const data = fixture()
  const written = saveManualGoal(emptyWeek(), 0, 'title', '새로 쓴 목표')
  const cleared = saveManualGoal(written, 0, 'title', '')
  assert.equal(written.goalsChosen, true)
  assert.deepEqual(cleared.goals, emptyWeek().goals)
  data.weeks[current] = { [first]: cleared }
  const reloaded = JSON.parse(JSON.stringify(data)) as AppData
  assert.equal(getPreviousGoals(reloaded, current, first), null)
})
