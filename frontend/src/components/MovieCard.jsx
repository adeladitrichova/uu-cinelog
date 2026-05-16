import { Link } from 'react-router-dom'

function formatRating(value) {
  if (value === undefined || value === null || Number.isNaN(Number(value))) {
    return '—'
  }
  const n = Number(value)
  return n === 0 ? 'No ratings' : n.toFixed(2)
}

export default function MovieCard({ movie, onDelete }) {
  const { id, title, year, genre, director, averageRating } = movie
  const posterSrc = `https://picsum.photos/seed/${encodeURIComponent(id)}/400/600`

  return (
    <article className="movie-card">
      <div className="movie-card-poster-wrap">
        <Link to={`/movie/${id}`} className="movie-card-link" aria-label={`Open ${title}`}>
          <img className="movie-card-poster" src={posterSrc} alt="" loading="lazy" />
          <div className="movie-card-gradient" />
          <h3 className="movie-card-title">{title}</h3>
        </Link>
        <button
          type="button"
          className="movie-card-delete"
          aria-label={`Delete ${title}`}
          onClick={() => onDelete?.(movie)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 7h12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7h10Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <Link to={`/movie/${id}`} className="movie-card-meta-link">
        <p className="movie-card-meta">
          {genre} · {year}
          <span className="movie-card-meta-sep"> · </span>
          {director}
          <span className="movie-card-meta-sep"> · </span>
          <span className="movie-card-rating">★ {formatRating(averageRating)}</span>
        </p>
      </Link>
    </article>
  )
}
