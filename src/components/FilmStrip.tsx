import FilmReel from './FilmReel'
import Photo from './Photo'
import { useThumbnails } from '../hooks/useThumbnails'

export interface FilmFrame { id: string | number; src?: string; alt: string; hint?: string }

/**
 * Dải phim tự chạy từ phải sang trái (lặp vô hạn), đầu bên trái là cuộn phim đang thu phim vào.
 * Rê chuột vào để tạm dừng; ngoài màn hình cũng tự dừng. Ảnh được thu nhỏ trước khi chạy để không bị giật.
 */
export default function FilmStrip({ frames }: { frames: FilmFrame[] }) {
  const thumbs = useThumbnails(frames.map((f) => f.src), 480)
  if (!frames.length) return null
  const ready = frames.map((f, i) => ({ ...f, src: f.src ? thumbs[i] : undefined, hint: f.src && !thumbs[i] ? 'Đang tải…' : f.hint }))
  const reps = Math.max(1, Math.ceil(10 / ready.length)) // đủ dài để phủ kín màn hình rộng
  const set = Array.from({ length: reps }, () => ready).flat()
  const duration = Math.max(24, set.length * 3.4)
  const cells = (k: string) => set.map((f, i) => (
    <figure className="film-cell" key={`${k}${i}`} aria-hidden={k === 'b'}>
      <span className="holes" />
      <div className="film-photo"><Photo src={f.src} alt={f.alt} hint={f.hint} /></div>
      <span className="holes" />
    </figure>
  ))
  return (
    <div className="film" role="group" aria-label="Cuộn phim kỷ niệm">
      <div className="film-reel"><FilmReel /></div>
      <div className="film-window">
        <div className="film-track" style={{ ['--dur' as string]: `${duration}s` }}>{cells('a')}{cells('b')}</div>
      </div>
    </div>
  )
}
