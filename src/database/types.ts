export type Side = 'groom' | 'bride'
/** Thứ tự + bật/tắt từng phần của thiệp: sửa mảng `sections` trong info/site.json */
export type SectionKey = 'hero' | 'couple' | 'families' | 'dressCode' | 'loveStory' | 'gallery' | 'filmStrip' | 'guestbook' | 'rsvp' | 'gift'

export interface Person { fullName: string; shortName: string; role: string; intro: string; photoId: string }
export interface Couple { bride: Person; groom: Person }
export interface Family { title: string; father: string; mother: string; address: string }
export interface Families { groom: Family; bride: Family }
export interface WeddingEvent { side: Side; name: string; date: string; time: string; venue: string; address: string }
export interface WeddingInfo { weddingDate: string; events: WeddingEvent[] }
export interface DressCode { note: string; palette: { name: string; hex: string }[] }
export interface GiftAccount { bank: string; accountName: string; accountNumber: string; qrImage: string }
export type Gift = Record<Side, GiftAccount>

/** Khách mời. id hiển thị trên url: /?guest=<id> (thêm &side=groom hoặc &side=bride để chỉ hiện lễ tiệc + QR của một nhà) */
export interface Guest {
  id: string
  name: string
  specialNote: boolean
  specialNoteContent?: string
  participate: boolean      // có tham gia hay không
  noParticipate: number     // bao nhiêu người đi
  guestMsg: string          // lời chúc gửi đến cô dâu, chú rể
}
/** Ảnh: id là chuỗi và chính là tên file ảnh (không đuôi), ví dụ id "first-meet" -> images/page2/first-meet.jpg */
export interface ImageItem { id: string; timeline: string /* DD/MM/YYYY */; description: string }

export interface SiteConfig {
  timelineVariant: 'select' | 'horizontal' | 'zigzag'
  slideshowVariant: 'coverflow' | 'ring3d' | 'wheel'
  showCross: boolean
  /** flow = cuộn liền mạch, mỗi phần cao theo nội dung (mặc định) | snap = mỗi phần chiếm trọn 1 màn hình */
  layout?: 'flow' | 'snap'
  sections: SectionKey[]
}
