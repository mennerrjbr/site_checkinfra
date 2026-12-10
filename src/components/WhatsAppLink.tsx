import type { ReactNode } from "react"

type WhatsAppLinkProps = {
  href: string
  children: ReactNode
  className?: string
  inert?: boolean
}

export function WhatsAppLink({ href, children, className, inert }: WhatsAppLinkProps) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      inert={inert ? true : undefined}
    >
      {children}
      <span className="sr-only"> (abre o WhatsApp)</span>
    </a>
  )
}
