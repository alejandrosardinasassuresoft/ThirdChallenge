import { describe, it, expect, vi, beforeEach } from 'vitest'

const mockAxiosInstance = {
  post: vi.fn(),
  get: vi.fn(),
  patch: vi.fn(),
}

vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => mockAxiosInstance),
  },
}))

const apiModule = await import('./api')

beforeEach(() => {
  vi.clearAllMocks()
})

describe('api.createCandidate', () => {
  it('sends POST and returns data', async () => {
    const mockData = { id: '1', name: 'John' }
    mockAxiosInstance.post.mockResolvedValue({ data: mockData })

    const result = await apiModule.createCandidate({ name: 'John' })
    expect(result).toEqual(mockData)
    expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/candidates', { name: 'John' })
  })
})

describe('api.listCandidates', () => {
  it('sends GET and returns array', async () => {
    const mockData = [{ id: '1' }]
    mockAxiosInstance.get.mockResolvedValue({ data: mockData })

    const result = await apiModule.listCandidates()
    expect(result).toEqual(mockData)
    expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/candidates')
  })
})

describe('api.getCandidate', () => {
  it('sends GET with id and returns candidate', async () => {
    const mockData = { id: '1' }
    mockAxiosInstance.get.mockResolvedValue({ data: mockData })

    const result = await apiModule.getCandidate('1')
    expect(result).toEqual(mockData)
    expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/candidates/1')
  })
})

describe('api.updateStatus', () => {
  it('sends PATCH with status and returns updated candidate', async () => {
    const mockData = { id: '1', status: 'Accepted' }
    mockAxiosInstance.patch.mockResolvedValue({ data: mockData })

    const result = await apiModule.updateStatus('1', 'Accepted')
    expect(result).toEqual(mockData)
    expect(mockAxiosInstance.patch).toHaveBeenCalledWith('/api/candidates/1/status', { status: 'Accepted' })
  })
})

describe('api.uploadCv', () => {
  it('sends POST with FormData', async () => {
    const mockData = { pdf_reference: 'file.pdf' }
    mockAxiosInstance.post.mockResolvedValue({ data: mockData })

    const file = new File(['pdf'], 'test.pdf', { type: 'application/pdf' })
    const result = await apiModule.uploadCv('1', file)
    expect(result).toEqual(mockData)
    expect(mockAxiosInstance.post).toHaveBeenCalled()
    const callArg = mockAxiosInstance.post.mock.calls[0]
    expect(callArg[0]).toBe('/api/candidates/1/cv')
    expect(callArg[1] instanceof FormData).toBe(true)
  })
})
