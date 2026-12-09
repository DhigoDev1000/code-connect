import type { ReactNode } from 'react'
import { Link } from 'react-router'

type TextLinkVariant = 'underline' | 'accent'

const variantClasses: Record<TextLinkVariant, string> = {
  underline: 'text-text underline hover:text-primary',
  accent: 'text-xl text-primary hover:underline',
}

export interface TextLinkProps {
  to: string
  variant?: TextLinkVariant
  icon?: ReactNode
  children: ReactNode
}

export function TextLink({ to, variant = 'underline', icon, children }: TextLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-primary ${variantClasses[variant]}`}
    >
      {children}
      {icon}
    </Link>
  )
}
