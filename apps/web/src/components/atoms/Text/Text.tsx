import type { ReactNode } from 'react'

type TextTone = 'default' | 'muted'
type TextSize = 'sm' | 'md' | 'lg'

const toneClasses: Record<TextTone, string> = {
  default: 'text-text',
  muted: 'text-muted',
}

const sizeClasses: Record<TextSize, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl',
}

export interface TextProps {
  tone?: TextTone
  size?: TextSize
  children: ReactNode
}

export function Text({ tone = 'default', size = 'md', children }: TextProps) {
  return <p className={`${toneClasses[tone]} ${sizeClasses[size]}`}>{children}</p>
}
