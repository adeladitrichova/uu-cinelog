import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  createReview,
  deleteMovie,
  deleteReview,
  getMovie,
  listReviewsByMovie,
} from '../api/client'
import AddReviewForm from '../components/AddReviewForm'
import ReviewItem from '../components/ReviewItem'

function averageFromReviews(reviews) {
  if (!reviews?.length) return 0
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0)
  return Math.round((sum / reviews.length) * 100) / 100
}

export default function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [reviews, setReviews] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [detail, list] = await Promise.all([getMovie(id), listReviewsByMovie(id)])
        if (!cancelled) {
          setMovie(detail.movie)
          setReviews(Array.isArray(list) ? list : [])
          setError('')
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message || 'Failed to load movie')
          setMovie(null)
          setReviews([])
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  const avg = useMemo(() => averageFromReviews(reviews), [reviews])
  const posterSrc = movie ? `https://picsum.photos/seed/${encodeURIComponent(movie.id)}/500/750` : ''

  async function handleReviewCreated(payload) {
    await createReview(payload)
    const [detail, list] = await Promise.all([getMovie(id), listReviewsByMovie(id)])
    setMovie(detail.movie)
    setReviews(Array.isArray(list) ? list : [])
  }

  async function handleDeleteReview(review) {
    if (!window.confirm('Delete this review?')) return
    try {
      await deleteReview(review.id)
      const [detail, list] = await Promise.all([getMovie(id), listReviewsByMovie(id)])
      setMovie(detail.movie)
      setReviews(Array.isArray(list) ? list : [])
    } catch (e) {
      window.alert(e.message || 'Could not delete review')
    }
  }

  async function handleDeleteMovie() {
    if (!movie) return
    if (!window.confirm(`Delete “${movie.title}” and all its reviews?`)) return
    try {
      await deleteMovie(movie.id)
      navigate('/')
    } catch (e) {
      window.alert(e.message || 'Could not delete movie')
    }
  }

  if (loading || (!error && !movie)) {
    return (
      <div className="page">
        <p className="muted">Loading…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page">
        <p className="banner banner-error">{error}</p>
        <Link to="/" className="text-link">
          ← Back to list
        </Link>
      </div>
    )
  }

  return (
    <div className="page movie-detail-page">
      <p className="breadcrumb">
        <Link to="/" className="text-link">
          Movies
        </Link>
        <span className="breadcrumb-sep">/</span>
        <span>{movie.title}</span>
      </p>

      <div className="detail-hero">
        <div className="detail-poster">
          <img src={posterSrc} alt="" />
        </div>
        <div className="detail-main">
          <h1 className="page-title detail-title">{movie.title}</h1>
          <p className="detail-facts">
            <span>{movie.genre}</span>
            <span className="dot">·</span>
            <span>{movie.year}</span>
            <span className="dot">·</span>
            <span>{movie.director}</span>
          </p>
          <p className="detail-rating-line">
            Average rating:{' '}
            <strong className="accent-text">{avg === 0 ? '—' : avg.toFixed(2)}</strong>
            <span className="muted"> ({reviews.length} review{reviews.length === 1 ? '' : 's'})</span>
          </p>
          <div className="detail-actions">
            <Link to={`/movie/edit/${movie.id}`} className="btn btn-primary">
              Edit movie
            </Link>
            <button type="button" className="btn btn-danger-outline" onClick={handleDeleteMovie}>
              Delete movie
            </button>
          </div>
        </div>
      </div>

      <div className="detail-columns">
        <section className="detail-reviews">
          <h2 className="section-title">Reviews</h2>
          {reviews.length === 0 ? (
            <p className="muted">No reviews yet. Be the first to add one.</p>
          ) : (
            <ul className="review-list">
              {reviews.map((r) => (
                <ReviewItem key={r.id} review={r} onDelete={handleDeleteReview} />
              ))}
            </ul>
          )}
        </section>
        <AddReviewForm movieId={movie.id} onCreated={handleReviewCreated} />
      </div>
    </div>
  )
}
