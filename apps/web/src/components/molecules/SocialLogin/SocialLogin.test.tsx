import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialLogin } from './SocialLogin'

const providers = [
  { id: 'github', label: 'Github', icon: 'github.png' },
  { id: 'google', label: 'Gmail', icon: 'gmail.png' },
]

describe('SocialLogin', () => {
  it('renders one button per provider and the divider', () => {
    render(<SocialLogin providers={providers} onSelect={() => {}} />)
    expect(screen.getByRole('separator', { name: 'ou entre com outras contas' })).toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })

  it('calls onSelect with the provider id', async () => {
    const onSelect = vi.fn()
    render(<SocialLogin providers={providers} onSelect={onSelect} />)
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onSelect).toHaveBeenCalledWith('google')
  })

  it('renders no buttons when there are no providers', () => {
    render(<SocialLogin providers={[]} onSelect={() => {}} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
