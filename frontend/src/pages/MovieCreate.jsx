import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createMovie } from '../api/client'
import MovieEditorForm from '../components/MovieEditorForm'

const blank = { title: '', year: '', genre: '', director: '' }

export default function MovieCreate() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(values) {
    setError('')
    setBusy(true)
    try {
      await createMovie(values)
      navigate('/')
    } catch (e) {
      if (e.code === 'movieAlreadyExists') {
        setError('A movie with this title and year already exists. Change the title or year.')
      } else {
        setError(e.message || 'Could not create movie')
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page form-page">
      <div className="form-shell">
        <Link to="/" className="form-back-link">
          ← Back to list
        </Link>
        <h1 className="page-title form-page-title">Add movie</h1>
        <MovieEditorForm
          initial={blank}
          submitLabel={busy ? 'Saving…' : 'Save movie'}
          onSubmit={handleSubmit}
          error={error}
          disabled={busy}
        />
      </div>
    </div>
  )
}
