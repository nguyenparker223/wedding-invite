import Photo from '../../components/Photo'
import SlideStory from '../../components/SlideStory'
import { imageById } from '../../database'
import { ringOffset, useSlides } from '../../hooks/useSlides'
import type { ImageItem } from '../../database/types'

/** V1: băng chuyền ngang vòng tròn – ảnh giữa rõ, ảnh trước/sau mờ dần hai bên */
export default function SlideCoverflow({ slides }: { slides: ImageItem[] }) {
  const n = slides.length
  const s = useSlides(n, 6500)
  return (
    <div className="sl-body" {...s.swipe}>
      <div className="cf-stage">
        {slides.map((sl, idx) => {
          const o = ringOffset(idx, s.i, n), a = Math.abs(o)
          if (a > 2) return null
          return (
            <button key={sl.id} className="cf-card" onClick={() => s.go(idx)} aria-label={`Ảnh ${idx + 1}`}
              style={{ transform: `translate(-50%,-50%) translateX(${o * 58}%) scale(${1 - a * 0.16})`, opacity: [1, 0.5, 0.2][a], filter: a ? `blur(${a * 1.2}px)` : 'none', zIndex: 10 - a }}>
              <Photo src={imageById('page3', sl.id)} alt={sl.timeline} hint={`images/page3/${sl.id}.jpg`} />
            </button>
          )
        })}
      </div>
      <SlideStory item={slides[s.i]} count={n} index={s.i} onPrev={s.prev} onNext={s.next} onGo={s.go} />
    </div>
  )
}
