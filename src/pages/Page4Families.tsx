import PageSection from '../components/PageSection'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import { familiesInfo, firstImage } from '../database'
import type { Family } from '../database/types'

const FamilyBlock = ({ f }: { f: Family }) => (
  <div className="family">
    <h3 className="family-title">{f.title}</h3>
    <p className="parent">{f.father}</p>
    <p className="parent">{f.mother}</p>
    <p className="address">{f.address}</p>
  </div>
)

export default function Page4Families() {
  return (
    <PageSection bg={firstImage('page4')} tone="white" className="page-families">
      <Reveal>
        <SectionTitle eyebrow="Thông gia" title="Hai gia đình" />
        <div className="families">
          <FamilyBlock f={familiesInfo.groom} />
          <div className="family-divider" aria-hidden>♥</div>
          <FamilyBlock f={familiesInfo.bride} />
        </div>
      </Reveal>
    </PageSection>
  )
}
