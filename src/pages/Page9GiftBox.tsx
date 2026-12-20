import { useState } from 'react'
import PageSection from '../components/PageSection'
import SectionTitle from '../components/SectionTitle'
import HeartBox from '../components/HeartBox'
import QrCard from '../components/QrCard'
import { giftInfo, imageByName } from '../database'
import type { Side } from '../database/types'

const TITLES: Record<Side, string> = { groom: 'Nhà trai', bride: 'Nhà gái' }

/** Hộp mừng cưới: hộp trái tim rung nhẹ, bấm vào mới hiện mã QR. ?side=groom|bride chỉ hiện QR của một nhà */
export default function Page9GiftBox({ side }: { side?: Side }) {
  const [open, setOpen] = useState(false)
  const sides: Side[] = side ? [side] : ['groom', 'bride']
  return (
    <PageSection tone="mist" className="page-gift">
      <div className="gift">
        <SectionTitle eyebrow="Gift box" title="Hộp mừng cưới" />
        <HeartBox open={open} onClick={() => setOpen((o) => !o)} label={open ? 'Đóng hộp mừng cưới' : 'Mở hộp mừng cưới'} />
        {!open && <p className="gift-hint">Chạm vào hộp để gửi mừng cưới</p>}
        {open && (
          <div className="gift-cards pop">
            {sides.map((s) => <QrCard key={s} title={TITLES[s]} account={giftInfo[s]} qr={imageByName('page9', giftInfo[s].qrImage)} />)}
          </div>
        )}
      </div>
    </PageSection>
  )
}
