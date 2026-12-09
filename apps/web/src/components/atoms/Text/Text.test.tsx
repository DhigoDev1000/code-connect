import { render, screen } from '@testing-library/react'
import { Text } from './Text'

describe('Text', () => {
  it('renders a paragraph with its content', () => {
    render(<Text>Boas-vindas!</Text>)
    expect(screen.getByRole('paragraph')).toHaveTextContent('Boas-vindas!')
  })

  it('renders the muted tone', () => {
    render(<Text tone="muted">Secundário</Text>)
    expect(screen.getByRole('paragraph')).toHaveTextContent('Secundário')
  })
})
