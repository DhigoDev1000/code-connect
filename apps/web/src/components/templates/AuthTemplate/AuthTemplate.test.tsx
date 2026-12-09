import { render, screen } from '@testing-library/react'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('renders the banner and the slot content', () => {
    render(
      <AuthTemplate banner={{ src: 'banner.png', alt: 'Pessoa programando' }}>
        <h1>Conteúdo</h1>
      </AuthTemplate>,
    )
    expect(screen.getByRole('img', { name: 'Pessoa programando' })).toHaveAttribute(
      'src',
      'banner.png',
    )
    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { name: 'Conteúdo' }),
    )
  })
})
