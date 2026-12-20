import { useCallback, useEffect, useRef, useState } from 'react'

/** Điều khiển slideshow: tự chạy, tạm dừng khi hover, vuốt trái/phải trên điện thoại */
export function useSlides(length: number, autoMs = 0) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = useCallback((n: number) => setI(((n % length) + length) % length), [length])
  useEffect(() => {
    if (!autoMs || paused || length < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % length), autoMs)
    return () => clearInterval(t)
  }, [autoMs, paused, length])
  const startX = useRef(0)
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => { startX.current = e.touches[0].clientX },
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX.current
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1))
    },
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
  }
  return { i, go, next: () => go(i + 1), prev: () => go(i - 1), swipe }
}

/** Vị trí tương đối của slide idx so với slide hiện tại (vòng tròn): ..., -1, 0, 1, ... */
export const ringOffset = (idx: number, cur: number, n: number) => {
  let o = idx - cur
  if (o > n / 2) o -= n
  if (o < -n / 2) o += n
  return o
}
