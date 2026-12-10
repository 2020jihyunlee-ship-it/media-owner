import { useId, useState } from 'react'
import type { Ref } from 'react'
import { emptyWeek } from '../lib/model'
import type { ScreenProps } from '../lib/model'
import { Icon } from './Icon'
import { Avatar } from './Avatar'
type TogetherProps = Pick<ScreenProps, 'data' | 'person' | 'update'> & {
  week: string
  isCurrent: boolean
  questions: readonly string[]
  onBack: () => void
  headingRef: Ref<HTMLHeadingElement>
}
export default function Together({ data, person, update, week, isCurrent, questions, onBack, headingRef }: TogetherProps) {
  const [firstId, setFirstId] = useState(person.id)
  const [secondId, setSecondId] = useState(() => data.people.find(other => other.id !== person.id)?.id ?? '')
  const first = data.people.find(other => other.id === firstId) ?? person
  const second = data.people.find(other => other.id === secondId && other.id !== first.id)
    ?? data.people.find(other => other.id !== first.id)
  const id = useId()
  const records = data.weeks[week] ?? {}
  const pair = second ? [first, second] : [first]
  const activeRecipient = second && (first.id === person.id ? second : second.id === person.id ? first : undefined)
  function savePraise(recipientId: string, value: string) {
    if (!isCurrent || activeRecipient?.id !== recipientId) return
    update(prev => {
      const peopleInWeek = prev.weeks[week] ?? {}
      const previous = peopleInWeek[person.id] ?? emptyWeek()
      const praises = { ...previous.praises, [recipientId]: value }
      return {
        ...prev,
        weeks: { ...prev.weeks, [week]: { ...peopleInWeek, [person.id]: { ...previous, praises } } },
      }
    })
  }
  return (
    <div className="week-review__together">
      <div className="week-review__together-toolbar">
        <button type="button" className="outline-button week-review__action" onClick={onBack}>
          <span aria-hidden="true">←</span> 내 돌아보기
        </button>
      </div>
      <section className="panel week-review__panel" aria-labelledby={`${id}-heading`}>
        <div className="week-review__section-heading">
          <span className="week-review__section-icon" aria-hidden="true"><Icon name="users" size={20} /></span>
          <div>
            <h2 id={`${id}-heading`} ref={headingRef} tabIndex={-1}>함께 보기</h2>
            <p>같은 질문에 두 사람은 어떻게 답했을까요?</p>
          </div>
        </div>
        {second ? (
          <>
            <div className="week-review__pair">
              <label className="week-review__select-label" htmlFor={`${id}-first`}>
                <span>첫 번째 사람</span>
                <select id={`${id}-first`} value={first.id} onChange={event => setFirstId(event.target.value)}>
                  {data.people.map(member => (
                    <option key={member.id} value={member.id} disabled={member.id === second.id}>{member.name}</option>
                  ))}
                </select>
              </label>
              <label className="week-review__select-label" htmlFor={`${id}-second`}>
                <span>두 번째 사람</span>
                <select id={`${id}-second`} value={second.id} onChange={event => setSecondId(event.target.value)}>
                  {data.people.map(member => (
                    <option key={member.id} value={member.id} disabled={member.id === first.id}>{member.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <ol className="week-review__questions week-review__compare">
              {questions.map((question, index) => (
                <li key={question}>
                  <h3 className="week-review__prompt"><span className="week-review__question-index" aria-hidden="true">0{index + 1}</span>{question}</h3>
                  <div className="week-review__pair">
                    {pair.map(member => {
                      const answer = records[member.id]?.answers[index] ?? ''
                      return (
                        <div className="week-review__answer-cell" key={member.id}>
                          <p className="week-review__person-label"><Avatar emoji={member.emoji} size={19}/> {member.name}</p>
                          <p className={`week-review__answer${answer.trim() ? '' : ' week-review__muted'}`}>{answer.trim() ? answer : '아직 답이 없어요.'}</p>
                        </div>
                      )
                    })}
                  </div>
                </li>
              ))}
            </ol>
          </>
        ) : <p className="week-review__muted">함께 보려면 가족이 두 명 이상 필요해요.</p>}
      </section>
      {second && (
        <section className="panel week-review__panel week-review__praise-panel" aria-labelledby={`${id}-praise-title`}>
          <div className="week-review__section-heading">
            <span className="week-review__section-icon" aria-hidden="true"><Icon name="heart" size={20} /></span>
            <div>
              <h2 id={`${id}-praise-title`}>칭찬 한마디</h2>
              <p>{isCurrent ? '상대가 잘했다고 느낀 점을 전해 보세요.' : '이 주에 서로에게 전했던 말을 다시 읽어 봐요.'}</p>
            </div>
          </div>
          {isCurrent && !activeRecipient && <p className="week-review__praise-note">칭찬을 남기려면 위쪽에서 지금 쓰는 사람을 이 두 사람 중 한 명으로 바꿔 주세요.</p>}
          <ul className="week-review__questions">
            {pair.map((writer, index) => {
              const recipient = index === 0 ? second : first
              const praiseId = `${id}-praise-${index}`
              const canWrite = isCurrent && writer.id === person.id
              const praise = records[writer.id]?.praises[recipient.id] ?? ''
              const label = <>{writer.name} → {recipient.name}에게</>
              return (
                <li key={`${writer.id}-${recipient.id}`}>
                  {canWrite ? (
                    <>
                      <label className="week-review__prompt" htmlFor={praiseId}>{label}</label>
                      <textarea id={praiseId} className="week-review__field" rows={2} value={praise}
                        placeholder="예: 스스로 계획을 바꿔 본 게 멋졌어!"
                        onChange={event => savePraise(recipient.id, event.target.value)} />
                      <p className="week-review__autosave">이 휴대폰에 자동으로 저장돼요.</p>
                    </>
                  ) : (
                    <>
                      <h3 className="week-review__prompt">{label}</h3>
                      <p className={`week-review__saved${praise.trim() ? '' : ' week-review__muted'}`}>{praise.trim() ? praise : '남긴 칭찬이 없어요.'}</p>
                    </>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
