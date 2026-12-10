import { useLayoutEffect, useRef, useState } from 'react'
import { emptyWeek, todayKey, weekKey, weekRange } from '../lib/model'
import type { Check, Goal, ScreenProps, WeekRecord } from '../lib/model'
import { carryGoals, getPreviousGoals, hasGoalTitle, saveManualGoal } from '../lib/weeklyGoals'
import { Icon } from './Icon'
import { GoalFields, WeekStart } from './WeekStart'
import './goals-today.css'
const choices: { value: Check; symbol: string; text: string; cheer: string }[] = [
  { value: 'yes', symbol: '○', text: '지켰어요', cheer: '내가 정한 약속을 지켰네요. 멋져요!' },
  { value: 'some', symbol: '△', text: '조금', cheer: '조금이라도 해 본 마음이 소중해요.' },
  { value: 'no', symbol: '✕', text: '못 했어요', cheer: '괜찮아요, 알아챈 것도 한 걸음.' },
]
type Props = ScreenProps & {
  tab: 'goals' | 'today'
  onTab: (tab: 'goals' | 'today') => void
}
export default function GoalsToday({ data, person, update, notify, tab, onTab }: Props) {
  const week = weekKey()
  const today = todayKey()
  const record = data.weeks[week]?.[person.id] ?? emptyWeek()
  const goals = record.goals
  const hasGoal = hasGoalTitle(goals)
  const previousGoals = tab === 'goals' ? getPreviousGoals(data, week, person.id) : null
  const [needsGoal, setNeedsGoal] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const focusAfterChoice = useRef(false)
  useLayoutEffect(() => {
    if (!focusAfterChoice.current || previousGoals) return
    focusAfterChoice.current = false
    heading.current?.focus()
  }, [previousGoals])
  const writeRecord = (fn: (record: WeekRecord) => WeekRecord) => update(previous => {
    const group = previous.weeks[week] ?? {}
    const current = group[person.id] ?? emptyWeek()
    return { ...previous, weeks: { ...previous.weeks, [week]: { ...group, [person.id]: fn(current) } } }
  })
  const saveGoal = (index: number, key: keyof Goal, value: string) => {
    setNeedsGoal(false)
    writeRecord(current => saveManualGoal(current, index, key, value))
  }
  const chooseGoals = (source: readonly Goal[], draft?: readonly Goal[]) => {
    let applied = false
    update(current => {
      if (weekKey() !== week || current.active !== person.id) return current
      const next = carryGoals(current, week, person.id, source, draft)
      applied = next !== current
      if (applied) focusAfterChoice.current = true
      return next
    })
    if (applied) {
      setNeedsGoal(false)
      notify(draft ? '고친 내용을 이번 주 목표로 정했어요.' : '지난주 목표를 이번 주로 가져왔어요.')
    }
    return applied
  }
  const select = (index: number, choice: typeof choices[number]) => {
    writeRecord(current => {
      const results = [...(current.checks[today] ?? [null, null, null])]
      results[index] = choice.value
      return { ...current, checks: { ...current.checks, [today]: results } }
    })
    notify(choice.cheer)
  }
  const goToday = () => {
    if (hasGoal) { onTab('today'); return }
    setNeedsGoal(true)
    document.getElementById('goal-0')?.focus()
  }
  const done = goals.filter((g, i) => g.title.trim() && record.checks[today]?.[i]).length
  const count = goals.filter(g => g.title.trim()).length
  return <section className="daily-workspace" aria-labelledby="workspace-heading">
    <header className="work-heading">
      <div><div className="section-kicker"><span className="little-square"/>{person.name}의 다이어리</div>
        <h2 id="workspace-heading" ref={heading} tabIndex={-1}><span className="prompt" aria-hidden="true">&gt;</span>
          {tab === 'goals' ? '이번 주 목표' : '오늘 체크'}</h2></div>
      <div className="date-badge"><Icon name="calendar" size={16}/>
        {tab === 'goals' ? weekRange(week) : new Intl.DateTimeFormat('ko-KR',
          {year: 'numeric', month: 'long', day: 'numeric', weekday: 'short'}).format(new Date())}</div>
    </header>
    {!previousGoals && <p className="work-instruction">{tab === 'goals'
      ? '미디어로 하고 싶은 일과 그 이유를 적어 봐요. 한 가지만 정해도 좋아요.'
      : '오늘 나는 어땠나요? 가장 가까운 답을 하나씩 골라 봐요.'}</p>}
    {previousGoals ? <WeekStart key={`${week}-${person.id}`} {...previousGoals} onChoose={chooseGoals}/>
      : tab === 'goals' ? <>
      <GoalFields goals={goals} needsGoal={needsGoal} onChange={saveGoal}/>
      <div className="work-footer"><span><Icon name="lock" size={15}/> 입력한 내용은 기기에 자동 저장돼요.</span>
        <button className="primary-button" onClick={goToday}>오늘 체크하러 가기 <Icon name="arrow" size={16}/></button></div>
    </> : !hasGoal ? <div className="panel today-empty"><span className="empty-flag"><Icon name="flag" size={30}/></span>
      <h3>이번 주 하고 싶은 일은 무엇인가요?</h3><p>먼저 목표를 하나 적으면 오늘의 실천을 체크할 수 있어요.</p>
      <button className="primary-button" onClick={() => onTab('goals')}>이번 주 목표 정하기 <Icon name="arrow" size={16}/></button>
    </div> : <>
      <div className="priority-grid check-stack">{goals.map((goal, i) => goal.title.trim() &&
        <section className={`panel priority-card priority-${i}`} key={i}>
          <div className="priority-label"><span className="rank-id">0{i + 1}</span><h3>{i + 1}순위</h3>
            <Icon name="flag" size={18}/></div>
          <h4 className="today-goal">{goal.title}</h4>
          <p className="today-why">{goal.why.trim() || '내가 정한 이번 주 목표예요.'}</p>
          <div className="check-options" role="group" aria-label={`${i + 1}순위 오늘의 실천`}>
            {choices.map(choice => <button key={choice.value} className={`check-choice check-${choice.value}`}
              aria-pressed={record.checks[today]?.[i] === choice.value} onClick={() => select(i, choice)}>
              <b aria-hidden="true">{choice.symbol}</b><span>{choice.text}</span></button>)}
          </div>
        </section>)}</div>
      <div className="work-footer"><span><Icon name="check" size={17}/>{done === count
        ? '오늘의 체크를 마쳤어요. 솔직한 마음을 응원해요!' : `오늘 ${count}개 중 ${done}개 체크했어요.`}</span>
        <span>다시 누르면 답을 바꿀 수 있어요.</span></div>
    </>}
  </section>
}
