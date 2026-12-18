import { useState } from 'react'

// Form to add a new learning entry.
export default function EntryForm({ onAdd }) {
  const [topic, setTopic] = useState('')
  const [minutes, setMinutes] = useState('')
  const [notes, setNotes] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const mins = Number(minutes)
    if (!topic.trim() || !mins || mins <= 0) return

    onAdd({ topic: topic.trim(), minutes: mins, notes: notes.trim() })
    setTopic('')
    setMinutes('')
    setNotes('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label" htmlFor="topic">Topic</label>
        <input
          id="topic"
          className="form-control"
          placeholder="What did you learn? (e.g. GitHub Actions)"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="minutes">Minutes</label>
        <input
          id="minutes"
          className="form-control"
          type="number"
          min="1"
          placeholder="30"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="notes">Notes (optional)</label>
        <textarea
          id="notes"
          className="form-control"
          rows="3"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">
        <i className="bi bi-plus-lg me-1"></i>Add Entry
      </button>
    </form>
  )
}
