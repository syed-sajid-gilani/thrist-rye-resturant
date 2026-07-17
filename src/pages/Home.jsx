import { Link } from 'react-router-dom'
import { menu } from '../data/menu.js'
import DishCard from '../components/DishCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Ticker from '../components/Ticker.jsx'
import { useReservation } from '../context/ReservationContext.jsx'

export default function Home() {
  const signatures = menu.filter((d) => d.signature)
  const { open } = useReservation()

  return (
    <>
      <section className="hero">
        <span className="hero-orb gold" />
        <span className="hero-orb wine" />
        <div className="wrap">
          <div>
            <span className="eyebrow">Downtown &middot; Est. 2016</span>
            <h1>Seasonal plates.<br /><em>Unhurried</em> evenings.</h1>
            <p className="hero-lede">
              Thistle &amp; Rye is a small kitchen built around what's in season — dry-aged
              steaks, wood-fired vegetables, and a cocktail list that changes with the
              produce delivery.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-gold" onClick={open}>Reserve a Table</button>
              <Link to="/menu" className="btn btn-outline-dark">View Menu</Link>
            </div>
            <div className="hero-meta">
              <span><strong>Tue–Sun</strong> &middot; 5pm–11pm</span>
              <span><strong>210</strong> Foundry Row</span>
              <span><strong>$$$</strong> &middot; New American</span>
            </div>
          </div>

          <div className="menu-preview-card">
            <div className="menu-preview-head">
              <span className="kicker">Tonight's Signatures</span>
              <h3>Chef's Selections</h3>
            </div>
            {signatures.slice(0, 4).map((d) => (
              <div className="menu-row" key={d.id}>
                <span className="mr-name">{d.name}</span>
                <span className="mr-leader" />
                <span className="mr-price">${d.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Ticker />

      <section className="section section-light">
        <div className="wrap">
          <Reveal className="section-head centered">
            <span className="eyebrow">From the Kitchen</span>
            <h2>A few of tonight's plates</h2>
            <p>Everything on the menu changes with the season — this is what's on it right now.</p>
          </Reveal>
          <div className="dish-grid">
            {signatures.map((d, i) => (
              <Reveal key={d.id} delay={i * 90}><DishCard dish={d} /></Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div style={{ textAlign: 'center', marginTop: 48 }}>
              <Link to="/menu" className="btn btn-outline-light">See Full Menu</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal className="split-media">
            <div className="grain" />
            <span className="glyph">🍷</span>
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Our Philosophy</span>
            <h2>We cook what the market gives us.</h2>
            <p>
              There's no walk-in freezer full of the same twelve dishes here. Our menu shifts
              with what's actually good this week — which means what you order in July won't
              be on the menu by October, and that's exactly the point.
            </p>
            <div className="value-grid" style={{ marginTop: 28, gridTemplateColumns: '1fr' }}>
              <div className="value-card">
                <h3>Sourced within 100 miles</h3>
                <p>Produce, dairy, and most of our meat come from farms we visit ourselves.</p>
              </div>
              <div className="value-card">
                <h3>A menu that actually changes</h3>
                <p>Expect at least a third of the menu to rotate every six to eight weeks.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap">
          <Reveal className="section-head centered">
            <span className="eyebrow">Guest Notes</span>
            <h2>What people say after dinner</h2>
          </Reveal>
          <div className="testimonial-row">
            <Reveal delay={0}>
              <div className="testimonial-card">
                <p>"The ribeye alone is worth the reservation wait. Best steak we've had in this city, full stop."</p>
                <div className="testimonial-name">— Rachel P.</div>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="testimonial-card">
                <p>"Menu changes every visit and it's never once been a letdown. The cocktail list alone deserves its own review."</p>
                <div className="testimonial-name">— Miguel A.</div>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="testimonial-card">
                <p>"Booked it for an anniversary and the staff remembered small details from a reservation note. That kind of place."</p>
                <div className="testimonial-name">— Deja W.</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="cta-band">
              <div>
                <h3>Tables are limited on weekends.</h3>
                <p>Reserve now for this weekend, or ask us about private dining for larger groups.</p>
              </div>
              <button className="btn btn-gold" onClick={open}>Reserve a Table</button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
