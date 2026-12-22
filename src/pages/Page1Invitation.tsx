import PageSection from '../components/PageSection'
import Reveal from '../components/Reveal'
import Ornament from '../components/Ornament'
import { coupleInfo, weddingInfo, firstImage, siteConfig } from '../database'

export default function Page1Invitation({ guestName }: { guestName: string }) {
  const bg = firstImage('page1')
  const d = new Date(weddingInfo.weddingDate + 'T00:00:00')
  const weekday = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(d)
  return (
    <PageSection bg={bg} veil={!bg} tone="mist" className={`page-invite ${bg ? 'has-img' : 'no-img'}`}>
      <div className="invite-content">
        <div className="invite-welcome">
          {siteConfig.showCross && <span className="cross" aria-hidden>✝</span>}
          <Reveal><p className="lead">WELCOME </p><h2 className="guest">{guestName}</h2></Reveal>
          {/* <Reveal delay={150}></Reveal> */}
          <Reveal delay={300}><p className="lead">TO OUR WEDDING</p></Reveal>
        </div>
        <div className="invite-couple">
          <Reveal delay={450}>
            <h1 className="script names">
              <span className="nm">{coupleInfo.bride.shortName}</span>
              <span className="amp"> &amp; </span>
              <span className="nm">{coupleInfo.groom.shortName}</span>
            </h1>
          </Reveal>
          {/* <Reveal delay={600}><Ornament /></Reveal> */}
        </div>
        {/* <Reveal delay={700}><p className="date">{weekday}, ngày {d.getDate()} tháng {d.getMonth() + 1} năm {d.getFullYear()}</p></Reveal> */}
      </div>
    </PageSection>
  )
}
