import { CameraIcon } from './Icons'
interface Props { src?: string; alt: string; hint?: string; className?: string }
/** Hiện ảnh; nếu chưa có ảnh trong database thì hiện khung chờ */
export default function Photo({ src, alt, hint, className = '' }: Props) {
  if (src) return <img className={`photo ${className}`} src={src} alt={alt} draggable={false} loading="lazy" decoding="async" />
  return <div className={`photo photo-ph ${className}`} role="img" aria-label={alt}><CameraIcon /><small>{hint ?? 'Thêm ảnh vào database/images'}</small></div>
}
