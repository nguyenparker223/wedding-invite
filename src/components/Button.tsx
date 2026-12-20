import type { ButtonHTMLAttributes } from 'react'
export default function Button({ className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`btn ${className}`} {...rest} />
}
