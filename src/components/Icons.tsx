import type { ReactNode } from "react"

type IconProps = {
  className?: string
}

function Svg({ className = "ico", children }: { className?: string; children: ReactNode }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export function IconCamera({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M3 8.2 16 4.6l1.7 5-13 3.6L3 8.2Z" />
      <path d="m17.7 9.6 3.3-1v5.6l-3-.9" />
      <path d="M9 14.2V19m-3 0h6" />
    </Svg>
  )
}

export function IconAlarm({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.6 2H4.4l1.6-2Z" />
      <path d="M10 21a2 2 0 0 0 4 0" />
    </Svg>
  )
}

export function IconAccess({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      <circle cx="12" cy="15.5" r="1.3" />
    </Svg>
  )
}

export function IconWhatsApp({ className = "ico ico-fill" }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12.04 3.5A8.2 8.2 0 0 0 4.7 15.9L3.6 20.2l4.4-1.15A8.2 8.2 0 1 0 12.04 3.5Zm4.76 11.58c-.2.56-1.16 1.07-1.62 1.14-.42.06-.96.09-1.55-.1-.36-.11-.82-.26-1.41-.51-2.48-1.07-4.1-3.57-4.22-3.74-.12-.16-1-1.33-1-2.54 0-1.2.63-1.8.86-2.04.22-.25.49-.31.65-.31h.47c.15 0 .35-.06.55.42.2.49.7 1.7.76 1.82.06.13.1.27.02.44-.08.16-.12.27-.24.41-.12.15-.25.32-.36.43-.12.12-.24.24-.1.47.13.22.6.99 1.29 1.6.89.79 1.64 1.04 1.87 1.15.22.12.36.1.49-.06.13-.16.56-.65.71-.87.15-.22.3-.18.5-.11.2.06 1.28.6 1.5.71.22.11.36.16.42.25.06.1.06.55-.14 1.11Z" />
    </Svg>
  )
}

export function IconCalendar({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </Svg>
  )
}

export function IconBadge({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.3 12.3 2.6 2.6 4.8-5.2" />
    </Svg>
  )
}

export function IconBox({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </Svg>
  )
}

export function IconPin({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Svg>
  )
}

export function IconTick({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </Svg>
  )
}

export function IconArrow({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  )
}
