import { Blossom, Butterfly, Lily, Plume, Sprig } from './Floral'

/**
 * Hoa lá + bướm trang trí quanh phong bì. Hệ toạ độ: phong bì = 0..100 (ngang) x 0..66.7 (dọc),
 * viewBox rộng hơn một chút để hoa tràn ra ngoài mép phong bì.
 */
export default function EnvelopeDecor() {
  return (
    <svg className="env-decor" viewBox="-9 -12 118 92.7" aria-hidden>
      {/* cụm dưới-trái */}
      <Sprig x={4} y={72} r={-25} len={24} />
      <Sprig x={10} y={74} r={18} len={19} leaves={4} />
      <Sprig x={-2} y={70} r={-55} len={16} leaves={3} />
      <Blossom x={4} y={57} s={0.72} r={10} />
      <Blossom x={19} y={73} s={0.52} r={30} color="#fdeef2" />
      <Lily x={9} y={68} s={0.82} r={-8} />
      {/* cụm dưới-phải */}
      <Plume x={93} y={64} r={10} len={38} />
      <Plume x={98} y={64} r={26} len={30} />
      <Plume x={88} y={66} r={-8} len={27} />
      <Sprig x={90} y={72} r={-15} len={20} leaves={4} />
      <Sprig x={100} y={70} r={35} len={16} leaves={3} />
      <Blossom x={96} y={46} s={0.58} r={20} />
      <Blossom x={89} y={58} s={0.78} r={-12} />
      <Blossom x={80} y={72} s={0.6} r={40} color="#fdeef2" />
      <Lily x={97} y={68} s={0.88} r={14} />
      {/* bướm */}
      <Butterfly x={103} y={-2} s={0.9} r={14} />
      <Butterfly x={104} y={26} s={0.65} r={-22} wing="#cfe6cb" wing2="#eaf5e7" edge="#5f8f66" />
      <Butterfly x={-5} y={40} s={0.7} r={-16} wing="#fbd5df" wing2="#fff" />
    </svg>
  )
}
