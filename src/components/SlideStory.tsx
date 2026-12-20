import SlideControls from './SlideControls'
import type { ImageItem } from '../database/types'
interface Props { item: ImageItem; count: number; index: number; onPrev: () => void; onNext: () => void; onGo: (i: number) => void }
/** Ngày + dòng kể chuyện + điều khiển (dùng chung cho các kiểu slideshow) */
export default function SlideStory({ item, count, index, onPrev, onNext, onGo }: Props) {
  return (
    <div className="story" key={item.id}>
      <span className="story-date">{item.timeline}</span>
      <p className="story-text">{item.description}</p>
      <SlideControls count={count} index={index} onPrev={onPrev} onNext={onNext} onGo={onGo} />
    </div>
  )
}
