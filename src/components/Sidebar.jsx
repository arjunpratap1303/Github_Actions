import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard', icon: 'bi-speedometer2' },
  { to: '/add', label: 'Add Entry', icon: 'bi-plus-circle' },
  { to: '/history', label: 'History', icon: 'bi-clock-history' },
  { to: '/about', label: 'About', icon: 'bi-info-circle' },
]

// Dark sidebar on desktop; collapses behind a hamburger button on mobile.
export default function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="brand">
          <i className="bi bi-journal-bookmark-fill me-2"></i>
          Learning Tracker
        </span>
        <button
          className="btn btn-outline-light btn-sm d-md-none"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <i className="bi bi-list"></i>
        </button>
      </div>
      <nav className={`nav flex-column ${open ? '' : 'd-none'} d-md-flex`}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className="nav-link sidebar-link"
            onClick={() => setOpen(false)}
          >
            <i className={`bi ${link.icon} me-2`}></i>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
