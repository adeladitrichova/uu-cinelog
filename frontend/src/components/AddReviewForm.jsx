import { useState } from 'react'

export default function AddReviewForm({ movieId, onCreated }) {
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await onCreated({ movieId, rating: Number(rating), text })
      setText('')
      setRating(5)
    } catch (err) {
      setError(err.message || 'Could not save review')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="card review-form" onSubmit={handleSubmit}>
      <h3 className="section-title">Write a review</h3>
      {error && <p className="form-error">{error}</p>}
      <label className="field">
        <span className="field-label">Rating</span>
        <select
          className="input"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          disabled={submitting}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="field-label">Review</span>
        <textarea
          className="input input-textarea"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What did you think?"
          required
          disabled={submitting}
        />
      </label>
      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Submitting…' : 'Submit review'}
      </button>
    </form>
  )
}
