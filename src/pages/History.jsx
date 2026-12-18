import { useState } from 'react'
import EntryList from '../components/EntryList.jsx'

export default function History({ entries, onDelete }) {
  const [search, setSearch] = useState('')

  const filtered = entries.filter((entry) =>
    entry.topic.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <>
      <h2 className="mb-4">History</h2>
      <input
        className="form-control mb-3"
        aria-label="Search"
        placeholder="Search by topic..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="card shadow-sm">
        <div className="card-body p-0">
          <EntryList entries={filtered} onDelete={onDelete} />
        </div>
      </div>
    </>
  )
}
