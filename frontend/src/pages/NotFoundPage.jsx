import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="page not-found-page">
      <p className="not-found-code">404</p>
      <h1 className="page-title">Page not found</h1>
      <p className="page-sub">
        That URL doesn&apos;t exist in CineLog. Check the address or head back to your movies.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </div>
  )
}
