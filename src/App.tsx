import { useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import Envelope from './components/Envelope'
import FloatingButton from './components/FloatingButton'
import SpecialNote from './components/SpecialNote'
import { CalendarCheckIcon, MuteIcon, VolumeIcon } from './components/Icons'
import Page1Invitation from './pages/Page1Invitation'
import Page6CoupleIntro from './pages/Page6CoupleIntro'
import Page4Families from './pages/Page4Families'
import Page7DressCode from './pages/Page7DressCode'
import Page2Timeline from './pages/Page2Timeline'
import Page3Slideshow from './pages/Page3Slideshow'
import Page8Guestbook from './pages/Page8Guestbook'
import Page5Rsvp from './pages/Page5Rsvp'
import Page9GiftBox from './pages/Page9GiftBox'
import Page10FilmStrip from './pages/Page10FilmStrip'
import { useAudio } from './hooks/useAudio'
import { smoothScrollTo, useSectionScroll } from './hooks/useSectionScroll'
import { currentGuest, currentSide, musicUrl, siteConfig } from './database'
import type { SectionKey } from './database/types'

export default function App() {
  const guest = useMemo(currentGuest, [])
  const side = useMemo(currentSide, [])
  const note = guest?.specialNote ? guest.specialNoteContent : undefined
  const [started, setStarted] = useState(false)
  const [entered, setEntered] = useState(false)
  const audio = useAudio(musicUrl)
  const scrollerRef = useRef<HTMLElement>(null)
  useSectionScroll(scrollerRef, started && siteConfig.layout === 'snap')
  const goRsvp = () => {
    const sc = scrollerRef.current, t = document.getElementById('rsvp')
    if (sc && t) smoothScrollTo(sc, t.offsetTop)
  }

  // Thứ tự + bật/tắt từng phần được cấu hình trong database/info/site.json -> sections
  const registry: Record<SectionKey, ReactNode> = {
    hero: <Page1Invitation guestName={guest?.name ?? 'Quý khách'} />,
    couple: <Page6CoupleIntro />,
    families: <Page4Families />,
    dressCode: <Page7DressCode />,
    loveStory: <Page2Timeline />,
    gallery: <Page3Slideshow />,
    filmStrip: <Page10FilmStrip />,
    guestbook: <Page8Guestbook guest={guest} />,
    rsvp: <Page5Rsvp guest={guest} side={side} />,
    gift: <Page9GiftBox side={side} />,
  }

  return (
    <>
      {/* Trang chính nằm sẵn phía sau phong bì, phong bì mờ dần để lộ ra */}
      {started && (
        <main className={`scroller ${siteConfig.layout ?? 'flow'}`} ref={scrollerRef}>
          {siteConfig.sections.map((k) => <div key={k} className="snap">{registry[k]}</div>)}
        </main>
      )}
      {entered && (
        <>
          {note && <SpecialNote text={note} />}
          {siteConfig.sections.includes('rsvp') && (
            <FloatingButton side="left" label="Xác nhận tham dự" onClick={goRsvp}><CalendarCheckIcon /></FloatingButton>
          )}
          <FloatingButton side="right" label={audio.playing ? 'Tắt nhạc' : 'Bật nhạc'} onClick={audio.toggle}>
            {audio.playing ? <VolumeIcon /> : <MuteIcon />}
          </FloatingButton>
        </>
      )}
      {!entered && <Envelope guestName={guest?.name ?? 'Quý khách'} note={note} onStart={() => { setStarted(true); audio.play() }} onEnter={() => setEntered(true)} />}
    </>
  )
}
