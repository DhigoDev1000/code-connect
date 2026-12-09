import { Icon, type IconName } from '../../atoms/Icon'
import { Text } from '../../atoms/Text'
import { TextLink } from '../../atoms/TextLink'

export interface AuthFooterProps {
  text: string
  linkLabel: string
  to: string
  icon?: IconName
}

export function AuthFooter({ text, linkLabel, to, icon }: AuthFooterProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <Text>{text}</Text>
      <TextLink to={to} variant="accent" icon={icon && <Icon name={icon} size="md" />}>
        {linkLabel}
      </TextLink>
    </div>
  )
}
