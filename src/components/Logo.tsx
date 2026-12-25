import { useId } from 'react'

type LogoProps = {
  size?: number
  className?: string
}

/**
 * The Encryptool mark: a keyhole held inside a pair of code brackets, on a
 * deep navy tile with a neon gradient stroke. It reads as "developer tools for
 * secrets" at a glance and stays legible down to 16px.
 * Drawn inline so it stays sharp at any size and needs no extra request.
 */
export function Logo({ size = 32, className }: LogoProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const tile = `encryptool-tile-${id}`
  const glow = `encryptool-glow-${id}`
  const rim = `encryptool-rim-${id}`
  const stroke = `encryptool-stroke-${id}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Encryptool"
    >
      <defs>
        <linearGradient id={tile} x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#12203c" />
          <stop offset="0.58" stopColor="#0d1730" />
          <stop offset="1" stopColor="#1c1652" />
        </linearGradient>
        <radialGradient id={glow} cx="0.26" cy="0.04" r="0.85">
          <stop offset="0" stopColor="#7dd3fc" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="#6366f1" stopOpacity="0.08" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={rim} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="0.5" stopColor="#6366f1" stopOpacity="0.75" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id={stroke} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="0.52" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>

      <rect width="48" height="48" rx="13.5" fill={`url(#${tile})`} />
      <rect width="48" height="48" rx="13.5" fill={`url(#${glow})`} />
      <rect
        x="0.75"
        y="0.75"
        width="46.5"
        height="46.5"
        rx="12.9"
        fill="none"
        stroke={`url(#${rim})`}
        strokeWidth="1.5"
      />

      <g transform="translate(0 0.6)" fill="none" stroke="#000" strokeOpacity="0.45" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.2 10.6 10.4 24l7.8 13.4" />
        <path d="M29.8 10.6 37.6 24l-7.8 13.4" />
      </g>
      <g fill="none" stroke={`url(#${stroke})`} strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.2 10.6 10.4 24l7.8 13.4" />
        <path d="M29.8 10.6 37.6 24l-7.8 13.4" />
      </g>

      <circle cx="24" cy="21.6" r="3" fill="#f2fffe" />
      <path
        d="M22.55 23.7h2.9l1.05 6.6a1.12 1.12 0 0 1-1.11 1.3h-2.78a1.12 1.12 0 0 1-1.11-1.3Z"
        fill="#f2fffe"
      />
    </svg>
  )
}
