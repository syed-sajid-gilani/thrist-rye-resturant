import { useReservation } from '../context/ReservationContext.jsx'

export default function ReservationDrawer() {
  const { details, updateDetails, isOpen, setIsOpen, confirmed, confirm } = useReservation()

  function handleChange(e) {
    const { name, value } = e.target
    updateDetails({ [name]: name === 'guests' ? Number(value) : value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    confirm()
  }

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} />
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <div className="cart-head">
          <h3>Reserve a Table</h3>
          <button className="cart-close" onClick={() => setIsOpen(false)} aria-label="Close">&times;</button>
        </div>

        <div className="cart-body">
          {confirmed ? (
            <div className="form-success">
              Request received — we'll confirm your table for {details.guests} on {details.date || 'your requested date'} by email shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="r-date">Date</label>
                  <input id="r-date" type="date" name="date" value={details.date} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="r-time">Time</label>
                  <input id="r-time" type="time" name="time" value={details.time} onChange={handleChange} required />
                </div>
              </div>

              <div className="field">
                <label htmlFor="r-guests">Party Size</label>
                <select id="r-guests" name="guests" value={details.guests} onChange={handleChange}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="r-name">Name</label>
                <input id="r-name" name="name" value={details.name} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="r-email">Email</label>
                <input id="r-email" type="email" name="email" value={details.email} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="r-notes">Notes (optional)</label>
                <textarea id="r-notes" name="notes" value={details.notes} onChange={handleChange} placeholder="Allergies, special occasion, seating preference..." />
              </div>

              <button className="btn btn-gold btn-block" type="submit">Request Reservation</button>
            </form>
          )}
        </div>
      </aside>
    </>
  )
}
