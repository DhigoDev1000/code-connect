import { render, screen } from '@testing-library/react'
import { Icon } from './Icon'

describe('Icon', () => {
  it('is exposed as an image when labelled', () => {
    render(<Icon name="clipboard" label="Cadastro" />)
    expect(screen.getByRole('img', { name: 'Cadastro' })).toBeInTheDocument()
  })

  it('is hidden from assistive tech when decorative', () => {
    render(<Icon name="arrow-right" />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
