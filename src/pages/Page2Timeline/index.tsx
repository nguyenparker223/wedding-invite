import PageSection from '../../components/PageSection'
import SectionTitle from '../../components/SectionTitle'
import { siteConfig, timelineImages } from '../../database'
import TimelineSelect from './TimelineSelect'
import TimelineHorizontal from './TimelineHorizontal'
import TimelineZigzag from './TimelineZigzag'

/** Chuyện tình yêu. Đổi kiểu hiển thị ở database/info/site.json -> timelineVariant */
export default function Page2Timeline() {
  const View = { select: TimelineSelect, horizontal: TimelineHorizontal, zigzag: TimelineZigzag }[siteConfig.timelineVariant] ?? TimelineSelect
  return (
    <PageSection tone="white" className="page-timeline">
      <div className="tl-wrap">
        <SectionTitle eyebrow="Our story" title="Chuyện tình của chúng mình" />
        <View items={timelineImages} />
      </div>
    </PageSection>
  )
}
