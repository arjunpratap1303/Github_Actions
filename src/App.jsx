import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AddEntry from './pages/AddEntry.jsx'
import History from './pages/History.jsx'
import About from './pages/About.jsx'
import { loadEntries, saveEntries, todayString } from './utils/storage.js'

export default function App() {
  const [entries, setEntries] = useState(loadEntries)

  // Persist entries every time they change.
  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  function addEntry({ topic, minutes, notes }) {
    const newEntry = { id: Date.now(), topic, minutes, notes, date: todayString() }
    setEntries((prev) => [newEntry, ...prev])
  }

  function deleteEntry(id) {
    setEntries((prev) => prev.filter((entry) => entry.id !== id))
  }

  return (
    <div className="layout">
      <Sidebar />
      <main className="content container-fluid p-4">
        <Routes>
          <Route path="/" element={<Dashboard entries={entries} />} />
          <Route path="/add" element={<AddEntry onAdd={addEntry} />} />
          <Route
            path="/history"
            element={<History entries={entries} onDelete={deleteEntry} />}
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  )
}
