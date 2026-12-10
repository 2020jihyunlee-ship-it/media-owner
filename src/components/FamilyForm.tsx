import { useRef, useState, type FormEvent } from 'react'
import type { Person } from '../lib/model'
import { Avatar, emojis } from './Avatar'
import { Dialog } from './Dialog'
import { Icon } from './Icon'

let nextId = 0
const newPerson = (i: number): Person => ({
  id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${++nextId}`,
  name: '', emoji: emojis[i % emojis.length][0],
})
export function FamilyForm({ people = [], onSave, editing = false }:
  {people?: Person[]; onSave: (people: Person[]) => void; editing?: boolean}) {
  const [members, setMembers] = useState<Person[]>(() => people.length ? people.map(p => ({...p})) : [newPerson(0), newPerson(1)])
  const [errors, setErrors] = useState<Record<string,string>>({})
  const [picker, setPicker] = useState('')
  const inputs = useRef<Record<string, HTMLInputElement | null>>({})
  const change = (id: string, key: 'emoji' | 'name', value: string) => {
    setMembers(prev => prev.map(p => p.id === id ? {...p, [key]: value} : p))
    if (key === 'name') setErrors(prev => ({...prev, [id]: ''}))
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const cleaned = members.map(p => ({...p, name: p.name.trim()}))
    const err: Record<string,string> = {}
    const names = new Set<string>()
    cleaned.forEach(p => {
      if (!p.name) err[p.id] = '이름이나 별명을 적어 주세요.'
      else if (names.has(p.name)) err[p.id] = '구분할 수 있도록 다른 별명을 적어 주세요.'
      names.add(p.name)
    })
    setErrors(err)
    const firstId = Object.keys(err)[0]
    if (firstId) { inputs.current[firstId]?.focus(); return }
    onSave(cleaned)
  }
  const add = () => {
    const person = newPerson(members.length)
    setMembers(prev => [...prev, person])
    requestAnimationFrame(() => inputs.current[person.id]?.focus())
  }
  return <section className={`family-panel ${editing ? 'editing-panel' : 'panel'}`} id="family-form">
    {!editing && <><div className="section-kicker"><span className="little-square"/> 처음 시작하기</div>
      <div className="form-title"><h2>우리 가족 등록하기</h2><span className="member-badge"><Icon name="users" size={13}/> 2명 이상</span></div>
      <p className="section-description">함께할 가족의 이모지와 이름을 정해 주세요.</p></>}
    <form onSubmit={submit} noValidate>
      <div className="form-labels"><span>이모지</span><span>이름 또는 별명</span></div>
      <div className="member-rows">{members.map((person, i) => <div className="member-row" key={person.id}>
        <button type="button" className="avatar-button" onClick={() => setPicker(person.id)}
          aria-label={`${i + 1}번째 가족 이모지 선택: ${emojis.find(e => e[0] === person.emoji)?.[1] || person.emoji}`}>
          <Avatar emoji={person.emoji}/><Icon name="chevron" size={13}/>
        </button>
        <div className="name-field"><label className="visually-hidden" htmlFor={`name-${person.id}`}>{i + 1}번째 가족 이름</label>
          <input ref={el => { inputs.current[person.id] = el }} id={`name-${person.id}`} type="text" value={person.name}
            onChange={e => change(person.id, 'name', e.target.value)} required maxLength={16} autoComplete="off"
            placeholder={i === 0 ? '예: 엄마' : i === 1 ? '예: 민준' : '이름이나 별명'}
            aria-invalid={!!errors[person.id]} aria-describedby={errors[person.id] ? `error-${person.id}` : undefined}/>
          {errors[person.id] && <span className="field-error" id={`error-${person.id}`}>{errors[person.id]}</span>}
        </div>
        {i >= 2 && !people.some(p => p.id === person.id) && <button type="button" className="remove-member"
          onClick={() => setMembers(prev => prev.filter(p => p.id !== person.id))} aria-label={`${i + 1}번째 입력칸 빼기`}>
          <Icon name="close" size={16}/></button>}
      </div>)}</div>
      <button className="add-member" type="button" onClick={add}><Icon name="plus" size={16}/> 가족 한 명 더 추가</button>
      <button className="primary-button start-button" type="submit">
        <Icon name={editing ? 'check' : 'flag'} size={17}/>{editing ? '가족 정보 저장하기' : '우리 가족 시작하기'}<Icon name="arrow" size={18}/>
      </button>
    </form>
    {picker && <Dialog title="나를 닮은 이모지" onClose={() => setPicker('')}>
      <p className="dialog-description">가족을 나타낼 이모지 하나를 골라 주세요.</p>
      <div className="emoji-grid">{emojis.map(([emoji, name]) => <button type="button" key={emoji}
        aria-pressed={members.find(p => p.id === picker)?.emoji === emoji}
        className="emoji-option" onClick={() => { change(picker, 'emoji', emoji); setPicker('') }}>
        <Avatar emoji={emoji} size={32}/><span>{name}</span></button>)}</div>
    </Dialog>}
  </section>
}
