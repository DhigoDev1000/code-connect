import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('renders with its label', () => {
    render(<Checkbox label="Lembrar-me" />)
    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).not.toBeChecked()
  })

  it('toggles when clicked', async () => {
    const onChange = vi.fn()
    render(<Checkbox label="Lembrar-me" onChange={onChange} />)
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    expect(onChange).toHaveBeenCalledOnce()
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('shows the checked state', () => {
    render(<Checkbox label="Lembrar-me" checked readOnly />)
    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeChecked()
  })
})
