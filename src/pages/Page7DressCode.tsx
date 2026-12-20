import PageSection from '../components/PageSection'
import SectionTitle from '../components/SectionTitle'
import ColorSwatch from '../components/ColorSwatch'
import Reveal from '../components/Reveal'
import { dressCodeInfo } from '../database'

export default function Page7DressCode() {
  return (
    <PageSection tone="mist" className="page-dress">
      <Reveal>
        <div className="dress">
          <SectionTitle eyebrow="Dress code" title="Trang phục gợi ý" />
          <p className="dress-note">{dressCodeInfo.note}</p>
          <div className="swatches">{dressCodeInfo.palette.map((c) => <ColorSwatch key={c.hex} {...c} />)}</div>
        </div>
      </Reveal>
    </PageSection>
  )
}
