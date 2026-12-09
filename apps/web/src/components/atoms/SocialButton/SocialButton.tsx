export interface SocialButtonProps {
  /** Image that already shows the provider's logo and name. */
  icon: string
  label: string
  onClick: () => void
}

export function SocialButton({ icon, label, onClick }: SocialButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded p-1 transition hover:brightness-125 focus-visible:outline-2 focus-visible:outline-primary"
    >
      <img src={icon} alt={label} className="h-14 w-auto" />
    </button>
  )
}
