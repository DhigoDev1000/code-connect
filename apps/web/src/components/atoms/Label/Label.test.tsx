import { render, screen } from '@testing-library/react'
import { Label } from './Label'

describe('Label', () => {
  it('labels the associated control', () => {
    render(
      <>
        <Label htmlFor="name">Nome</Label>
        <input id="name" />
      </>,
    )
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
  })
})
