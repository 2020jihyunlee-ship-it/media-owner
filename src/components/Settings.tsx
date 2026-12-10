import type { AppData } from '../lib/model'
import { Avatar } from './Avatar'
import { Dialog } from './Dialog'
import { Icon } from './Icon'
import BackupControls from './BackupControls'
import './settings.css'

type Props = {
  data: AppData
  onClose: () => void
  onHelp: () => void
  onManage: () => void
  onRestore: (data: AppData) => boolean
}

export default function Settings({ data, onClose, onHelp, onManage, onRestore }: Props) {
  const hasFamily = data.people.length > 0
  return <Dialog title="설정" onClose={onClose} wide>
    <div className="family-settings">
      <section className="settings-family" aria-labelledby="settings-family-heading">
        <div className="settings-family-heading">
          <div className="settings-family-title">
            <Icon name="users" size={19}/>
            <h3 id="settings-family-heading">우리 가족</h3>
            {hasFamily && <span className="family-count">{data.people.length}명</span>}
          </div>
          <button type="button" className="settings-family-manage" onClick={onManage}>
            <Icon name={hasFamily ? 'edit' : 'plus'} size={15}/>
            {hasFamily ? '가족 구성원 관리' : '가족 등록하기'}
          </button>
        </div>
        {hasFamily ? <ul className="settings-members">
          {data.people.map(member => <li key={member.id}>
            <Avatar emoji={member.emoji} size={23}/>{member.name}
          </li>)}
        </ul> : <p className="settings-empty">새 기기로 옮겨 왔나요? 가족 등록 없이 백업 파일을 불러올 수 있어요.</p>}
      </section>
      <BackupControls data={data} onRestore={onRestore}/>
      <div className="settings-foot">
        <span><Icon name="shield" size={15}/> 기기 안에서만 저장해요</span>
        <button type="button" onClick={onHelp}>이용 안내 <Icon name="arrow" size={14}/></button>
      </div>
    </div>
  </Dialog>
}
