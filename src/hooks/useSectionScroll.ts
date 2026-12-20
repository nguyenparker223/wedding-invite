import { useEffect } from 'react'
import type { RefObject } from 'react'

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
let raf = 0
let busy = false
let lastWheel = 0

/** Cuộn mượt (easing) tới vị trí `to` trong container; dùng chung cho nút nổi và con lăn chuột */
export function smoothScrollTo(el: HTMLElement, to: number) {
  cancelAnimationFrame(raf)
  const from = el.scrollTop
  const dist = to - from
  if (Math.abs(dist) < 1) { busy = false; return }
  busy = true
  const snap = el.style.scrollSnapType
  el.style.scrollSnapType = 'none'
  const dur = Math.min(1200, Math.max(750, Math.abs(dist) * 0.55))
  const t0 = performance.now()
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / dur)
    el.scrollTop = from + dist * ease(p)
    if (p < 1) { raf = requestAnimationFrame(step); return }
    el.style.scrollSnapType = snap
    // chờ quán tính của touchpad/chuột dứt hẳn rồi mới nhận thao tác tiếp
    const unlock = () => { if (performance.now() - lastWheel > 140) busy = false; else setTimeout(unlock, 60) }
    unlock()
  }
  raf = requestAnimationFrame(step)
}

/**
 * Laptop/PC: mỗi lần lăn chuột hoặc bấm phím mũi tên sẽ trượt mượt sang đúng 1 phần kế tiếp.
 * Điện thoại: dùng cuộn + snap gốc của trình duyệt (đã mượt sẵn).
 */
export function useSectionScroll(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const el = ref.current
    if (!enabled || !el) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const pages = () => Array.from(el.querySelectorAll<HTMLElement>('.page'))

    // Các vùng tự cuộn bên trong (danh sách lưu bút, timeline zigzag...) được cuộn bình thường
    const canScrollInside = (target: EventTarget | null, dy: number) => {
      let n = target as HTMLElement | null
      while (n && n !== el) {
        const st = getComputedStyle(n)
        if ((st.overflowY === 'auto' || st.overflowY === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
          if (dy > 0 && n.scrollTop + n.clientHeight < n.scrollHeight - 1) return true
          if (dy < 0 && n.scrollTop > 0) return true
        }
        n = n.parentElement
      }
      return false
    }

    const go = (dir: 1 | -1, delta: number) => {
      const list = pages()
      if (!list.length) return
      const y = el.scrollTop, h = el.clientHeight, mid = y + h / 2
      let idx = list.findIndex((p) => mid >= p.offsetTop && mid < p.offsetTop + p.offsetHeight)
      if (idx < 0) idx = 0
      const cur = list[idx]
      const top = cur.offsetTop, bottom = top + cur.offsetHeight
      if (cur.offsetHeight > h + 2) { // phần cao hơn màn hình: cuộn tự nhiên tới mép rồi mới sang phần khác
        if (dir > 0 && bottom - (y + h) > 2) { el.scrollTop = Math.min(y + delta, bottom - h); return }
        if (dir < 0 && y - top > 2) { el.scrollTop = Math.max(y + delta, top); return }
      } else if (dir < 0 && y - top > 2) { smoothScrollTo(el, top); return }
      const next = list[idx + dir]
      if (next) smoothScrollTo(el, next.offsetTop)
    }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      if (canScrollInside(e.target, e.deltaY)) return
      e.preventDefault()
      lastWheel = performance.now()
      if (busy || Math.abs(e.deltaY) < 4) return
      go(e.deltaY > 0 ? 1 : -1, e.deltaY)
    }
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === ' ' && t.tagName === 'BUTTON') return
      const down = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)
      const up = e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)
      if (!down && !up) return
      e.preventDefault()
      if (busy) return
      go(down ? 1 : -1, (down ? 1 : -1) * el.clientHeight * 0.8)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => { el.removeEventListener('wheel', onWheel); window.removeEventListener('keydown', onKey); cancelAnimationFrame(raf) }
  }, [ref, enabled])
}
