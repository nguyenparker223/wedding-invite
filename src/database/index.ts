import couple from './info/couple.json'
import families from './info/families.json'
import wedding from './info/wedding.json'
import guestList from './info/guests.json'
import timeline from './info/timelineImages.json'
import slides from './info/slideImages.json'
import dress from './info/dressCode.json'
import gift from './info/gift.json'
import site from './info/site.json'
import imageManifest from './image-manifest.json'
import type { Couple, Families, WeddingInfo, Guest, ImageItem, DressCode, Gift, SiteConfig, Side } from './types'

export const coupleInfo = couple as Couple
export const familiesInfo = families as Families
export const weddingInfo = wedding as WeddingInfo
/** id ảnh luôn là chuỗi (file JSON cũ ghi số vẫn được chuyển thành chuỗi) */
const withStringIds = (items: { id: string | number; timeline: string; description: string }[]): ImageItem[] =>
  items.map((i) => ({ ...i, id: String(i.id) }))
export const timelineImages = withStringIds(timeline)
export const slideImages = withStringIds(slides)
export const dressCodeInfo = dress as DressCode
export const giftInfo = gift as Gift
export const siteConfig = site as SiteConfig

/* ---------- Ảnh: bỏ vào src/database/images/pageN/ ---------- */
const imgs = imageManifest as Record<string, { full: string; thumbnail?: string }>
const EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP']
const imageUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`

/** Ảnh theo tên file (không đuôi): imageByName('page9', 'groom-qr') -> images/page9/groom-qr.png */
export const imageByName = (folder: string, name: string | number) => {
  for (const ext of EXTS) {
    const image = imgs[`./images/${folder}/${name}.${ext}`]
    if (image) return imageUrl(image.full)
  }
}
/** Ảnh theo id (chuỗi): imageById('page2', 'first-meet') -> images/page2/first-meet.jpg */
export const imageById = (folder: string, id: string | number) => imageByName(folder, id)
export const firstImage = (folder: string) => {
  const k = Object.keys(imgs).filter((x) => x.startsWith(`./images/${folder}/`)).sort()[0]
  return k ? imageUrl(imgs[k].full) : undefined
}

/** Tất cả ảnh trong 1 thư mục (sắp theo tên, 2 < 10): dùng cho component không có chữ, bỏ ảnh vào là tự hiện */
export const imagesIn = (folder: string): string[] =>
  Object.keys(imgs)
    .filter((k) => k.startsWith(`./images/${folder}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((k) => imageUrl(imgs[k].full))

/** Thumbnail nhỏ cho dải phim để không phải tải và thu nhỏ ảnh gốc trên trình duyệt */
export const thumbnailsIn = (folder: string): string[] =>
  Object.keys(imgs)
    .filter((k) => k.startsWith(`./images/${folder}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((k) => imageUrl(imgs[k].thumbnail ?? imgs[k].full))

/* ---------- Nhạc: bỏ 1 file mp3 vào src/database/audio/ ---------- */
export const musicUrl = Object.values(
  import.meta.glob('./audio/*.{mp3,ogg,wav,m4a}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
)[0]

/* ---------- Khách mời: guests.json + phản hồi khách gửi (tạm lưu localStorage, thay bằng API khi có backend) ---------- */
const KEY = 'wedding-guest-responses'
const readOverrides = (): Record<string, Partial<Guest>> => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} }
}
export const getGuests = (): Guest[] => {
  const o = readOverrides()
  return (guestList as Guest[]).map((g) => ({ ...g, ...o[g.id] }))
}
const param = (k: string) => new URLSearchParams(window.location.search).get(k)
export const currentGuest = (): Guest | undefined => getGuests().find((g) => g.id === param('guest'))
/** ?side=groom | bride -> thiệp chỉ hiện lễ tiệc và QR của nhà đó; không có -> hiện cả hai */
export const currentSide = (): Side | undefined => {
  const s = param('side')
  return s === 'groom' || s === 'bride' ? s : undefined
}
export const saveGuestResponse = (id: string, patch: Partial<Guest>) => {
  const o = readOverrides()
  o[id] = { ...o[id], ...patch }
  localStorage.setItem(KEY, JSON.stringify(o))
}
