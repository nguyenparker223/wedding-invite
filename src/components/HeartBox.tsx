import { useId } from 'react'

const HEART = 'M0 38 C-62 -6 -40 -48 0 -20 C40 -48 62 -6 0 38Z'
const WALL = 'M25 104 A100 34 0 0 0 225 104 V146 C225 169 180 182 125 182 C70 182 25 169 25 146Z'

interface Props { open: boolean; onClick: () => void; label: string }

/** Hộp trái tim màu hồng (nắp nghiêng, 2 trái tim nhỏ bên trong). Chưa mở: rung lắc nhẹ; mở: nắp bật lên, tim nhô cao hơn */
export default function HeartBox({ open, onClick, label }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const grain = <filter id={`${id}g`} x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="t" />
    <feColorMatrix in="t" type="matrix" values="0 0 0 0 1  0 0 0 0 .92  0 0 0 0 .94  0 0 0 1.3 -.55" result="c" />
    <feComposite in="c" in2="SourceAlpha" operator="in" />
  </filter>
  const speck = `url(#${id}g)`
  return (
    <button type="button" className={`hb ${open ? 'open' : ''}`} aria-expanded={open} aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 340 200" aria-hidden>
        <defs>
          {grain}
          <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f8b3c2" /><stop offset=".55" stopColor="#f29bb0" /><stop offset="1" stopColor="#e98aa1" /></linearGradient>
          <linearGradient id={`${id}i`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e993a8" /><stop offset="1" stopColor="#f7bccb" /></linearGradient>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbc3d0" /><stop offset="1" stopColor="#ee8fa8" /></linearGradient>
        </defs>
        <ellipse cx="180" cy="192" rx="140" ry="8" fill="#4f7d55" opacity=".12" />
        <g className="hb-box">
          <ellipse cx="125" cy="104" rx="100" ry="34" fill={`url(#${id}i)`} />
          <g transform="translate(92 92) rotate(-12) scale(.74)"><g className="hb-heart a">
            <path d={HEART} fill="#f9c3d0" stroke="#e98aa1" strokeWidth="1.5" /><path d={HEART} fill="#000" filter={speck} />
          </g></g>
          <g transform="translate(152 80) rotate(10) scale(.62)"><g className="hb-heart b">
            <path d={HEART} fill="#fbcdd8" stroke="#e98aa1" strokeWidth="1.5" /><path d={HEART} fill="#000" filter={speck} />
          </g></g>
          <path d={WALL} fill={`url(#${id}w)`} />
          <path d={WALL} fill="#000" filter={speck} />
          <path d="M25 104 A100 34 0 0 0 225 104" fill="none" stroke="#fde3ea" strokeWidth="3" opacity=".75" />
          <g transform="translate(255 100) rotate(-16) scale(1.5)"><g className="hb-lid">
            <path d={HEART} transform="translate(0 6)" fill="#d9738f" />
            <path d={HEART} fill={`url(#${id}l)`} />
            <path d={HEART} fill="#000" filter={speck} />
          </g></g>
        </g>
      </svg>
    </button>
  )
}
