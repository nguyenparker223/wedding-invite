import { useEffect, useState } from 'react'

/**
 * Thu nhỏ ảnh (vd ảnh máy ảnh 6000px, vài MB) xuống `width` px MỘT LẦN khi tải trang,
 * để animation chỉ phải vẽ ảnh nhỏ -> mượt. Trả về mảng link ảnh nhỏ (undefined = đang xử lý).
 */
export function useThumbnails(urls: (string | undefined)[], width = 480): (string | undefined)[] {
  const [thumbs, setThumbs] = useState<(string | undefined)[]>(() => urls.map(() => undefined))
  const key = urls.join('|')
  useEffect(() => {
    let cancelled = false
    const made: string[] = []
    setThumbs(urls.map(() => undefined))
    const set = (i: number, u: string) => { if (!cancelled) setThumbs((t) => { const n = [...t]; n[i] = u; return n }) }
    ;(async () => {
      for (let i = 0; i < urls.length; i++) {
        const src = urls[i]
        if (!src) continue
        try {
          const blob = await (await fetch(src)).blob()
          const bmp = await createImageBitmap(blob, { resizeWidth: width, resizeQuality: 'medium' })
          const canvas = document.createElement('canvas')
          canvas.width = bmp.width; canvas.height = bmp.height
          canvas.getContext('2d')!.drawImage(bmp, 0, 0)
          bmp.close()
          const out: Blob | null = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.82))
          if (out) { const u = URL.createObjectURL(out); made.push(u); set(i, u) } else set(i, src)
        } catch { set(i, src) } // trình duyệt không hỗ trợ -> dùng ảnh gốc
      }
    })()
    return () => { cancelled = true; made.forEach((u) => URL.revokeObjectURL(u)) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, width])
  return thumbs
}
