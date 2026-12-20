import Ornament from './Ornament'
interface Props { eyebrow?: string; title: string }
/** Tiêu đề phần: dòng nhỏ viết hoa + chữ điệu + đường kẻ trang trí */
export default function SectionTitle({ eyebrow, title }: Props) {
  return (
    <header className="sec-head">
      {eyebrow && <small>{eyebrow}</small>}
      <h2 className="script sec-title">{title}</h2>
      <Ornament />
    </header>
  )
}
