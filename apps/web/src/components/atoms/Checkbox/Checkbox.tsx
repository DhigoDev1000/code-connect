import type { InputHTMLAttributes } from 'react'
import { Icon } from '../Icon'

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'type'> {
  label: string
}

export function Checkbox({ label, ...rest }: CheckboxProps) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-muted">
      <span className="relative inline-flex size-6 shrink-0 items-center justify-center text-primary">
        <input
          type="checkbox"
          className="peer absolute inset-0 cursor-pointer appearance-none rounded border border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          {...rest}
        />
        <span className="pointer-events-none hidden peer-checked:inline-flex">
          <Icon name="check" />
        </span>
      </span>
      {label}
    </label>
  )
}
