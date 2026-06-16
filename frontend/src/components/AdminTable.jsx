import { useState, useEffect, useRef } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Toast } from 'primereact/toast'
import StatusButtons from './StatusButtons'
import CvModal from './CvModal'
import { listCandidates } from '../services/api'

const ENGLISH_LABELS = { 0: 'A1', 1: 'A2', 2: 'B1', 3: 'B2', 4: 'C1', 5: 'C2' }

function englishLevelBody(candidate) {
  const level = candidate.english_level
  const label = ENGLISH_LABELS[level] || level
  let className = 'level-low'
  if (level >= 3) className = 'level-high'
  else if (level === 2) className = 'level-mid'
  return <span className={className}>{label}</span>
}

function statusBody(candidate, onStatusUpdate, onViewCv) {
  return (
    <StatusButtons
      candidate={candidate}
      onStatusUpdate={onStatusUpdate}
      onViewCv={onViewCv}
    />
  )
}

export default function AdminTable() {
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [cvCandidate, setCvCandidate] = useState(null)
  const toast = useRef(null)

  const loadCandidates = async () => {
    listCandidates()
      .then((data)=> {
        setCandidates(data)
      }).catch((err) => {
        toast.current.show({ severity: 'error', summary: 'Error', detail: `Failed to load candidates, error details: ${err}` })
      }).finally(() => {
        setLoading(false)
      })
  }

  useEffect(() => { loadCandidates() }, [])

  const handleStatusUpdate = async (id, newStatus) => {
    const { updateStatus } = await import('../services/api')
    try {
      await updateStatus(id, newStatus)
      toast.current.show({ severity: 'success', summary: 'Success', detail: `Status updated to ${newStatus}` })
      loadCandidates()
    } catch {
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Failed to update status' })
    }
  }

  return (
    <div className="admin-container">
      <Toast ref={toast} />
      <h1 className="admin-title">Candidates</h1>
      <DataTable value={candidates} loading={loading} emptyMessage="No candidates found" responsiveLayout="scroll">
        <Column field="name" header="Name" />
        <Column field="email" header="Email" />
        <Column field="phone" header="Phone" />
        <Column field="age" header="Age" />
        <Column field="country" header="Country" />
        <Column field="city" header="City" />
        <Column field="english_level" header="English" body={englishLevelBody} />
        <Column field="status" header="Status" />
        <Column header="Actions" body={(row) => statusBody(row, handleStatusUpdate, setCvCandidate)} />
      </DataTable>
      <CvModal candidate={cvCandidate} onHide={() => setCvCandidate(null)} />
    </div>
  )
}
