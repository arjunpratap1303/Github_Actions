import { useState } from 'react'
import { Link } from 'react-router-dom'
import EntryForm from '../components/EntryForm.jsx'

export default function AddEntry({ onAdd }) {
  const [saved, setSaved] = useState(false)

  function handleAdd(entry) {
    onAdd(entry)
    setSaved(true)
  }

  return (
    <>
      <h2 className="mb-4">Add Entry</h2>
      {saved && (
        <div className="alert alert-success" role="alert">
          Entry saved! <Link to="/history">See history</Link>
        </div>
      )}
      <div className="card shadow-sm form-card">
        <div className="card-body">
          <EntryForm onAdd={handleAdd} />
        </div>
      </div>
    </>
  )
}
