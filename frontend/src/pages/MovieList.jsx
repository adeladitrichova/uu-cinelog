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
  const [genreFilter, setGenreFilter] = useState('')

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

  const genres = useMemo(() => {
    const unique = new Set(movies.map((m) => m.genre).filter(Boolean))
    return [...unique].sort((a, b) => a.localeCompare(b))
  }, [movies])

  const filtered = useMemo(() => {
    if (!genreFilter) return sorted
    return sorted.filter((m) => m.genre === genreFilter)
  }, [sorted, genreFilter])

  const newest = useMemo(() => filtered.slice(0, 6), [filtered])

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

      {!loading && !error && movies.length > 0 && (
        <div className="movie-list-toolbar">
          <label className="genre-filter">
            <span className="field-label">Filter by genre</span>
            <select
              className="input input-select"
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
            >
              <option value="">All genres</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </label>
          {genreFilter && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setGenreFilter('')}
            >
              Clear filter
            </button>
          )}
        </div>
      )}

      {!loading && !error && movies.length === 0 && (
        <p className="muted">No movies yet. Add one to get started.</p>
      )}

      {!loading && !error && movies.length > 0 && filtered.length === 0 && (
        <p className="muted">No movies in this genre.</p>
      )}

      {!loading && !genreFilter && newest.length > 0 && (
        <section className="movie-section">
          <h2 className="section-title">Newest</h2>
          <div className="movie-row">
            {newest.map((m) => (
              <MovieCard key={m.id} movie={m} onDelete={handleDelete} />
            ))}
          </div>
        </section>
      )}

      {!loading && filtered.length > 0 && (
        <section className="movie-section">
          <h2 className="section-title">{genreFilter ? genreFilter : 'All movies'}</h2>
          <div className="movie-grid">
            {filtered.map((m) => (
              <MovieCard key={m.id} movie={m} onDelete={handleDelete} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
