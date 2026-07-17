import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useReservation } from '../context/ReservationContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/events', label: 'Private Events' },
  { to: '/about', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { open } = useReservation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap">
        <NavLink to="/" className="logo" onClick={() => setMobileOpen(false)}>
          <span className="mark">T&amp;R</span>
          Thistle &amp; Rye
        </NavLink>

        <nav className="nav-links">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <NavLink to="/menu" className="btn btn-outline-dark">View Menu</NavLink>
          <button className="btn btn-gold" onClick={open}>Reserve a Table</button>
          <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMobileOpen((v) => !v)}>
            <span></span>
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setMobileOpen(false)}>
            {l.label}
          </NavLink>
        ))}
        <button onClick={() => { open(); setMobileOpen(false) }}>Reserve a Table</button>
      </nav>
    </header>
  )
}
