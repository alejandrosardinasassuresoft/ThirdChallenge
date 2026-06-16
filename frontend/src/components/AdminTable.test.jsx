import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AdminTable from './AdminTable'

vi.mock('../services/api', () => ({
  listCandidates: vi.fn(),
}))

const api = await import('../services/api')

beforeEach(() => {
  vi.clearAllMocks()
})

const mockCandidates = [
  { id: '1', name: 'Alice', email: 'alice@test.com', phone: '123', age: '25', country: 'US', city: 'NY', english_level: 3, status: 'In review', pdf_reference: '' },
  { id: '2', name: 'Bob', email: 'bob@test.com', phone: '456', age: '30', country: 'UK', city: 'London', english_level: 2, status: 'Accepted', pdf_reference: 'cv.pdf' },
  { id: '3', name: 'Charlie', email: 'charlie@test.com', phone: '789', age: '35', country: 'CA', city: 'Toronto', english_level: 0, status: 'Rejected', pdf_reference: '' },
]

describe('AdminTable', () => {
  it('fetches and renders candidates in table on mount', async () => {
    api.listCandidates.mockResolvedValue(mockCandidates)
    render(<AdminTable />)
    await waitFor(() => {
      expect(screen.getByText('Alice')).toBeInTheDocument()
      expect(screen.getByText('Bob')).toBeInTheDocument()
      expect(screen.getByText('Charlie')).toBeInTheDocument()
    })
  })

  it('displays empty message when no candidates', async () => {
    api.listCandidates.mockResolvedValue([])
    render(<AdminTable />)
    expect(await screen.findByText('No candidates found')).toBeInTheDocument()
  })

  it('highlights B2+ english level in green', async () => {
    api.listCandidates.mockResolvedValue(mockCandidates)
    render(<AdminTable />)
    await waitFor(() => {
      const aliceLevel = screen.getByText('B2')
      expect(aliceLevel.className).toContain('level-high')
    })
  })

  it('highlights B1 english level in yellow', async () => {
    api.listCandidates.mockResolvedValue(mockCandidates)
    render(<AdminTable />)
    await waitFor(() => {
      const bobLevel = screen.getByText('B1')
      expect(bobLevel.className).toContain('level-mid')
    })
  })

  it('highlights lower english level in red', async () => {
    api.listCandidates.mockResolvedValue(mockCandidates)
    render(<AdminTable />)
    await waitFor(() => {
      const charlieLevel = screen.getByText('A1')
      expect(charlieLevel.className).toContain('level-low')
    })
  })
})
