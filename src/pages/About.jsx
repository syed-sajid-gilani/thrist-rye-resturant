import { team, timeline } from '../data/team.js'
import Reveal from '../components/Reveal.jsx'

export default function About() {
  return (
    <>
      <section className="section-tight">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Our Story</span>
            <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', maxWidth: '22ch', marginTop: '0.3em', fontStyle: 'italic' }}>
              A hardware store, before it was a dining room.
            </h1>
            <p style={{ maxWidth: '60ch', fontSize: '1.05rem' }}>
              Thistle &amp; Rye opened in 2016 inside a converted 1920s hardware store
              downtown. Chef Nora Abbott came home after a decade cooking in New York with
              one idea: a small, seasonal menu that changes as often as the farmers'
              deliveries do, served in a room that still has the original tin ceiling.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap split">
          <Reveal className="split-media">
            <div className="grain" />
            <span className="glyph">🔥</span>
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">In the Kitchen</span>
            <h2>Cooked over live fire, most nights.</h2>
            <p>
              Our kitchen is built around a wood-fired hearth — most of what leaves it
              touches that fire at some point, from the octopus to the mushrooms in the
              risotto. It's slower than a flat-top, and we like it that way.
            </p>
            <p>
              We print a new menu every six to eight weeks. If you loved something last
              time, ask your server — sometimes we bring dishes back for a night.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head centered">
            <span className="eyebrow">The Timeline</span>
            <h2>From hardware store to dinner reservation</h2>
          </Reveal>
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 70}>
                <div className="timeline-row">
                  <span className="yr">{t.year}</span>
                  <div><h4>{t.title}</h4><p>{t.text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap">
          <Reveal className="section-head centered">
            <span className="eyebrow">Meet the Team</span>
            <h2>The people behind tonight's menu</h2>
          </Reveal>
          <div className="team-grid">
            {team.map((t, i) => (
              <Reveal key={t.id} delay={i * 90}>
                <div className="dish-card">
                  <span className="plate-tag">{t.tag}</span>
                  <h3>{t.name}</h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--wine)', marginBottom: 12 }}>{t.role}</p>
                  <p>{t.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
