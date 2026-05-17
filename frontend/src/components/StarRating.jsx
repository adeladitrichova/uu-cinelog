import { useState } from 'react'

export default function StarRating({ value, onChange, disabled = false, readOnly = false }) {
  const [hover, setHover] = useState(null)
  const active = hover ?? value

  return (
    <div
      className={`star-rating${readOnly ? ' star-rating-readonly' : ''}`}
      role={readOnly ? 'img' : 'radiogroup'}
      aria-label={readOnly ? `${value} out of 5 stars` : 'Rating'}
      onMouseLeave={readOnly ? undefined : () => setHover(null)}
    >
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = n <= active
        if (readOnly) {
          return (
            <span key={n} className={filled ? 'star on' : 'star'} aria-hidden>
              ★
            </span>
          )
        }
        return (
          <button
            key={n}
            type="button"
            className={`star star-btn${filled ? ' on' : ''}`}
            disabled={disabled}
            aria-label={`${n} star${n === 1 ? '' : 's'}`}
            aria-checked={value === n}
            role="radio"
            onMouseEnter={() => setHover(n)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(null)}
            onClick={() => onChange(n)}
          >
            ★
          </button>
        )
      })}
    </div>
  )
}
