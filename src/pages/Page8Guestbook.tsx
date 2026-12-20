import { useState } from 'react'
import type { FormEvent } from 'react'
import PageSection from '../components/PageSection'
import SectionTitle from '../components/SectionTitle'
import MessageCard from '../components/MessageCard'
import Button from '../components/Button'
import { getGuests, saveGuestResponse } from '../database'
import type { Guest } from '../database/types'

const slug = (s: string) => 'guest-' + s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** Sổ lưu bút: khách ký tên + gửi lời chúc (lưu vào guestMsg của khách) */
export default function Page8Guestbook({ guest }: { guest?: Guest }) {
  const [list, setList] = useState(() => getGuests().filter((g) => g.guestMsg))
  const [name, setName] = useState(guest?.name ?? '')
  const [msg, setMsg] = useState(guest?.guestMsg ?? '')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !msg.trim()) return
    const id = guest?.id ?? slug(name)
    saveGuestResponse(id, { name: name.trim(), guestMsg: msg.trim() })
    const entry: Guest = { specialNote: false, participate: false, noParticipate: 0, ...guest, id, name: name.trim(), guestMsg: msg.trim() }
    setList((l) => [...l.filter((x) => x.id !== id), entry])
  }
  return (
    <PageSection tone="white" className="page-guestbook">
      <div className="gb">
        <SectionTitle eyebrow="Guest book" title="Sổ lưu bút" />
        <form onSubmit={submit} className="rsvp-form">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên của bạn" aria-label="Tên" readOnly={!!guest} />
          <textarea rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Lời chúc gửi đến cô dâu chú rể" />
          <Button type="submit">Gửi lời chúc</Button>
        </form>
        <div className="gb-list">{list.map((g) => <MessageCard key={g.id} name={g.name} text={g.guestMsg} />)}</div>
      </div>
    </PageSection>
  )
}
