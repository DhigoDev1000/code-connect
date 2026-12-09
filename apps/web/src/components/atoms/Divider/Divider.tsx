export interface DividerProps {
  label?: string
}

export function Divider({ label }: DividerProps) {
  return (
    <div role="separator" aria-label={label} className="flex items-center gap-4 text-text">
      <span aria-hidden="true" className="h-px flex-1 bg-text" />
      {label && <span aria-hidden="true">{label}</span>}
      {label && <span aria-hidden="true" className="h-px flex-1 bg-text" />}
    </div>
  )
}
