import Photo from '../../components/Photo'
import SlideStory from '../../components/SlideStory'
import { imageById } from '../../database'
import { ringOffset, useSlides } from '../../hooks/useSlides'
import type { ImageItem } from '../../database/types'

/** V2: vòng xoay 3D – các ảnh xếp quanh một vòng tròn, ảnh trước/sau nghiêng và mờ */
export default function SlideRing3D({ slides }: { slides: ImageItem[] }) {
  const n = slides.length
  const s = useSlides(n, 6500)
  return (
    <div className="sl-body" {...s.swipe}>
      <div className="r3-stage">
        <div className="r3-ring">
          {slides.map((sl, idx) => {
            const o = ringOffset(idx, s.i, n), a = Math.abs(o)
            return (
              <button key={sl.id} className="r3-card" onClick={() => s.go(idx)} aria-label={`Ảnh ${idx + 1}`}
                style={{ transform: `translate(-50%,-50%) rotateY(${o * 42}deg) translateZ(var(--r))`, opacity: a > 2 ? 0 : [1, 0.5, 0.18][a], pointerEvents: a > 2 ? 'none' : 'auto', zIndex: 10 - a }}>
                <Photo src={imageById('page3', sl.id)} alt={sl.timeline} hint={`images/page3/${sl.id}.jpg`} />
              </button>
            )
          })}
        </div>
      </div>
      <SlideStory item={slides[s.i]} count={n} index={s.i} onPrev={s.prev} onNext={s.next} onGo={s.go} />
    </div>
  )
}
