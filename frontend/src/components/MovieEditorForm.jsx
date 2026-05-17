import { useState } from 'react'

const empty = { title: '', year: '', genre: '', director: '' }

function mapInitial(initial) {
  const i = initial ?? empty
  return {
    title: i.title ?? '',
    year: i.year !== undefined && i.year !== null ? String(i.year) : '',
    genre: i.genre ?? '',
    director: i.director ?? '',
  }
}

export default function MovieEditorForm({
  initial = empty,
  submitLabel,
  onSubmit,
  error,
  disabled,
}) {
  const [values, setValues] = useState(() => mapInitial(initial))

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    await onSubmit({
      title: values.title.trim(),
      year: Number.parseInt(String(values.year).trim(), 10),
      genre: values.genre.trim(),
      director: values.director.trim(),
    })
  }

  return (
    <form className="card movie-editor-form" onSubmit={handleSubmit}>
      {error && <p className="form-error">{error}</p>}
      <div className="form-fields">
        <label className="field">
          <span className="field-label">Title</span>
          <input
            className="input"
            value={values.title}
            onChange={(e) => setField('title', e.target.value)}
            placeholder="e.g. Blade Runner"
            required
            disabled={disabled}
          />
        </label>
        <div className="form-fields-row">
          <label className="field">
            <span className="field-label">Year</span>
            <input
              className="input"
              type="number"
              step="1"
              min="1888"
              max="2100"
              value={values.year}
              onChange={(e) => setField('year', e.target.value)}
              placeholder="1982"
              required
              disabled={disabled}
            />
          </label>
          <label className="field">
            <span className="field-label">Genre</span>
            <input
              className="input"
              value={values.genre}
              onChange={(e) => setField('genre', e.target.value)}
              placeholder="Sci-Fi"
              required
              disabled={disabled}
            />
          </label>
        </div>
        <label className="field">
          <span className="field-label">Director</span>
          <input
            className="input"
            value={values.director}
            onChange={(e) => setField('director', e.target.value)}
            placeholder="Ridley Scott"
            required
            disabled={disabled}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={disabled}>
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
