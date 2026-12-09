import type { FormEvent } from 'react'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Heading } from '../../atoms/Heading'
import { Icon } from '../../atoms/Icon'
import { Text } from '../../atoms/Text'
import { TextLink } from '../../atoms/TextLink'
import { AuthFooter } from '../../molecules/AuthFooter'
import { FormField } from '../../molecules/FormField'
import { SocialLogin, type SocialProvider } from '../../molecules/SocialLogin'

export interface LoginValues {
  identifier: string
  password: string
  remember: boolean
}

export type LoginField = keyof LoginValues

export type LoginErrors = Partial<Record<'identifier' | 'password', string>>

export interface LoginFormProps {
  values: LoginValues
  errors?: LoginErrors
  socialProviders: SocialProvider[]
  onChange: <F extends LoginField>(field: F, value: LoginValues[F]) => void
  onSubmit: () => void
  onSocialLogin: (providerId: string) => void
}

export function LoginForm({
  values,
  errors = {},
  socialProviders,
  onChange,
  onSubmit,
  onSocialLogin,
}: LoginFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-8">
        <Heading>Login</Heading>
        <Text size="lg">Boas-vindas! Faça seu login.</Text>
      </header>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField
          label="Email ou usuário"
          name="identifier"
          placeholder="usuario123"
          autoComplete="username"
          value={values.identifier}
          error={errors.identifier}
          onChange={(event) => onChange('identifier', event.target.value)}
        />
        <div className="flex flex-col gap-2">
          <FormField
            label="Senha"
            name="password"
            type="password"
            placeholder="******"
            autoComplete="current-password"
            value={values.password}
            error={errors.password}
            onChange={(event) => onChange('password', event.target.value)}
          />
          <div className="flex items-center justify-between">
            <Checkbox
              label="Lembrar-me"
              name="remember"
              checked={values.remember}
              onChange={(event) => onChange('remember', event.target.checked)}
            />
            <TextLink to="/recuperar-senha">Esqueci a senha</TextLink>
          </div>
        </div>
        <div className="mt-4">
          <Button type="submit" fullWidth icon={<Icon name="arrow-right" />}>
            Login
          </Button>
        </div>
      </form>

      <SocialLogin providers={socialProviders} onSelect={onSocialLogin} />

      <AuthFooter
        text="Ainda não tem conta?"
        linkLabel="Crie seu cadastro!"
        to="/cadastro"
        icon="clipboard"
      />
    </div>
  )
}
