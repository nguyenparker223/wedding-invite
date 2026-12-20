import { useState } from 'react'
import type { FormEvent } from 'react'
import PageSection from '../components/PageSection'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import { firstImage, saveGuestResponse, weddingInfo } from '../database'
import type { Guest, Side } from '../database/types'

const slug = (s: string) => 'guest-' + s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')

export default function Page5Rsvp({ guest, side }: { guest?: Guest; side?: Side }) {
  const [name, setName] = useState(guest?.name ?? '')
  const [participate, setParticipate] = useState(guest?.participate ?? true)
  const [count, setCount] = useState(Math.max(1, guest?.noParticipate ?? 1))
  const [done, setDone] = useState(false)
  const events = weddingInfo.events.filter((e) => !side || e.side === side)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    saveGuestResponse(guest?.id ?? slug(name), { name: name.trim(), participate, noParticipate: participate ? count : 0 })
    setDone(true)
  }
  return (
    <PageSection id="rsvp" bg={firstImage('page5')} tone="mist" className="page-rsvp">
      <div className="rsvp">
        <SectionTitle eyebrow="RSVP" title="Xác nhận tham dự" />
        <ul className="events">
          {events.map((ev) => (
            <li key={ev.name}><strong>{ev.name}</strong><span>{ev.time}, {new Date(ev.date).toLocaleDateString('vi-VN')}</span><span>{ev.venue}</span><span>{ev.address}</span></li>
          ))}
        </ul>
        {done ? (
          <p className="thanks">Cảm ơn {name}! Chúng mình đã nhận được phản hồi của bạn.</p>
        ) : (
          <form onSubmit={submit} className="rsvp-form">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên của bạn" aria-label="Tên" readOnly={!!guest} />
            <div className="choice">
              <label><input type="radio" checked={participate} onChange={() => setParticipate(true)} /> Sẽ tham dự</label>
              <label><input type="radio" checked={!participate} onChange={() => setParticipate(false)} /> Không thể tham dự</label>
            </div>
            {participate && (
              <label className="count">Số người đi cùng (tính cả bạn)
                <input type="number" min={1} max={10} value={count} onChange={(e) => setCount(Math.max(1, Number(e.target.value)))} />
              </label>
            )}
            <Button type="submit">Gửi xác nhận</Button>
          </form>
        )}
      </div>
    </PageSection>
  )
}
