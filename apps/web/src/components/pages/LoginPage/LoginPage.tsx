import { useState } from 'react'
import bannerLogin from '../../../assets/banner-login.png'
import githubIcon from '../../../assets/social/github.png'
import gmailIcon from '../../../assets/social/gmail.png'
import type { SocialProvider } from '../../molecules/SocialLogin'
import {
  LoginForm,
  type LoginErrors,
  type LoginField,
  type LoginValues,
} from '../../organisms/LoginForm'
import { AuthTemplate } from '../../templates/AuthTemplate'

const socialProviders: SocialProvider[] = [
  { id: 'github', label: 'Github', icon: githubIcon },
  { id: 'google', label: 'Gmail', icon: gmailIcon },
]

const initialValues: LoginValues = { identifier: '', password: '', remember: false }

function validate(values: LoginValues): LoginErrors {
  const errors: LoginErrors = {}
  if (!values.identifier.trim()) errors.identifier = 'Informe seu email ou usuário'
  if (!values.password) errors.password = 'Informe sua senha'
  return errors
}

export function LoginPage() {
  const [values, setValues] = useState<LoginValues>(initialValues)
  const [errors, setErrors] = useState<LoginErrors>({})

  const handleChange = <F extends LoginField>(field: F, value: LoginValues[F]) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = () => {
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    // TODO: autenticar via apps/api quando o endpoint existir.
  }

  const handleSocialLogin = (_providerId: string) => {
    // TODO: iniciar o fluxo OAuth do provedor.
  }

  return (
    <AuthTemplate
      banner={{
        src: bannerLogin,
        alt: 'Mulher sorrindo diante de um computador, cercada por telas com código',
      }}
    >
      <LoginForm
        values={values}
        errors={errors}
        socialProviders={socialProviders}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onSocialLogin={handleSocialLogin}
      />
    </AuthTemplate>
  )
}
