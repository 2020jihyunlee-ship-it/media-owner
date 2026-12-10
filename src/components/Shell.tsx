import { useState } from 'react'
import type { AppData, Tab } from '../lib/model'
import { Avatar } from './Avatar'
import { Dialog } from './Dialog'
import { Icon, PixelLogo } from './Icon'
import { Guide } from './Welcome'
import Settings from './Settings'
type HeaderProps = {
  data: AppData
  onPerson: (id: string) => void
  onEdit: () => void
  onRestore: (restored: AppData) => boolean
}
export function Header({data, onPerson, onEdit, onRestore}: HeaderProps) {
  const [popup, setPopup] = useState<'people' | 'help' | 'settings' | null>(null)
  const person = data.people.find(p => p.id === data.active)
  return <><header className="app-header"><div className="header-inner">
    <div className="brand"><PixelLogo/><span>미디어의 주인은 <b>나야 나!</b></span></div>
    <div className="header-actions">
      {!person && <span className="local-state"><i/> 기기 내 저장</span>}
      {person && <button className="person-select" onClick={() => setPopup('people')} aria-label={`현재 사용자 ${person.name}, 가족 전환`}>
        <Avatar emoji={person.emoji} size={24}/><span>{person.name}</span><Icon name="chevron" size={13}/></button>}
      <button className="help-button header-help" onClick={() => setPopup('help')} aria-label="이용 안내"><Icon name="help" size={16}/><span>이용 안내</span></button>
      <button className="help-button settings-trigger" onClick={() => setPopup('settings')} aria-label="설정"
        aria-haspopup="dialog"><Icon name="settings" size={17}/><span>설정</span></button>
    </div>
  </div></header>
  {popup === 'settings' && <Settings data={data} onClose={() => setPopup(null)} onHelp={() => setPopup('help')}
    onManage={() => {
      setPopup(null)
      if (person) onEdit()
      else requestAnimationFrame(() => document.querySelector<HTMLInputElement>('.name-field input')?.focus())
    }} onRestore={next => {
      const success = onRestore(next)
      if (success) setPopup(null)
      return success
    }}/>} 
  {popup === 'help' && <Dialog title="이용 안내" onClose={() => setPopup(null)}><Guide modal/></Dialog>}
  {popup === 'people' && <Dialog title="지금 쓰는 사람" onClose={() => setPopup(null)}>
    <p className="dialog-description">누구의 미디어 다이어리를 열어 볼까요?</p>
    <div className="people-list">{data.people.map(p => <button key={p.id} aria-pressed={p.id === data.active}
      onClick={() => {onPerson(p.id); setPopup(null)}}><Avatar emoji={p.emoji}/><span>{p.name}</span>
      {p.id === data.active && <small>현재 선택</small>}</button>)}</div>
    <button className="outline-button manage-button" onClick={() => {setPopup(null); onEdit()}}>
      <Icon name="users" size={16}/> 가족 구성원 관리</button>
  </Dialog>}
  </>
}
const navItems: {key:Tab;label:string;icon:string}[] = [
  {key:'goals', label:'목표', icon:'flag'}, {key:'today', label:'오늘', icon:'check'}, {key:'review', label:'돌아보기', icon:'book'},
]
export function BottomNav({tab, onTab}: {tab:Tab; onTab:(t:Tab)=>void}) {
  return <nav className="bottom-dock" aria-label="주요 화면"><div className="bottom-inner">
    {navItems.map(t => <button key={t.key} aria-current={t.key === tab ? 'page' : undefined}
      className={t.key === tab ? 'active' : ''} onClick={() => onTab(t.key)}>
      <Icon name={t.icon} size={21}/><span>{t.label}</span></button>)}
  </div></nav>
}
