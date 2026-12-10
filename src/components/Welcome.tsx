import { Icon } from './Icon'
import { PixelGarden } from './PixelGarden'
import { Meadow } from './Meadow'
import { DiaryStamp } from './DiaryStamp'
export function Hero({ compact = false }: { compact?: boolean }) {
  return <section className={`hero ${compact ? 'hero-compact' : ''}`} aria-label="우리 가족 미디어 다이어리">
    <Meadow/>
    <div className="hero-copy">
      <span className="hero-tag"><Icon name="sun" size={15}/> 우리 가족 미디어 다이어리</span>
      <h1>미디어의 주인은 <strong>나야 나!</strong></h1>
      <p>스스로 정하고, 가볍게 체크하고, 함께 돌아봐요.<br/> 우리 가족의 작은 미디어 습관이 자라는 곳.</p>
    </div>
    <PixelGarden/>
  </section>
}
export const guideSteps = [
  { name: 'flag', title: '이번 주 목표', badge: '주 1회', text: '미디어로 하고 싶은 일을 1~3순위로 정해요.' },
  { name: 'check', title: '오늘 체크', badge: '매일 10초', text: '오늘의 실천을 ○ △ ✕ 로 가볍게 남겨요.' },
  { name: 'book', title: '주말 돌아보기', badge: '주말', text: '한 주를 돌아보고 서로 칭찬을 나눠요.' },
]
export function Guide({ modal = false }: { modal?: boolean }) {
  return <aside className="guide-column">
    <section className="panel guide-panel">
      <div className="section-kicker"><span className="little-line"/> 사용 가이드</div>
      <h2>이렇게 함께해요</h2>
      <ol className="guide-steps">{guideSteps.map((s,i) => <li key={s.name}>
        <span className={`step-icon step-${i}`}><DiaryStamp kind={i}/></span>
        <div><div className="step-title"><h3>{s.title}</h3><span>{s.badge}</span></div><p>{s.text}</p></div>
      </li>)}</ol>
    </section>
    <section className="privacy-box">
      <div className="privacy-icon"><Icon name="shield" size={23}/></div>
      <div><h3>우리 가족만의 안전한 기록</h3>
        <p>가입 없이, 모든 기록은 이 기기에만 저장돼요.</p></div>
    </section>
    {modal && <section className="help-extra">
      <h3><Icon name="phone" size={18}/> 홈 화면에 추가하기</h3>
      <p>휴대폰 브라우저의 공유 또는 메뉴 버튼을 누른 뒤 ‘홈 화면에 추가’를 선택해 주세요.</p>
      <p>미디어 사용 시간을 추적하거나 제한하지 않아요. 브라우저 데이터를 지우면 가족 기록도 함께 지워져요.</p>
    </section>}
  </aside>
}
