// One number card on the dashboard.
export default function StatCard({ title, value, icon, color = 'primary' }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body d-flex align-items-center">
        <i className={`bi ${icon} fs-1 text-${color} me-3`}></i>
        <div>
          <div className="text-muted small">{title}</div>
          <div className="fs-4 fw-bold">{value}</div>
        </div>
      </div>
    </div>
  )
}
