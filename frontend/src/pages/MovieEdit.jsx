import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getMovie, updateMovie } from '../api/client'
import MovieEditorForm from '../components/MovieEditorForm'

export default function MovieEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoadError('')
      try {
        const data = await getMovie(id)
        if (!cancelled) setMovie(data.movie)
      } catch (e) {
        if (!cancelled) setLoadError(e.message || 'Movie not found')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  async function handleSubmit(values) {
    setError('')
    setBusy(true)
    try {
      await updateMovie({ id, ...values })
      navigate(`/movie/${id}`)
    } catch (e) {
      if (e.code === 'movieAlreadyExists') {
        setError('Another movie already uses this title and year.')
      } else {
        setError(e.message || 'Could not update movie')
      }
    } finally {
      setBusy(false)
    }
  }

  if (loadError) {
    return (
      <div className="page form-page">
        <p className="banner banner-error">{loadError}</p>
        <Link to="/" className="text-link">
          ← Back to list
        </Link>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="page form-page">
        <p className="muted">Loading…</p>
      </div>
    )
  }

  const initial = {
    title: movie.title,
    year: movie.year,
    genre: movie.genre,
    director: movie.director,
  }

  return (
    <div className="page form-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit movie</h1>
          <p className="page-sub">
            <Link to={`/movie/${id}`} className="text-link">
              ← Back to detail
            </Link>
          </p>
        </div>
      </div>
      <MovieEditorForm
        initial={initial}
        submitLabel={busy ? 'Saving…' : 'Save changes'}
        onSubmit={handleSubmit}
        error={error}
        disabled={busy}
      />
    </div>
  )
}
