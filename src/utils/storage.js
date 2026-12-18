// Small wrapper around localStorage so the rest of the app never touches it directly.
const STORAGE_KEY = 'daily-learning-entries'

export function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

// Returns today's date as YYYY-MM-DD (local time).
export function todayString(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Sums the minutes of all entries logged on the given date.
export function totalMinutesForDate(entries, date) {
  return entries
    .filter((entry) => entry.date === date)
    .reduce((sum, entry) => sum + entry.minutes, 0)
}

// Sums minutes for the 7 days ending on (and including) `today`.
export function totalMinutesLastWeek(entries, today = new Date()) {
  const dates = new Set()
  for (let i = 0; i < 7; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    dates.add(todayString(d))
  }
  return entries
    .filter((entry) => dates.has(entry.date))
    .reduce((sum, entry) => sum + entry.minutes, 0)
}

// Counts consecutive days with at least one entry, ending today.
// If nothing is logged today yet, the streak still counts up to yesterday.
export function currentStreak(entries, today = new Date()) {
  const days = new Set(entries.map((entry) => entry.date))
  const cursor = new Date(today)
  if (!days.has(todayString(cursor))) cursor.setDate(cursor.getDate() - 1)

  let streak = 0
  while (days.has(todayString(cursor))) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

// "90" -> "1h 30m", "45" -> "45m"
export function formatMinutes(total) {
  const h = Math.floor(total / 60)
  const m = total % 60
  if (h === 0) return `${m}m`
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}
