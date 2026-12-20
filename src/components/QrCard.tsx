import { useState } from 'react'
import Photo from './Photo'
import type { GiftAccount } from '../database/types'
interface Props { title: string; account: GiftAccount; qr?: string }
/** Thẻ mã QR mừng cưới + nút sao chép số tài khoản */
export default function QrCard({ title, account, qr }: Props) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(account.accountNumber); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* trình duyệt chặn clipboard */ }
  }
  return (
    <div className="qr">
      <h3 className="script">{title}</h3>
      <Photo src={qr} alt={`QR ${title}`} hint={`images/page9/${account.qrImage}.png`} />
      <b>{account.accountName}</b>
      <span>{account.bank} · {account.accountNumber}</span>
      <button className="btn ghost" onClick={copy}>{copied ? 'Đã sao chép' : 'Sao chép số tài khoản'}</button>
    </div>
  )
}
