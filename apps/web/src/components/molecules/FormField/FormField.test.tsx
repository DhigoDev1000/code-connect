import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormField } from './FormField'

describe('FormField', () => {
  it('associates the label with the input', () => {
    render(<FormField label="Email ou usuário" />)
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
  })

  it('forwards typing to onChange', async () => {
    const onChange = vi.fn()
    render(<FormField label="Senha" type="password" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText('Senha'), '123')
    expect(onChange).toHaveBeenCalledTimes(3)
  })

  it('shows the error and marks the input invalid', () => {
    render(<FormField label="Senha" error="Informe sua senha" />)
    const input = screen.getByLabelText('Senha')
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription('Informe sua senha')
  })

  it('has no description without an error', () => {
    render(<FormField label="Senha" />)
    expect(screen.getByLabelText('Senha')).not.toHaveAccessibleDescription()
  })
})
