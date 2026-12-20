import PageSection from '../components/PageSection'
import SectionTitle from '../components/SectionTitle'
import FilmStrip from '../components/FilmStrip'
import { imagesIn } from '../database'

/** Cuộn phim kỷ niệm: tự lấy TẤT CẢ ảnh trong database/images/page10 (không cần khai báo JSON) */
export default function Page10FilmStrip() {
  const urls = imagesIn('page10')
  const frames = urls.length
    ? urls.map((src, i) => ({ id: i, src, alt: `Ảnh kỷ niệm ${i + 1}` }))
    : Array.from({ length: 6 }, (_, i) => ({ id: i, alt: 'Ảnh chờ', hint: 'images/page10' })) // chưa có ảnh -> khung chờ
  return (
    <PageSection tone="mist" className="page-film">
      <div className="film-wrap">
        <SectionTitle eyebrow="Film" title="Cuộn phim kỷ niệm" />
        <FilmStrip frames={frames} />
      </div>
    </PageSection>
  )
}
