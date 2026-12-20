import PageSection from '../../components/PageSection'
import SectionTitle from '../../components/SectionTitle'
import { siteConfig, slideImages } from '../../database'
import SlideCoverflow from './SlideCoverflow'
import SlideRing3D from './SlideRing3D'
import SlideWheel from './SlideWheel'

/** Album ảnh. Đổi kiểu hiển thị ở database/info/site.json -> slideshowVariant */
export default function Page3Slideshow() {
  const View = { coverflow: SlideCoverflow, ring3d: SlideRing3D, wheel: SlideWheel }[siteConfig.slideshowVariant] ?? SlideCoverflow
  return (
    <PageSection tone="mist" className="page-slides">
      <div className="sl">
        <SectionTitle eyebrow="Album" title="Khoảnh khắc của chúng mình" />
        <View slides={slideImages} />
      </div>
    </PageSection>
  )
}
