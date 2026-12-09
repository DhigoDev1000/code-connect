import { Divider } from '../../atoms/Divider'
import { SocialButton } from '../../atoms/SocialButton'

export interface SocialProvider {
  id: string
  label: string
  icon: string
}

export interface SocialLoginProps {
  providers: SocialProvider[]
  onSelect: (providerId: string) => void
  label?: string
}

export function SocialLogin({
  providers,
  onSelect,
  label = 'ou entre com outras contas',
}: SocialLoginProps) {
  return (
    <div className="flex flex-col gap-3">
      <Divider label={label} />
      <ul className="flex justify-center gap-4">
        {providers.map((provider) => (
          <li key={provider.id}>
            <SocialButton
              icon={provider.icon}
              label={provider.label}
              onClick={() => onSelect(provider.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
