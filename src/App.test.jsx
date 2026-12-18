import { render, screen, fireEvent, within } from '@testing-library/react'
import { HashRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App.jsx'
import {
  currentStreak,
  formatMinutes,
  todayString,
  totalMinutesForDate,
  totalMinutesLastWeek,
} from './utils/storage.js'

function renderApp() {
  return render(
    <HashRouter>
      <App />
    </HashRouter>,
  )
}

function addEntry(topic, minutes) {
  fireEvent.click(screen.getByRole('link', { name: /Add Entry/i }))
  fireEvent.change(screen.getByLabelText('Topic'), { target: { value: topic } })
  fireEvent.change(screen.getByLabelText('Minutes'), { target: { value: minutes } })
  fireEvent.click(screen.getByRole('button', { name: /Add Entry/i }))
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    window.location.hash = '#/'
  })

  it('shows the dashboard with sidebar links', () => {
    renderApp()
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
    for (const name of ['Dashboard', 'Add Entry', 'History', 'About']) {
      expect(screen.getByRole('link', { name })).toBeInTheDocument()
    }
    expect(screen.getByText(/No entries yet/i)).toBeInTheDocument()
  })

  it('navigates to the About page', () => {
    renderApp()
    fireEvent.click(screen.getByRole('link', { name: 'About' }))
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument()
  })

  it('adds an entry and shows it in history', () => {
    renderApp()
    addEntry('GitHub Actions', '30')
    expect(screen.getByText(/Entry saved/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'History' }))
    expect(screen.getByText('GitHub Actions')).toBeInTheDocument()
  })

  it('filters history by search and deletes an entry', () => {
    renderApp()
    addEntry('React', '15')
    addEntry('Docker', '20')
    fireEvent.click(screen.getByRole('link', { name: 'History' }))

    fireEvent.change(screen.getByLabelText('Search'), { target: { value: 'dock' } })
    expect(screen.queryByText('React')).not.toBeInTheDocument()
    const row = screen.getByText('Docker').closest('tr')

    fireEvent.click(within(row).getByLabelText('Delete Docker'))
    expect(screen.queryByText('Docker')).not.toBeInTheDocument()
  })
})

describe('storage utils', () => {
  const today = new Date(2026, 0, 10)

  it('formats a date as YYYY-MM-DD', () => {
    expect(todayString(new Date(2026, 0, 5))).toBe('2026-01-05')
  })

  it('sums minutes only for the given date', () => {
    const entries = [
      { date: '2026-01-05', minutes: 20 },
      { date: '2026-01-05', minutes: 10 },
      { date: '2026-01-04', minutes: 99 },
    ]
    expect(totalMinutesForDate(entries, '2026-01-05')).toBe(30)
  })

  it('sums the last 7 days only', () => {
    const entries = [
      { date: '2026-01-10', minutes: 10 },
      { date: '2026-01-04', minutes: 20 }, // 6 days ago: counted
      { date: '2026-01-03', minutes: 99 }, // 7 days ago: not counted
    ]
    expect(totalMinutesLastWeek(entries, today)).toBe(30)
  })

  it('counts a streak of consecutive days', () => {
    const entries = [
      { date: '2026-01-10', minutes: 5 },
      { date: '2026-01-09', minutes: 5 },
      { date: '2026-01-08', minutes: 5 },
      { date: '2026-01-06', minutes: 5 },
    ]
    expect(currentStreak(entries, today)).toBe(3)
  })

  it('keeps the streak alive if today is empty but yesterday is logged', () => {
    const entries = [{ date: '2026-01-09', minutes: 5 }]
    expect(currentStreak(entries, today)).toBe(1)
  })

  it('returns 0 streak with no recent entries', () => {
    expect(currentStreak([], today)).toBe(0)
  })

  it('formats minutes as hours and minutes', () => {
    expect(formatMinutes(45)).toBe('45m')
    expect(formatMinutes(90)).toBe('1h 30m')
    expect(formatMinutes(120)).toBe('2h')
  })
})
