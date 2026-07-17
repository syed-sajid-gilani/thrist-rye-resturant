import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap not-found">
      <h1>404</h1>
      <h2>Table's not set here.</h2>
      <p>We couldn't find the page you were looking for.</p>
      <Link to="/" className="btn btn-gold">Back to Home</Link>
    </div>
  )
}
