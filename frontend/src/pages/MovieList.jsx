import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteMovie, listMovies } from '../api/client'
import MovieCard from '../components/MovieCard'

function sortNewestFirst(movies) {
  return [...movies].sort((a, b) => Number(b.year) - Number(a.year))
}

export default function MovieList() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await listMovies()
        if (!cancelled) {
          setMovies(Array.isArray(data) ? data : [])
          setError('')
        }
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to load movies')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const sorted = useMemo(() => sortNewestFirst(movies), [movies])
  const newest = useMemo(() => sorted.slice(0, 6), [sorted])

  async function handleDelete(movie) {
    if (!window.confirm(`Delete “${movie.title}” and all its reviews?`)) return
    try {
      await deleteMovie(movie.id)
      const data = await listMovies()
      setMovies(Array.isArray(data) ? data : [])
    } catch (e) {
      window.alert(e.message || 'Could not delete movie')
    }
  }

  return (
    <div className="page movie-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Movies</h1>
          <p className="page-sub">Browse your collection and average ratings from reviews.</p>
        </div>
        <Link to="/movie/create" className="btn btn-primary">
          Add movie
        </Link>
      </div>

      {error && <p className="banner banner-error">{error}</p>}
      {loading && <p className="muted">Loading…</p>}

      {!loading && !error && movies.length === 0 && (
        <p className="muted">No movies yet. Add one to get started.</p>
      )}

      {!loading && newest.length > 0 && (
        <section className="movie-section">
          <h2 className="section-title">Newest</h2>
          <div className="movie-row">
            {newest.map((m) => (
              <MovieCard key={m.id} movie={m} onDelete={handleDelete} />
            ))}
          </div>
        </section>
      )}

      {!loading && sorted.length > 0 && (
        <section className="movie-section">
          <h2 className="section-title">All movies</h2>
          <div className="movie-grid">
            {sorted.map((m) => (
              <MovieCard key={m.id} movie={m} onDelete={handleDelete} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
