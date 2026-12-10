import { useEffect, useRef, useState } from 'react'
import type { AppData } from '../lib/model'
import { todayKey } from '../lib/model'
import { MAX_FILE_SIZE, parseBackup, recordPeriod, serializeBackup } from '../lib/backup'
import type { Backup } from '../lib/backup'
import { Dialog } from './Dialog'
import { Icon } from './Icon'
import './backup.css'

type Props = { data: AppData; onRestore: (data: AppData) => boolean }
export default function BackupControls({ data, onRestore }: Props) {
  const fileInput = useRef<HTMLInputElement>(null)
  const readToken = useRef(0)
  const [busy, setBusy] = useState(false)
  const [preview, setPreview] = useState<Backup | null>(null)
  const [problem, setProblem] = useState('')
  const [message, setMessage] = useState('')
  useEffect(() => () => { readToken.current += 1 }, [])

  const download = () => {
    setProblem('')
    setMessage('')
    try {
      const file = new Blob([serializeBackup(data)], { type: 'application/json;charset=utf-8' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(file)
      try {
        link.href = url
        link.download = `미디어 주인_가족기록_${todayKey()}.json`
        document.body.appendChild(link)
        link.click()
        setMessage('백업 파일을 준비했어요. 내려받은 파일을 가족만 볼 수 있는 곳에 보관해 주세요.')
      } finally {
        link.remove()
        window.setTimeout(() => URL.revokeObjectURL(url), 30000)
      }
    } catch {
      setProblem('백업 파일을 만들지 못했어요. 브라우저의 다운로드 설정을 확인하고 다시 시도해 주세요.')
    }
  }
  const read = async (file: File) => {
    const token = ++readToken.current
    setProblem('')
    setMessage('')
    setBusy(true)
    try {
      if (file.size > MAX_FILE_SIZE) throw new Error('파일이 너무 커요. 32메가바이트 이하의 가족 기록 백업을 선택해 주세요.')
      let text: string
      try { text = await file.text() }
      catch { throw new Error('파일을 열 수 없어요. 기기에 저장된 백업 파일을 다시 선택해 주세요.') }
      const backup = parseBackup(text)
      if (token === readToken.current) setPreview(backup)
    } catch (error) {
      if (token === readToken.current) setProblem(error instanceof Error ? error.message : '백업 파일을 읽지 못했어요.')
    } finally {
      if (token === readToken.current) setBusy(false)
    }
  }
  const cancel = () => { setPreview(null); setProblem('') }
  const confirm = () => {
    if (!preview) return
    if (!onRestore(preview.data)) {
      setProblem('저장할 수 없어요. 기존 기록은 그대로예요. 기기의 저장 공간과 브라우저 설정을 확인해 주세요.')
    }
  }
  return <section className="backup-section" aria-labelledby="backup-title">
    <h3 id="backup-title">기록 백업·불러오기</h3>
    <p className="backup-intro">가족 정보부터 목표, 체크, 돌아보기와 칭찬까지 한 파일로 옮겨요.</p>
    <div className="backup-actions">
      <button type="button" className="backup-tile backup-export" disabled={!data.people.length} onClick={download}
        aria-label="기록 백업(파일로 내려받기)">
        <span className="backup-icon"><Icon name="download" size={22}/></span>
        <strong>기록 백업<span className="backup-subtitle">(파일로 내려받기)</span></strong>
        <small>{data.people.length ? '이 기기의 가족 기록을 파일로 보관해요.' : '가족을 등록하면 백업할 수 있어요.'}</small>
      </button>
      <button type="button" className="backup-tile backup-import" disabled={busy} onClick={() => fileInput.current?.click()}
        aria-label="기록 불러오기">
        <span className="backup-icon"><Icon name="upload" size={22}/></span>
        <strong>기록 불러오기</strong>
        <small>{busy ? '백업 내용을 확인하고 있어요…' : '저장해 둔 백업 파일에서 가져와요.'}</small>
      </button>
    </div>
    <input type="file" accept=".json,application/json" ref={fileInput} hidden aria-label="가족 기록 백업 파일 선택"
      onChange={event => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (file) void read(file)
      }}/>
    {message && <p className="backup-status" role="status">{message}</p>}
    {problem && !preview && <p className="backup-error" role="alert">{problem}</p>}
    {preview && <Dialog title="기록 불러오기 확인" onClose={cancel}>
      <p className="dialog-description">가져올 백업 파일의 내용을 확인해 주세요.</p>
      <dl className="backup-summary">
        <div><dt>가족 구성원</dt><dd>{preview.data.people.length}명</dd></div>
        <div><dt>기록 기간</dt><dd>{recordPeriod(preview.data)}</dd></div>
        <div><dt>백업한 날</dt><dd>{new Date(preview.exportedAt).toLocaleDateString('ko-KR')}</dd></div>
      </dl>
      <p className="backup-notice">{data.people.length
        ? '불러오면 현재 기기의 가족 정보와 기록이 백업 내용으로 교체돼요. 기존 기록을 남기려면 취소하고 먼저 백업해 주세요.'
        : '불러오면 백업에 있는 가족과 기록이 이 기기에 저장돼요.'}</p>
      {problem && <p className="backup-error" role="alert">{problem}</p>}
      <div className="restore-buttons">
        <button type="button" className="outline-button" onClick={cancel}>취소</button>
        <button type="button" className="primary-button" onClick={confirm}><Icon name="upload" size={17}/> 불러오기</button>
      </div>
    </Dialog>}
  </section>
}
