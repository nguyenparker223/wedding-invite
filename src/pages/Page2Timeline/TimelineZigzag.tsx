import Photo from '../../components/Photo'
import Reveal from '../../components/Reveal'
import { imageById } from '../../database'
import type { ImageItem } from '../../database/types'

/** V3: trục giữa, so le trái/phải (một bên ngày, một bên ảnh + chuyện kể mờ); cuộn trong khung */
export default function TimelineZigzag({ items }: { items: ImageItem[] }) {
  return (
    <ol className="tl-z">
      {items.map((it) => (
        <li className="z-item" key={it.id}>
          <div className="z-date"><b>{it.timeline}</b></div>
          <span className="dot" />
          <Reveal>
            <div className="z-card">
              <Photo src={imageById('page2', it.id)} alt={it.timeline} hint={`images/page2/${it.id}.jpg`} />
              <p className="faint">{it.description}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
