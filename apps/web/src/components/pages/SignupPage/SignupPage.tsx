import bannerLogin from '../../../assets/banner-login.png'
import { Heading } from '../../atoms/Heading'
import { Text } from '../../atoms/Text'
import { AuthFooter } from '../../molecules/AuthFooter'
import { AuthTemplate } from '../../templates/AuthTemplate'

// Placeholder: o cadastro terá banner e formulário próprios (organism SignupForm).
export function SignupPage() {
  return (
    <AuthTemplate
      banner={{
        src: bannerLogin,
        alt: 'Mulher sorrindo diante de um computador, cercada por telas com código',
      }}
    >
      <div className="flex flex-col gap-8">
        <Heading>Cadastro</Heading>
        <Text size="lg">Em breve.</Text>
        <AuthFooter text="Já tem conta?" linkLabel="Faça seu login!" to="/login" />
      </div>
    </AuthTemplate>
  )
}
