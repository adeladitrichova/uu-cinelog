import { NavLink, Outlet } from 'react-router-dom'

function IconHome() {
  return (
    <svg className="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconFilm() {
  return (
    <svg className="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 5v14M17 5v14M3 10h18M3 14h18" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function IconList() {
  return (
    <svg className="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconUser() {
  return (
    <svg className="user-avatar" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M5 20c.8-4 4.2-6 7-6s6.2 2 7 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="top-nav">
        <NavLink to="/" className="brand" end>
          CINELOG
        </NavLink>
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" className="nav-link" end>
            <IconHome />
            Home
          </NavLink>
        </nav>
      </header>
      <main className="main-area">
        <Outlet />
      </main>
    </div>
  )
}
