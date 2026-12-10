import { useLayoutEffect, useRef, useState } from 'react'
import { weekRange } from '../lib/model'
import type { Goal } from '../lib/model'
import { changeGoal, copyGoals, hasGoalTitle } from '../lib/weeklyGoals'
import { DiaryStamp } from './DiaryStamp'
import { Icon } from './Icon'
const examples = ['영어 영상 하루 20분 보기', '친구랑 연락은 숙제 끝나고', '게임은 주말에 1시간']
type GoalFieldsProps = {
  goals: readonly Goal[]
  needsGoal: boolean
  idPrefix?: string
  onChange: (index: number, field: keyof Goal, value: string) => void
}
export function GoalFields({ goals, needsGoal, idPrefix = '', onChange }: GoalFieldsProps) {
  const errorId = `${idPrefix}goal-error`
  const RankHeading = idPrefix ? 'h4' : 'h3'
  return <div className="priority-grid goal-stack">{goals.map((goal, i) => {
    const goalId = `${idPrefix}goal-${i}`
    const whyId = `${idPrefix}why-${i}`
    const invalid = i === 0 && needsGoal
    return <section className={`panel priority-card priority-${i}`} key={i} aria-labelledby={`${goalId}-rank`}>
      <div className="priority-label"><span className="rank-id" aria-hidden="true">0{i + 1}</span>
        <RankHeading id={`${goalId}-rank`}>{i + 1}순위</RankHeading><Icon name="flag" size={18}/></div>
      <label htmlFor={goalId}>미디어로 할 일</label>
      <input type="text" id={goalId} placeholder={examples[i]} maxLength={80} value={goal.title}
        autoComplete="off" onChange={e => onChange(i, 'title', e.target.value)} aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}/>
      {invalid && <p className="field-error" id={errorId} role="alert">목표를 한 개 이상 적어 주세요.</p>}
      <label htmlFor={whyId}>왜 중요해?</label>
      <input type="text" id={whyId} maxLength={120} placeholder="나에게 중요한 이유 한 줄" autoComplete="off"
        value={goal.why} onChange={e => onChange(i, 'why', e.target.value)}/>
    </section>
  })}</div>
}
type WeekStartProps = {
  week: string
  goals: readonly Goal[]
  onChoose: (source: readonly Goal[], draft?: readonly Goal[]) => boolean
}
export function WeekStart({ week, goals, onChoose }: WeekStartProps) {
  const [draft, setDraft] = useState<{ source: readonly Goal[]; goals: Goal[] } | null>(null)
  const [needsGoal, setNeedsGoal] = useState(false)
  const [conflict, setConflict] = useState(false)
  const editButton = useRef<HTMLButtonElement>(null)
  const focusAfterChange = useRef(false)
  const isEditing = draft !== null
  useLayoutEffect(() => {
    if (!focusAfterChange.current) return
    focusAfterChange.current = false
    if (isEditing) document.getElementById('draft-goal-0')?.focus()
    else editButton.current?.focus()
  }, [isEditing])
  const edit = () => {
    focusAfterChange.current = true
    setConflict(false)
    setDraft({ source: goals, goals: copyGoals(goals) })
  }
  const cancel = () => {
    focusAfterChange.current = true
    setConflict(false)
    setNeedsGoal(false)
    setDraft(null)
  }
  return <section className="panel week-start" aria-labelledby="week-start-heading">
    <header className="week-start__header">
      <span className="week-start__stamp"><DiaryStamp kind={0}/></span>
      <div className="week-start__copy">
        <h3 id="week-start-heading">{draft ? '지난주 목표 고쳐 쓰기' : '지난주 목표'}</h3>
        <p>{draft ? '이번 주에 맞게 고쳐 보세요. 저장하기 전에는 기록이 바뀌지 않아요.'
          : '새로운 한 주예요! 지난주 목표를 그대로 쓰거나 이번 주에 맞게 고쳐 보세요.'}</p>
      </div>
      <span className="week-start__date"><Icon name="calendar" size={16}/> {weekRange(week)}</span>
    </header>
    {draft ? <form aria-labelledby="week-start-heading" onSubmit={event => {
      event.preventDefault()
      if (!hasGoalTitle(draft.goals)) {
        setNeedsGoal(true)
        document.getElementById('draft-goal-0')?.focus()
        return
      }
      if (!onChoose(draft.source, draft.goals)) setConflict(true)
    }}>
      <GoalFields goals={draft.goals} needsGoal={needsGoal} idPrefix="draft-" onChange={(index, field, value) => {
        if (field === 'title' && value.trim()) setNeedsGoal(false)
        setDraft(current => current && { ...current, goals: changeGoal(current.goals, index, field, value) })
      }}/>
      {conflict && <p className="field-error" role="alert">기록이 바뀌었어요. 취소한 뒤 지난주 목표를 다시 확인해 주세요.</p>}
      <div className="week-start__actions">
        <button className="outline-button" type="button" onClick={cancel}>취소</button>
        <button className="primary-button" type="submit"><Icon name="check" size={18}/> 저장하기</button>
      </div>
    </form> : <>
      <ol className="week-start__ranks" role="list">
        {goals.map((goal, i) => (goal.title.trim() || goal.why.trim()) && <li className={`week-start__rank priority-${i}`} key={i}>
          <span className="week-start__rank-badge">{i + 1}순위</span>
          <div className="week-start__detail">
            <strong>{goal.title.trim() ? goal.title : '목표를 적지 않았어요.'}</strong>
            <p>{goal.why.trim() ? <>이유: {goal.why}</> : '이유를 적지 않았어요.'}</p>
          </div>
        </li>)}
      </ol>
      {conflict && <p className="field-error" role="alert">기록이 바뀌었어요. 목표를 다시 확인하고 선택해 주세요.</p>}
      <div className="week-start__actions">
        <button className="outline-button" type="button" ref={editButton} onClick={edit}><Icon name="edit" size={18}/> 고쳐 쓰기</button>
        <button className="primary-button" type="button" onClick={() => { if (!onChoose(goals)) setConflict(true) }}><Icon name="arrow" size={18}/> 그대로 쓰기</button>
      </div>
    </>}
  </section>
}
