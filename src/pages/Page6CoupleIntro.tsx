import PageSection from '../components/PageSection'
import SectionTitle from '../components/SectionTitle'
import TiltedFrame from '../components/TiltedFrame'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import { coupleInfo, imageById } from '../database'
import FilmStrip from '../components/FilmStrip'
import { thumbnailsIn } from '../database'

/** Giới thiệu cô dâu & chú rể: ảnh đặt theo photoId trong couple.json -> images/page6/<photoId>.jpg */
export default function Page6CoupleIntro() {
  const people = [{ p: coupleInfo.bride, tilt: -3 }, { p: coupleInfo.groom, tilt: 3 }]
  const urls = thumbnailsIn('page10')
  const frames = urls.length
    ? urls.map((src, i) => ({ id: i, src, alt: `Ảnh kỷ niệm ${i + 1}` }))
    : Array.from({ length: 6 }, (_, i) => ({ id: i, alt: 'Ảnh chờ', hint: 'images/page10' })) // chưa có ảnh -> khung chờ
  return (<div>
    <PageSection tone="white" className="page-couple">
      <div className="couple-wrap">
        <SectionTitle eyebrow="Cô dâu & Chú rể" title="Hai chúng mình" />
        <div className="couple">
          {people.map(({ p, tilt }, i) => (
            <Reveal key={p.fullName} delay={i * 200}>
              <article className="person">
                <TiltedFrame tilt={tilt}>
                  <Photo src={imageById('page6', p.photoId)} alt={p.fullName} hint={`images/page6/${p.photoId}.jpg`} />
                </TiltedFrame>
                <small>{p.role}</small>
                <h3 className="script">{p.fullName}</h3>
                <p>{p.intro}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </PageSection>
    <PageSection tone="white" className="page-film">
      <div className="film-wrap">
        {/* <SectionTitle eyebrow="Film" title="Cuộn phim kỷ niệm" /> */}
        <FilmStrip frames={frames} />
      </div>
    </PageSection></div>
  )
}
