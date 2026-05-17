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
import StarRating from '../components/StarRating'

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
  const displayStars = avg === 0 ? 0 : Math.round(avg)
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
      <div className="page movie-detail-page">
        <div className="detail-shell">
          <p className="muted">Loading…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page movie-detail-page">
        <div className="detail-shell">
          <Link to="/" className="detail-back-link">
            ← Back to list
          </Link>
          <p className="banner banner-error">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page movie-detail-page">
      <div className="detail-shell">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Movies</Link>
          <span className="breadcrumb-sep">/</span>
          <span className="detail-breadcrumb-current">{movie.title}</span>
        </nav>

        <article className="card detail-hero-card">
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
              <div className="detail-rating-block">
                <span className="detail-rating-label">Average rating</span>
                <div className="detail-rating-value">
                  {avg === 0 ? (
                    <span className="muted">No ratings yet</span>
                  ) : (
                    <>
                      <StarRating value={displayStars} readOnly />
                      <span className="detail-rating-score">{avg.toFixed(2)}</span>
                    </>
                  )}
                </div>
                <span className="detail-rating-count muted">
                  {reviews.length} review{reviews.length === 1 ? '' : 's'}
                </span>
              </div>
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
        </article>

        <div className="detail-columns">
          <h2 className="section-title detail-columns-heading detail-columns-heading-reviews">
            Reviews
          </h2>
          <h2 className="section-title detail-columns-heading detail-columns-heading-write">
            Write a review
          </h2>
          <section className="detail-reviews">
            {reviews.length === 0 ? (
              <p className="detail-empty muted">No reviews yet. Be the first to add one.</p>
            ) : (
              <ul className="review-list">
                {reviews.map((r) => (
                  <ReviewItem key={r.id} review={r} onDelete={handleDeleteReview} />
                ))}
              </ul>
            )}
          </section>
          <aside className="detail-aside">
            <AddReviewForm movieId={movie.id} onCreated={handleReviewCreated} showTitle={false} />
          </aside>
        </div>
      </div>
    </div>
  )
}
