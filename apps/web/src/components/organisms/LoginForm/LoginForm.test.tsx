import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LoginForm, type LoginFormProps } from './LoginForm'

const providers = [
  { id: 'github', label: 'Github', icon: 'github.png' },
  { id: 'google', label: 'Gmail', icon: 'gmail.png' },
]

function renderForm(props: Partial<LoginFormProps> = {}) {
  const handlers = {
    onChange: vi.fn(),
    onSubmit: vi.fn(),
    onSocialLogin: vi.fn(),
  }
  render(
    <MemoryRouter>
      <LoginForm
        values={{ identifier: '', password: '', remember: false }}
        socialProviders={providers}
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  )
  return handlers
}

describe('LoginForm', () => {
  it('renders the fields, actions and links', () => {
    renderForm()
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })

  it('reports changes per field', async () => {
    const { onChange } = renderForm()
    await userEvent.type(screen.getByLabelText('Email ou usuário'), 'a')
    await userEvent.type(screen.getByLabelText('Senha'), 'b')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    expect(onChange).toHaveBeenCalledWith('identifier', 'a')
    expect(onChange).toHaveBeenCalledWith('password', 'b')
    expect(onChange).toHaveBeenCalledWith('remember', true)
  })

  it('calls onSubmit when the login button is clicked', async () => {
    const { onSubmit } = renderForm()
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(onSubmit).toHaveBeenCalledOnce()
  })

  it('calls onSocialLogin with the provider', async () => {
    const { onSocialLogin } = renderForm()
    await userEvent.click(screen.getByRole('button', { name: 'Github' }))
    expect(onSocialLogin).toHaveBeenCalledWith('github')
  })

  it('shows field errors', () => {
    renderForm({ errors: { identifier: 'Informe seu email ou usuário' } })
    expect(screen.getByLabelText('Email ou usuário')).toHaveAccessibleDescription(
      'Informe seu email ou usuário',
    )
    expect(screen.getByLabelText('Senha')).toBeValid()
  })
})
