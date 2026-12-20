import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'
export default function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, seen } = useInView<HTMLDivElement>()
  return <div ref={ref} className={`reveal ${seen ? 'in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}
