// Table of learning entries. Pass `onDelete` to show delete buttons.
export default function EntryList({ entries, onDelete }) {
  if (entries.length === 0) {
    return <p className="text-muted text-center my-4">No entries yet. Start learning!</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>Topic</th>
            <th>Minutes</th>
            <th>Date</th>
            <th>Notes</th>
            {onDelete && <th></th>}
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td className="fw-semibold">{entry.topic}</td>
              <td>{entry.minutes}</td>
              <td>{entry.date}</td>
              <td className="text-muted">{entry.notes}</td>
              {onDelete && (
                <td className="text-end">
                  <button
                    className="btn btn-sm btn-outline-danger"
                    aria-label={`Delete ${entry.topic}`}
                    onClick={() => onDelete(entry.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
