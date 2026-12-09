import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-surface hover:brightness-110',
}

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: ButtonVariant
  icon?: ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  icon,
  fullWidth = false,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded px-4 py-3 text-lg font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''}`}
      {...rest}
    >
      {children}
      {icon}
    </button>
  )
}
