import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard.jsx'
import EntryList from '../components/EntryList.jsx'
import {
  currentStreak,
  formatMinutes,
  todayString,
  totalMinutesForDate,
  totalMinutesLastWeek,
} from '../utils/storage.js'

export default function Dashboard({ entries }) {
  const today = totalMinutesForDate(entries, todayString())
  const week = totalMinutesLastWeek(entries)
  const streak = currentStreak(entries)

  return (
    <>
      <h2 className="mb-4">Dashboard</h2>
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <StatCard title="Today" value={formatMinutes(today)} icon="bi-sun" color="warning" />
        </div>
        <div className="col-md-4">
          <StatCard title="Last 7 days" value={formatMinutes(week)} icon="bi-calendar-week" color="primary" />
        </div>
        <div className="col-md-4">
          <StatCard
            title="Streak"
            value={`${streak} ${streak === 1 ? 'day' : 'days'}`}
            icon="bi-fire"
            color="danger"
          />
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header d-flex justify-content-between align-items-center">
          <span className="fw-semibold">Recent entries</span>
          <Link to="/history" className="small">View all</Link>
        </div>
        <div className="card-body p-0">
          <EntryList entries={entries.slice(0, 5)} />
        </div>
      </div>
    </>
  )
}
