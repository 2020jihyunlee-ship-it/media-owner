import { useCallback, useEffect, useRef, useState } from 'react'
import { prepareHomeScreen } from './lib/pwa'
import type { AppData, Person, Tab } from './lib/model'
import { readData, STORAGE_KEY, todayKey } from './lib/model'
import { Header, BottomNav } from './components/Shell'
import { Hero, Guide } from './components/Welcome'
import { FamilyForm } from './components/FamilyForm'
import { Dialog } from './components/Dialog'
import { Icon } from './components/Icon'
import GoalsToday from './components/GoalsToday'
import Review from './components/Review'
import './index.css'
import './components/welcome.css'
export default function App() {
  const [initial] = useState(readData)
  const [data, setData] = useState(initial.data)
  const [storageProblem, setStorageProblem] = useState(initial.error)
  const [tab, setTab] = useState<Tab>('goals')
  const [editing, setEditing] = useState(false)
  const [restoreRevision, setRestoreRevision] = useState(0)
  const [toast, setToast] = useState('')
  const [date, setDate] = useState(todayKey)
  const saved = useRef(data)
  const timer = useRef<ReturnType<typeof setTimeout>>()
  const person = data.people.find(p => p.id === data.active)
  const notify = useCallback((message: string) => {
    clearTimeout(timer.current)
    setToast(message)
    timer.current = setTimeout(() => setToast(''), 3600)
  }, [])
  useEffect(() => {
    prepareHomeScreen()
    let midnight: ReturnType<typeof setTimeout>
    const refresh = () => {
      clearTimeout(midnight)
      const now = new Date()
      setDate(todayKey(now))
      const nextDay = new Date(now)
      nextDay.setHours(24, 0, 0, 0)
      midnight = setTimeout(refresh, nextDay.getTime() - now.getTime())
    }
    const resume = () => { if (!document.hidden) refresh() }
    refresh()
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', resume)
    return () => {
      clearTimeout(timer.current)
      clearTimeout(midnight)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [])
  const update = useCallback((fn: (prev: AppData) => AppData) => {
    const next = fn(saved.current)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setStorageProblem('')
    } catch {
      setStorageProblem('기기에 저장할 수 없어요. 화면을 닫기 전에 저장 공간을 확인하고 다시 저장해 주세요.')
    }
    saved.current = next
    setData(next)
  }, [])
  useEffect(() => {
    const reload = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return
      const latest = readData()
      saved.current = latest.data
      setStorageProblem(latest.error)
      setData(latest.data)
    }
    window.addEventListener('storage', reload)
    return () => window.removeEventListener('storage', reload)
  }, [])
  const onSave = (people: Person[]) => {
    update(old => ({...old, people, active: old.active || people[0].id}))
    setEditing(false)
    if (!person) {setTab('goals'); window.scrollTo(0, 0)}
    notify(person ? '가족 정보를 저장했어요.' : '반가워요! 이번 주 목표를 정해 볼까요?')
  }
  const restore = (next: AppData): boolean => {
    // Commit in a single write before replacing any on-screen family records.
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      return false
    }
    saved.current = next
    setData(next)
    setRestoreRevision(value => value + 1)
    setStorageProblem('')
    setEditing(false)
    setTab('goals')
    setDate(todayKey())
    window.scrollTo(0, 0)
    notify('가족 기록을 불러왔어요.')
    return true
  }
  const navigate = (next: Tab) => {
    if (!person) {
      notify('가족 두 명의 이름을 등록하면 시작할 수 있어요.')
      document.querySelector<HTMLInputElement>('.name-field input')?.focus({preventScroll: true})
      document.getElementById('family-form')?.scrollIntoView({block: 'nearest'})
      return
    }
    setTab(next)
    window.scrollTo(0, 0)
  }
  return <div className="app-shell">
    <Header data={data} onPerson={active => update(old => ({...old, active}))}
      onEdit={() => setEditing(true)} onRestore={restore}/>
    <main className="main-container">
      <Hero compact={!!person && tab !== 'goals'}/>
      {storageProblem && <div className="storage-error" role="alert">{storageProblem}
        {!initial.error && <button onClick={() => update(d => d)}>저장 다시 시도</button>}</div>}
      {!person ? <div className="welcome-layout"><FamilyForm onSave={onSave}/><Guide/></div> :
        <div key={`${restoreRevision}-${person.id}-${date}`} className="workspace-section">
          {tab === 'review' ? <Review {...{data, person, update, notify}}/> :
            <GoalsToday tab={tab} {...{data, person, update, notify}} onTab={navigate}/>}
        </div>}
      <footer className="page-footnote"><span className="pixel-seed" aria-hidden="true">✦</span> 비교보다 응원, 통제보다 스스로.</footer>
    </main>
    <BottomNav tab={tab} onTab={navigate}/>
    <div className={`toast ${toast ? 'visible' : ''}`} role="status" aria-live="polite">{toast && <><Icon name="spark" size={16}/>{toast}</>}</div>
    {editing && <Dialog title="가족 구성원 관리" onClose={() => setEditing(false)}>
      <FamilyForm people={data.people} onSave={onSave} editing/></Dialog>}
  </div>
}
