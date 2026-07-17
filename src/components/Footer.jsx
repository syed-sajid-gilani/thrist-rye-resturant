import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo" style={{ marginBottom: 14 }}>
              <span className="mark">T&amp;R</span>
              Thistle &amp; Rye
            </div>
            <p>A modern American bistro serving seasonal plates and craft cocktails, downtown since 2016.</p>
          </div>
          <div>
            <h4>Visit</h4>
            <ul>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/events">Private Events</Link></li>
              <li><Link to="/contact">Reservations</Link></li>
              <li><Link to="/contact">Directions</Link></li>
            </ul>
          </div>
          <div>
            <h4>About</h4>
            <ul>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/about">The Team</Link></li>
              <li><Link to="/contact">Careers</Link></li>
              <li><Link to="/contact">Press</Link></li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/contact">Gift Cards</Link></li>
              <li><Link to="/events">Book an Event</Link></li>
              <li><Link to="/contact">FAQ</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Thistle &amp; Rye. All rights reserved.</span>
          <span>Open nightly &middot; Reservations recommended</span>
        </div>
      </div>
    </footer>
  )
}
