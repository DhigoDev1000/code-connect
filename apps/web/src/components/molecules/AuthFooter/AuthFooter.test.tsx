import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AuthFooter } from './AuthFooter'

describe('AuthFooter', () => {
  it('renders the text and the link', () => {
    render(
      <MemoryRouter>
        <AuthFooter
          text="Ainda não tem conta?"
          linkLabel="Crie seu cadastro!"
          to="/cadastro"
          icon="clipboard"
        />
      </MemoryRouter>,
    )
    expect(screen.getByRole('paragraph')).toHaveTextContent('Ainda não tem conta?')
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })
})
