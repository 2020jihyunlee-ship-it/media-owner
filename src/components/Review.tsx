import { useEffect, useId, useRef, useState } from 'react'
import { emptyWeek, shiftWeek, weekKey, weekRange } from '../lib/model'
import type { Check, ScreenProps, WeekRecord } from '../lib/model'
import { Icon } from './Icon'
import Together from './Together'
import './review.css'
const QUESTIONS = ['이번 주 잘된 것 하나', '어려웠던 순간 하나', '다음 주에 바꿀 것 하나'] as const
const RESULTS = [
  { value: 'yes', symbol: '○', label: '지켰어요' },
  { value: 'some', symbol: '△', label: '조금' },
  { value: 'no', symbol: '✕', label: '못 했어요' },
] as const
function countChecks(record: WeekRecord, week: string, rank: number) {
  const totals: Record<Check, number> = { yes: 0, some: 0, no: 0 }
  const end = shiftWeek(week, 1)
  for (const [date, checks] of Object.entries(record.checks)) {
    if (date < week || date >= end) continue
    const result = checks[rank]
    if (result === 'yes' || result === 'some' || result === 'no') totals[result]++
  }
  return totals
}
function WeeklySummary({ record, week }: { record: WeekRecord; week: string }) {
  const headingId = useId()
  return (
    <section className="panel week-review__panel" aria-labelledby={headingId}>
      <div className="week-review__section-heading">
        <span className="week-review__section-icon" aria-hidden="true"><Icon name="check" size={20} /></span>
        <div>
          <h2 id={headingId}>순위별 체크 기록</h2>
          <p>월요일부터 일요일까지, 직접 체크한 날만 세어요.</p>
        </div>
      </div>
      <ul className="week-review__ranks">
        {[0, 1, 2].map(rank => {
          const goal = record.goals[rank]?.title.trim()
          const totals = countChecks(record, week, rank)
          const filled: Check[] = RESULTS.flatMap(({ value }) => Array<Check>(totals[value]).fill(value))
          return (
            <li className="week-review__rank" key={rank}>
              <div className="week-review__rank-heading">
                <span className="week-review__rank-badge">{rank + 1}순위</span>
                <h3 className={!goal ? 'week-review__muted' : undefined}>{goal || '적어 둔 목표가 없어요'}</h3>
              </div>
              <div className="week-review__bar" aria-hidden="true">
                {Array.from({ length: 7 }, (_, index) => (
                  <span key={index} className={filled[index] ? `is-${filled[index]}` : undefined} />
                ))}
              </div>
              <ul className="week-review__counts">
                {RESULTS.map(({ value, symbol, label }) => (
                  <li key={value}>
                    <span className={`week-review__symbol is-${value}`} aria-hidden="true">{symbol}</span>
                    <span>{label}</span>
                    <strong>{totals[value]}회</strong>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
export default function Review({ data, person, update }: ScreenProps) {
  const current = weekKey()
  const [pickedWeek, setPickedWeek] = useState<string | null>(null)
  const [isTogether, setIsTogether] = useState(false)
  const togetherHeading = useRef<HTMLHeadingElement>(null)
  const togetherButton = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const answersId = useId()
  const week = pickedWeek && pickedWeek < current ? pickedWeek : current
  const isCurrent = week === current
  const record = data.weeks[week]?.[person.id] ?? emptyWeek()
  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    if (isTogether) togetherHeading.current?.focus()
    else togetherButton.current?.focus()
  }, [isTogether])
  function navigateWeeks(offset: number) {
    const next = shiftWeek(week, offset)
    setPickedWeek(next < current ? next : null)
  }
  function showTogether(next: boolean) {
    moveFocus.current = true
    setIsTogether(next)
  }
  function saveAnswer(index: number, value: string) {
    if (!isCurrent) return
    update(prev => {
      const peopleInWeek = prev.weeks[week] ?? {}
      const previous = peopleInWeek[person.id] ?? emptyWeek()
      const answers = [...previous.answers]
      answers[index] = value
      return {
        ...prev,
        weeks: { ...prev.weeks, [week]: { ...peopleInWeek, [person.id]: { ...previous, answers } } },
      }
    })
  }
  return (
    <div className="week-review">
      <header className="work-heading review-heading">
        <div><div className="section-kicker"><span className="little-square"/>{person.name}의 다이어리</div>
          <h2><span className="prompt" aria-hidden="true">&gt;</span>주말 돌아보기</h2></div>
        {!isTogether && <button ref={togetherButton} type="button" className="outline-button"
          onClick={() => showTogether(true)}><Icon name="users" size={17}/> 함께 보기</button>}
      </header>
      <nav className="panel week-review__week-picker" aria-label="돌아볼 주 선택">
        <button type="button" className="outline-button week-review__week-button" onClick={() => navigateWeeks(-1)} aria-label="이전 주">
          <span aria-hidden="true">←</span>
        </button>
        <div className="week-review__week-label" aria-live="polite" aria-atomic="true">
          <div className="week-review__week-caption">
            <span aria-hidden="true"><Icon name="calendar" size={16} /></span>
            {isCurrent ? '이번 주' : week === shiftWeek(current, -1) ? '지난주' : '지난 기록'}
          </div>
          <strong>{weekRange(week)}</strong>
        </div>
        <button type="button" className="outline-button week-review__week-button" onClick={() => navigateWeeks(1)} disabled={isCurrent} aria-label="다음 주">
          <span aria-hidden="true">→</span>
        </button>
      </nav>
      {isTogether ? (
        <Together key={person.id} data={data} person={person} update={update} week={week} isCurrent={isCurrent}
          questions={QUESTIONS} onBack={() => showTogether(false)} headingRef={togetherHeading} />
      ) : (
        <>
          <WeeklySummary record={record} week={week} />
          <section className="panel week-review__panel" aria-labelledby={answersId}>
            <div className="week-review__section-heading">
              <span className="week-review__section-icon" aria-hidden="true"><Icon name="book" size={20} /></span>
              <div>
                <h2 id={answersId}>나에게 묻는 세 가지</h2>
                <p>{isCurrent ? '짧게 적어도 좋아요. 답은 자동으로 저장돼요.' : '이 주에 남긴 답을 다시 읽어 봐요.'}</p>
              </div>
            </div>
            <ol className="week-review__questions">
              {QUESTIONS.map((question, index) => {
                const id = `${answersId}-${index}`
                const answer = record.answers[index] ?? ''
                const title = <><span className="week-review__question-index" aria-hidden="true">0{index + 1}</span>{question}</>
                return (
                  <li key={question}>
                    {isCurrent ? (
                      <>
                        <label className="week-review__prompt" htmlFor={id}>{title}</label>
                        <textarea className="week-review__field" id={id} rows={2} value={answer}
                          placeholder="한 문장으로 적어 봐요" onChange={event => saveAnswer(index, event.target.value)} />
                      </>
                    ) : (
                      <>
                        <h3 className="week-review__prompt">{title}</h3>
                        <p className={`week-review__saved${answer.trim() ? '' : ' week-review__muted'}`}>{answer.trim() ? answer : '기록한 답이 없어요.'}</p>
                      </>
                    )}
                  </li>
                )
              })}
            </ol>
          </section>
        </>
      )}
    </div>
  )
}
