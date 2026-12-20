import { useEffect, useState } from 'react'
import { NoteIcon } from './Icons'
/** Ghi chú riêng cho khách: tự mở vài giây, sau đó hover (laptop) hoặc chạm (điện thoại) để xem */
export default function SpecialNote({ text }: { text: string }) {
  const [open, setOpen] = useState(true)
  useEffect(() => { const t = setTimeout(() => setOpen(false), 6000); return () => clearTimeout(t) }, [])
  return (
    <div className="note" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className="note-btn" aria-label="Lời nhắn dành riêng cho bạn" aria-expanded={open} onClick={() => setOpen((o) => !o)}><NoteIcon /></button>
      <div className={`note-pop ${open ? 'show' : ''}`}>{text}</div>
    </div>
  )
}
