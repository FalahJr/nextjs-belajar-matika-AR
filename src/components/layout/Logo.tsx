import { useId } from 'react'
import { Link } from 'react-router-dom'

/**
 * Simbol Arekmatika: lingkaran dibagi 4 (pecahan), satu potong "melompat keluar" seperti objek AR,
 * plus kilau. Gambar yang sama dipakai untuk favicon (public/favicon.svg).
 */
export function LogoMark({ className = 'size-10' }: { className?: string }) {
  const gradientId = useId()
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#${gradientId})`} />
      <g stroke="#ffffff" strokeWidth="2" strokeLinejoin="round">
        <path d="M28 36 L13 36 A15 15 0 0 1 28 21 Z" fill="#fbbf24" />
        <path d="M28 36 L28 51 A15 15 0 0 1 13 36 Z" fill="#fb7185" />
        <path d="M28 36 L43 36 A15 15 0 0 1 28 51 Z" fill="#2dd4bf" />
        <path d="M32 32 L32 17 A15 15 0 0 1 47 32 Z" fill="#fde68a" />
      </g>
      <path d="M52 7 Q53 11.5 57 12 Q53 12.5 52 17 Q51 12.5 47 12 Q51 11.5 52 7 Z" fill="#ffffff" />
    </svg>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Arekmatika — Beranda">
      <LogoMark className="size-10 drop-shadow-sm" />
      <span className={`text-xl font-black lowercase tracking-tight ${light ? 'text-white' : 'text-indigo-950'}`}>
        arek<span className={light ? 'text-amber-300' : 'text-violet-600'}>matika</span>
      </span>
    </Link>
  )
}
