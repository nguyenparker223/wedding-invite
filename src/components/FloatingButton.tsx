import type { ReactNode } from 'react'
interface Props { side: 'left' | 'right'; label: string; onClick: () => void; children: ReactNode }
export default function FloatingButton({ side, label, onClick, children }: Props) {
  return <button className={`fab fab-${side}`} aria-label={label} title={label} onClick={onClick}>{children}</button>
}
