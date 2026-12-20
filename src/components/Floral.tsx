/** Các hình trang trí SVG dùng chung (hoa, cành lá, lông cỏ, bướm) – đặt trong <svg> bất kỳ */
interface P { x: number; y: number; s?: number; r?: number }
const T = ({ x, y, s = 1, r = 0 }: P) => `translate(${x} ${y}) rotate(${r}) scale(${s})`

export function Lily({ x, y, s, r, color = '#f6bfcd', deep = '#d4879d' }: P & { color?: string; deep?: string }) {
  return (
    <g transform={T({ x, y, s, r })}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 0 C-6 -6 -6.5 -16 0 -22 C6.5 -16 6 -6 0 0Z" fill={color} stroke={deep} strokeOpacity=".35" strokeWidth=".3" />
          <path d="M0 -2 C-2 -7 -2 -14 0 -18 C2 -14 2 -7 0 -2Z" fill={deep} fillOpacity=".28" />
        </g>
      ))}
      {[20, 80, 140, 200, 260, 320].map((a) => (
        <g key={a} transform={`rotate(${a})`}><line y2="-9" stroke={deep} strokeWidth=".4" /><circle cy="-9.6" r=".9" fill="#d9a66b" /></g>
      ))}
    </g>
  )
}

export function Blossom({ x, y, s, r, color = '#ffffff', edge = '#a8cba5' }: P & { color?: string; edge?: string }) {
  return (
    <g transform={T({ x, y, s, r })}>
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 0 C-9 -3 -10 -14 0 -16 C10 -14 9 -3 0 0Z" fill={color} stroke={edge} strokeOpacity=".5" strokeWidth=".35" />
          <path d="M0 -1 C-4 -4 -4 -10 0 -12 C4 -10 4 -4 0 -1Z" fill={edge} fillOpacity=".14" />
        </g>
      ))}
      <circle r="2.4" fill="#f6e7b0" />
      {[0, 90, 180, 270].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.4} cy={Math.sin((a * Math.PI) / 180) * 3.4} r=".5" fill="#d9a66b" />)}
    </g>
  )
}

/** Cành lá xanh */
export function Sprig({ x, y, s = 1, r = 0, len = 20, leaves = 5, color = '#a8cba5', stem = '#7fae86' }: P & { len?: number; leaves?: number; color?: string; stem?: string }) {
  return (
    <g transform={T({ x, y, s, r })}>
      <path d={`M0 0 Q${len * 0.12} ${-len * 0.5} 0 ${-len}`} fill="none" stroke={stem} strokeWidth=".5" />
      {Array.from({ length: leaves }, (_, i) => {
        const ly = (-len * (i + 1)) / (leaves + 1)
        return (
          <g key={i} transform={`translate(0 ${ly}) rotate(${i % 2 ? -35 : -145}) scale(${0.9 - i * 0.05})`}>
            <path d="M0 0 C4 -4 10 -4 14 0 C10 4 4 4 0 0Z" fill={color} stroke={stem} strokeOpacity=".4" strokeWidth=".25" />
            <path d="M0 0 L12 0" stroke={stem} strokeOpacity=".5" strokeWidth=".25" />
          </g>
        )
      })}
    </g>
  )
}

/** Lông cỏ trắng-xanh nhạt (kiểu cỏ pampas) */
export function Plume({ x, y, s = 1, r = 0, len = 30, color = '#e6f1e2' }: P & { len?: number; color?: string }) {
  return (
    <g transform={T({ x, y, s, r })}>
      <path d={`M0 0 Q${len * 0.1} ${-len * 0.5} 0 ${-len}`} fill="none" stroke="#bcd8b8" strokeWidth=".4" />
      <ellipse cx="0" cy={-len * 0.82} rx="2.6" ry={len * 0.26} fill={color} opacity=".9" />
      {[-30, -15, 0, 15, 30].map((a) => <line key={a} x1="0" y1={-len * 0.62} x2="0" y2={-len * 1.02} stroke="#d6e8d2" strokeWidth=".35" transform={`rotate(${a} 0 ${-len * 0.62})`} />)}
    </g>
  )
}

/** Bướm vỗ cánh nhẹ + bay lơ lửng (CSS: .bf-float, .wing) */
export function Butterfly({ x, y, s = 1, r = 0, wing = '#f4b6c6', wing2 = '#fbe1e8', edge = '#c9708a' }: P & { wing?: string; wing2?: string; edge?: string }) {
  const Wing = () => (
    <g className="wing">
      <path d="M0 0 C3 -9 13 -12 14.5 -5 C15.5 1 8 3.5 0 0Z" fill={wing} stroke={edge} strokeOpacity=".5" strokeWidth=".3" />
      <path d="M0 1 C5 3 11 8 8.5 12.5 C5.5 15 1.5 8 0 1Z" fill={wing2} stroke={edge} strokeOpacity=".5" strokeWidth=".3" />
      <circle cx="9" cy="-4.5" r="1.3" fill={edge} fillOpacity=".35" />
    </g>
  )
  return (
    <g transform={T({ x, y, s, r })}>
      <g className="bf-float">
        <Wing />
        <g transform="scale(-1 1)"><Wing /></g>
        <ellipse cx="0" cy="2" rx=".8" ry="5.2" fill={edge} />
        <path d="M0 -3 Q-2 -7 -4 -7.5 M0 -3 Q2 -7 4 -7.5" fill="none" stroke={edge} strokeWidth=".3" />
      </g>
    </g>
  )
}
