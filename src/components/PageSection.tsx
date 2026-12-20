import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
interface Props { id?: string; bg?: string; veil?: boolean; tone?: 'mist' | 'white'; className?: string; children: ReactNode }

/** Khung full màn hình. Khi vào vùng giữa màn hình sẽ thêm class `is-active` để nội dung mờ-hiện dần (chuyển cảnh mượt) */
export default function PageSection({ id, bg, veil, tone = 'white', className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '-25% 0px -25% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section ref={ref} id={id} className={`page tone-${tone} ${active ? 'is-active' : ''} ${className}`}>
      {bg && <div className="page-bg" style={{ backgroundImage: `url(${bg})` }} />}
      {veil && <div className="page-veil" />}
      <div className="page-inner">{children}</div>
    </section>
  )
}
