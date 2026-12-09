import type { InputHTMLAttributes } from 'react'

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  invalid?: boolean
}

export function Input({ invalid = false, type = 'text', ...rest }: InputProps) {
  return (
    <input
      type={type}
      aria-invalid={invalid || undefined}
      className={`w-full rounded bg-field px-4 py-2 text-surface placeholder:text-surface/70 focus:outline-2 focus:outline-primary ${invalid ? 'outline-2 outline-red-400' : ''}`}
      {...rest}
    />
  )
}
