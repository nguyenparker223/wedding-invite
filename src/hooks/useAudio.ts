import { useCallback, useEffect, useRef, useState } from 'react'

export function useAudio(src?: string) {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!src) return
    const a = new Audio(src); a.loop = true; ref.current = a
    return () => { a.pause(); ref.current = null }
  }, [src])
  const play = useCallback(() => { setPlaying(true); ref.current?.play().catch(() => setPlaying(false)) }, [])
  const toggle = useCallback(() => {
    if (playing) ref.current?.pause(); else ref.current?.play().catch(() => {})
    setPlaying(!playing)
  }, [playing])
  return { playing, play, toggle }
}
