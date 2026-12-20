import { useState } from 'react'
import Photo from '../../components/Photo'
import { imageById } from '../../database'
import type { ImageItem } from '../../database/types'

/** V1: trục dọc bên trái (mốc ngày), ảnh bên phải + dòng kể chuyện mờ phủ dưới ảnh */
export default function TimelineSelect({ items }: { items: ImageItem[] }) {
  const [a, setA] = useState(0)
  const cur = items[a]
  return (
    <div className="tl-select">
      <ol className="tl-line">
        {items.map((it, i) => (
          <li key={it.id} className={i === a ? 'on' : ''}>
            <button onClick={() => setA(i)} onMouseEnter={() => setA(i)}>
              <span className="dot" />
              <span className="tl-date">{it.timeline}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="tl-view" key={cur.id}>
        <Photo src={imageById('page2', cur.id)} alt={cur.timeline} hint={`images/page2/${cur.id}.jpg`} className="fade-in" />
        <p className="tl-overlay">{cur.description}</p>
      </div>
    </div>
  )
}
