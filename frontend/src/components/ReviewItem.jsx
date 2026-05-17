import StarRating from './StarRating'

export default function ReviewItem({ review, onDelete }) {
  const stars = Math.round(Number(review.rating) || 0)

  return (
    <li className="review-item">
      <div className="review-item-top">
        <StarRating value={stars} readOnly />
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onDelete(review)}>
          Delete
        </button>
      </div>
      {review.date && <time className="review-date">{new Date(review.date).toLocaleString()}</time>}
      <p className="review-text">{review.text}</p>
    </li>
  )
}
