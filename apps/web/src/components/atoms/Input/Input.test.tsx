import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('renders and accepts typing', async () => {
    const onChange = vi.fn()
    render(<Input aria-label="Usuário" onChange={onChange} />)
    const input = screen.getByRole('textbox', { name: 'Usuário' })
    await userEvent.type(input, 'abc')
    expect(input).toHaveValue('abc')
    expect(onChange).toHaveBeenCalledTimes(3)
  })

  it('marks itself invalid', () => {
    render(<Input aria-label="Usuário" invalid />)
    expect(screen.getByRole('textbox', { name: 'Usuário' })).toBeInvalid()
  })

  it('is not invalid by default', () => {
    render(<Input aria-label="Usuário" />)
    expect(screen.getByRole('textbox', { name: 'Usuário' })).toBeValid()
  })
})
