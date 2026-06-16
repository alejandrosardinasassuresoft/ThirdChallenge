import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || ''

const api = axios.create({ baseURL })

export function createCandidate(data) {
  return api.post('/api/candidates', data).then((r) => r.data)
}

export function listCandidates() {
  return api.get('/api/candidates').then((r) => r.data)
}

export function getCandidate(id) {
  return api.get(`/api/candidates/${id}`).then((r) => r.data)
}

export function updateStatus(id, status) {
  return api.patch(`/api/candidates/${id}/status`, { status }).then((r) => r.data)
}

export function uploadCv(id, file) {
  const fd = new FormData()
  fd.append('cv', file)
  return api.post(`/api/candidates/${id}/cv`, fd).then((r) => r.data)
}

export default api
