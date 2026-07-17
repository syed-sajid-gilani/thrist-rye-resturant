import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="section-head centered">
          <span className="eyebrow">Get In Touch</span>
          <h2>Questions before you visit?</h2>
          <p>For same-day reservations or large parties, calling the restaurant directly is fastest.</p>
        </Reveal>

        <Reveal delay={100}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 56 }} className="contact-grid">
            <div>
              {sent && (
                <div className="form-success">
                  Thanks — your message has been sent. We'll get back to you within one business day.
                </div>
              )}
              <form onSubmit={handleSubmit} className="form-dark">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" value={form.message} onChange={handleChange} required />
                </div>
                <button className="btn btn-gold" type="submit">Send Message</button>
              </form>
            </div>

            <div className="info-card">
              <h4>Location</h4>
              <p>210 Foundry Row<br />Asheville, NC 28801</p>

              <h4>Hours</h4>
              <p>Tue–Sun, 5pm–11pm<br />Closed Mondays</p>

              <h4>Reservations</h4>
              <p>(828) 555-0176<br />hello@thistleandrye.com</p>

              <h4>Private Events</h4>
              <p>events@thistleandrye.com</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
