import { Button } from 'primereact/button'

const STATUSES = ['Accepted', 'Rejected', 'In review']

export default function StatusButtons({ candidate, onStatusUpdate, onViewCv }) {
  if (!candidate) return null

  return (
    <div className="status-buttons">
      {STATUSES.map((s) => (
        <Button
          key={s}
          label={s}
          size="small"
          className={`p-button-${s === 'Accepted' ? 'success' : s === 'Rejected' ? 'danger' : 'help'} p-mr-1`}
          onClick={() => onStatusUpdate(candidate.id, s)}
          disabled={candidate.status === s}
        />
      ))}
      <Button
        label="CV"
        size="small"
        className="p-button-info p-ml-1"
        onClick={() => onViewCv(candidate)}
      />
    </div>
  )
}
