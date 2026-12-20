import Photo from '../../components/Photo'
import { imageById } from '../../database'
import type { ImageItem } from '../../database/types'

/** V2: trục ngang, vuốt/cuộn ngang; ảnh trên, ngày trên trục, chuyện kể mờ bên dưới */
export default function TimelineHorizontal({ items }: { items: ImageItem[] }) {
  return (
    <div className="tl-h">
      {items.map((it) => (
        <article className="tl-card" key={it.id}>
          <Photo src={imageById('page2', it.id)} alt={it.timeline} hint={`images/page2/${it.id}.jpg`} />
          <div className="tl-node"><span className="dot" /><b>{it.timeline}</b></div>
          <p className="faint">{it.description}</p>
        </article>
      ))}
    </div>
  )
}
