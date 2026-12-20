import type { ReactNode } from 'react'
interface Props { tilt?: number; caption?: string; tape?: boolean; children: ReactNode }
/** Khung ảnh polaroid nghiêng, có băng keo – dùng cho mọi chỗ cần khung ảnh kiểu album */
export default function TiltedFrame({ tilt = 0, caption, tape = true, children }: Props) {
  return (
    <figure className={`frame ${tape ? 'taped' : ''}`} style={{ ['--tilt' as string]: `${tilt}deg` }}>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
