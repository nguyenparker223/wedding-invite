import { useEffect, useRef, useState } from 'react'
import Button from './Button'
import EnvelopeDecor from './EnvelopeDecor'
import { coupleInfo } from '../database'

type Stage = 'idle' | 'open' | 'rise' | 'read' | 'leave'
interface Props { guestName: string; note?: string; onStart: () => void; onEnter: () => void }

const initial = (name: string) => name.trim().split(/\s+/).pop()?.[0]?.toUpperCase() ?? ''
// Nắp phong bì: góc trên bo tròn, hai cạnh cong dần xuống mũi nhọn ở giữa
const FLAP = 'M0 4 C0 1.5 1.5 0 4 0 H96 C98.5 0 100 1.5 100 4 C100 14 92 22 80 28.5 L56 39.5 Q50 42 44 39.5 L20 28.5 C8 22 0 14 0 4Z'

/** Con dấu sáp có chữ lồng của cô dâu – chú rể */
function Seal({ mono }: { mono: string }) {
  return (
    <svg className="env-seal" viewBox="0 0 60 60" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#fbd3de" /><stop offset=".6" stopColor="#ec9fb5" /><stop offset="1" stopColor="#d4879d" /></radialGradient>
      </defs>
      <path d="M30 2 C40 1 48 5 53 13 C59 21 58 36 53 45 C47 55 36 59 28 58 C16 57 7 50 4 40 C1 29 3 17 10 10 C16 4 23 2 30 2Z" fill="url(#wax)" stroke="#c9708a" strokeOpacity=".5" strokeWidth=".8" />
      <circle cx="30" cy="30" r="20" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth=".8" />
      <text x="30" y="37" textAnchor="middle" className="script" fontSize="22" fill="#fff" fillOpacity=".95">{mono}</text>
    </svg>
  )
}

export default function Envelope({ guestName, note, onStart, onEnter }: Props) {
  const [stage, setStage] = useState<Stage>('idle')
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const t = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)) }

  const leave = () => { setStage('leave'); t(900, onEnter) }
  const start = () => {
    if (stage !== 'idle') return
    onStart()
    setStage('open')                                  // nắp mở
    t(950, () => setStage('rise'))                    // thư trượt ra
    t(2150, () => (note ? setStage('read') : leave())) // có ghi chú riêng -> đọc thư, không -> vào thẳng
  }
  const mono = `${initial(coupleInfo.bride.shortName)}&${initial(coupleInfo.groom.shortName)}`

  return (
    <div className={`env-overlay stage-${stage}`}>
      <div className="env-stage">
        <div className="env-greet"><small>Thân mời</small><h2 className="script">{guestName}</h2></div>

        <div className="env-wrap">
          <div className="env" role="button" tabIndex={0} aria-label="Chạm để mở thiệp" onClick={start}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start() } }}>
            <div className="env-back" />
            <div className="env-card">
              <span className="script">{coupleInfo.bride.shortName} &amp; {coupleInfo.groom.shortName}</span>
              <small>Thiệp mời cưới</small>
            </div>
            <svg className="env-pocket" viewBox="0 0 100 66.67" preserveAspectRatio="none" aria-hidden>
              <defs><linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fdeef2" /></linearGradient></defs>
              <path d="M0 2 L50 38 L100 2 V62.7 Q100 66.67 96 66.67 H4 Q0 66.67 0 62.7 Z" fill="url(#pk)" stroke="#f4c6d3" strokeWidth=".4" />
              <path d="M0 2 L50 38 L0 66.67Z" fill="#f4c6d3" fillOpacity=".22" />
              <path d="M100 2 L50 38 L100 66.67Z" fill="#f4c6d3" fillOpacity=".22" />
              <path d="M0 66.67 L50 36 L100 66.67" fill="none" stroke="#f4c6d3" strokeWidth=".4" />
            </svg>
            <div className="env-flap">
              <div className="flap-front">
                <svg viewBox="0 0 100 42" preserveAspectRatio="none" aria-hidden>
                  <defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdeaf0" /><stop offset="1" stopColor="#f5c5d2" /></linearGradient></defs>
                  <path d={FLAP} fill="url(#fl)" stroke="#eeaebf" strokeWidth=".4" />
                </svg>
                <Seal mono={mono} />
              </div>
              <svg className="flap-back" viewBox="0 0 100 42" preserveAspectRatio="none" aria-hidden>
                <path d={FLAP} fill="#cfe6cb" stroke="#a8cba5" strokeWidth=".4" />
              </svg>
            </div>
          </div>
          <EnvelopeDecor />
        </div>

        <p className="env-hint">Chạm để mở</p>
      </div>

      {stage === 'read' && note && (
        <div className="letter" role="dialog" aria-label="Thư dành riêng cho bạn">
          <h3 className="script">Gửi {guestName},</h3>
          <p>{note}</p>
          <Button onClick={leave}>Vào xem thiệp</Button>
        </div>
      )}
    </div>
  )
}
