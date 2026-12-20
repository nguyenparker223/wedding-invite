import { ChevronLeft, ChevronRight } from './Icons'
interface Props { count: number; index: number; onPrev: () => void; onNext: () => void; onGo: (i: number) => void }
export default function SlideControls({ count, index, onPrev, onNext, onGo }: Props) {
  return (
    <div className="controls">
      <button className="ctl" onClick={onPrev} aria-label="Ảnh trước"><ChevronLeft /></button>
      <div className="dots">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} className={i === index ? 'on' : ''} onClick={() => onGo(i)} aria-label={`Ảnh ${i + 1}`} />
        ))}
      </div>
      <button className="ctl" onClick={onNext} aria-label="Ảnh sau"><ChevronRight /></button>
    </div>
  )
}
