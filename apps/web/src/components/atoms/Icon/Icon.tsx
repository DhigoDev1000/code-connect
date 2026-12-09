import type { ReactNode } from 'react'

export type IconName = 'arrow-right' | 'check' | 'clipboard'

const paths: Record<IconName, ReactNode> = {
  'arrow-right': (
    <path
      d="M5 12h14M13 6l6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  check: (
    <path
      d="M5 12.5l4.5 4.5L19 7.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  clipboard: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M9 2h6a1 1 0 0 1 1 1v1h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V3a1 1 0 0 1 1-1Zm0 2v2h6V4H9Zm-1 6v2h8v-2H8Zm0 4v2h8v-2H8Z"
    />
  ),
}

type IconSize = 'sm' | 'md'

const sizeClasses: Record<IconSize, string> = {
  sm: 'size-4',
  md: 'size-6',
}

export interface IconProps {
  name: IconName
  size?: IconSize
  /** Accessible name. Without it the icon is decorative and hidden from assistive tech. */
  label?: string
}

export function Icon({ name, size = 'sm', label }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${sizeClasses[size]}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {paths[name]}
    </svg>
  )
}
