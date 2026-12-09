import { render, screen } from '@testing-library/react'
import { Divider } from './Divider'

describe('Divider', () => {
  it('renders a labelled separator', () => {
    render(<Divider label="ou entre com outras contas" />)
    expect(
      screen.getByRole('separator', { name: 'ou entre com outras contas' }),
    ).toBeInTheDocument()
  })

  it('renders without a label', () => {
    render(<Divider />)
    expect(screen.getByRole('separator')).toBeInTheDocument()
  })
})
