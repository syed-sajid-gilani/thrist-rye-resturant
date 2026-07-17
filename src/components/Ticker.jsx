const items = [
  'Seasonal Menu', 'Locally Sourced', 'Wood-Fired Kitchen', 'Natural Wine List',
  'Chef Nora Abbott', 'Private Dining Available', 'Reservations Recommended', 'Open Nightly',
]

export default function Ticker() {
  const track = [...items, ...items]
  return (
    <div className="ticker">
      <div className="ticker-track">
        {track.map((item, i) => (
          <span className="ticker-item" key={i}>
            <span className="dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
