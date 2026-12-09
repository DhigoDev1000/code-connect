import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LoginPage } from './LoginPage'

function renderPage() {
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  )
}

describe('LoginPage', () => {
  it('renders the banner and the login form', () => {
    renderPage()
    expect(screen.getByRole('img', { name: /mulher sorrindo/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  })

  it('shows required errors when submitted empty', async () => {
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(screen.getByLabelText('Email ou usuário')).toHaveAccessibleDescription(
      'Informe seu email ou usuário',
    )
    expect(screen.getByLabelText('Senha')).toHaveAccessibleDescription('Informe sua senha')
  })

  it('clears the error of a field once the user types in it', async () => {
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    expect(screen.getByLabelText('Senha')).toBeValid()
    expect(screen.getByLabelText('Email ou usuário')).toBeInvalid()
  })

  it('submits without errors when filled', async () => {
    renderPage()
    await userEvent.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(screen.getByLabelText('Email ou usuário')).toBeValid()
    expect(screen.getByLabelText('Senha')).toBeValid()
    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeChecked()
  })
})
