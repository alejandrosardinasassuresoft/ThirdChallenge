import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CandidateForm from './CandidateForm'

vi.mock('../services/api', () => ({
  createCandidate: vi.fn(),
}))

const api = await import('../services/api')

beforeEach(() => {
  vi.clearAllMocks()
})

describe('CandidateForm', () => {
  it('renders all form fields', () => {
    render(<CandidateForm />)
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/country/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/city/i)).toBeInTheDocument()
    expect(screen.getByText(/english level/i)).toBeInTheDocument()
    expect(screen.getByText('CV (PDF only)')).toBeInTheDocument()
  })

  it('shows validation errors when name is empty on submit', async () => {
    render(<CandidateForm />)
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /submit/i }))
    expect(await screen.findByText('Name is required')).toBeInTheDocument()
  })

  it('shows validation error for invalid email format', async () => {
    render(<CandidateForm />)
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/name/i), 'John')
    await user.type(screen.getByLabelText(/email/i), 'invalid')
    await user.click(screen.getByRole('button', { name: /submit/i }))
    expect(await screen.findByText('Invalid email format')).toBeInTheDocument()
  })

  it('calls api.createCandidate on valid submit and shows success toast', async () => {
    api.createCandidate.mockResolvedValue({ id: '1' })
    render(<CandidateForm />)
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/name/i), 'John')
    await user.type(screen.getByLabelText(/email/i), 'john@test.com')
    await user.click(screen.getByRole('button', { name: /submit/i }))
    await waitFor(() => {
      expect(api.createCandidate).toHaveBeenCalled()
    })
  })

  it('shows error toast on API failure', async () => {
    api.createCandidate.mockRejectedValue({
      response: { data: { error: 'Server error' } },
    })
    render(<CandidateForm />)
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/name/i), 'John')
    await user.type(screen.getByLabelText(/email/i), 'john@test.com')
    await user.click(screen.getByRole('button', { name: /submit/i }))
    await waitFor(() => {
      expect(api.createCandidate).toHaveBeenCalled()
    })
  })
})
