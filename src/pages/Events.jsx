import Reveal from '../components/Reveal.jsx'
import { useReservation } from '../context/ReservationContext.jsx'

const spaces = [
  {
    name: 'The Cellar Room',
    capacity: 'Up to 14 seated',
    tag: 'EV-01',
    description: 'Our private downstairs room, exposed brick and the original hardware store safe still built into the wall. Best for intimate dinners and tastings.',
  },
  {
    name: 'The Patio',
    capacity: 'Up to 40 standing / 28 seated',
    tag: 'EV-02',
    description: 'A covered, heated patio out back — available for full buyouts on weeknights, or partial reservations for smaller groups.',
  },
  {
    name: 'Full Restaurant Buyout',
    capacity: 'Up to 90 guests',
    tag: 'EV-03',
    description: 'The entire dining room, bar, and patio, with a custom menu built with Chef Nora. Popular for rehearsal dinners and corporate events.',
  },
]

export default function Events() {
  const { open } = useReservation()

  return (
    <>
      <section className="section-tight">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Private Events</span>
            <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', maxWidth: '22ch', marginTop: '0.3em', fontStyle: 'italic' }}>
              Host your next gathering with us.
            </h1>
            <p style={{ maxWidth: '60ch', fontSize: '1.05rem' }}>
              From a birthday dinner for eight to a full restaurant buyout, our events team
              builds a custom menu and bar package around your group — no set packages,
              no minimums lower than what makes sense for your night.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap">
          <Reveal className="section-head centered">
            <span className="eyebrow">Our Spaces</span>
            <h2>Three ways to gather</h2>
          </Reveal>
          <div className="dish-grid">
            {spaces.map((s, i) => (
              <Reveal key={s.name} delay={i * 90}>
                <div className="dish-card">
                  <span className="plate-tag">{s.tag}</span>
                  <h3>{s.name}</h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--wine)', marginBottom: 12 }}>{s.capacity}</p>
                  <p>{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="cta-band">
              <div>
                <h3>Let's plan your event.</h3>
                <p>Tell us your date and guest count and our events coordinator will follow up with options.</p>
              </div>
              <button className="btn btn-gold" onClick={open}>Start an Inquiry</button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
