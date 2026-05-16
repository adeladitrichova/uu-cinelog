async function readBody(res) {
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return { message: text }
  }
}

function classifyMovieDuplicate(body) {
  const msg = typeof body?.message === 'string' ? body.message : ''
  if (body?.code === 'movieAlreadyExists') return true
  if (/already exists/i.test(msg)) return true
  return false
}

/**
 * @param {string} path - e.g. `/movie/list` (proxied to backend in dev)
 * @param {RequestInit} [options]
 */
export async function apiFetch(path, options = {}) {
  const headers = { ...options.headers }
  const hasBody = options.body !== undefined && options.body !== null
  if (hasBody && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }

  const res = await fetch(path, {
    ...options,
    headers,
  })

  const body = await readBody(res)

  if (!res.ok) {
    const message =
      (body && typeof body.message === 'string' && body.message) ||
      res.statusText ||
      'Request failed'
    const err = new Error(message)
    err.status = res.status
    err.body = body
    if (classifyMovieDuplicate(body)) {
      err.code = 'movieAlreadyExists'
    }
    throw err
  }

  return body
}

export function listMovies() {
  return apiFetch('/movie/list')
}

export function getMovie(id) {
  return apiFetch(`/movie/get?id=${encodeURIComponent(id)}`)
}

export function createMovie(payload) {
  return apiFetch('/movie/create', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateMovie(payload) {
  return apiFetch('/movie/update', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function deleteMovie(id) {
  return apiFetch(`/movie/delete?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

export function listReviewsByMovie(movieId) {
  return apiFetch(`/review/listByMovie?movieId=${encodeURIComponent(movieId)}`)
}

export function createReview(payload) {
  return apiFetch('/review/create', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function deleteReview(id) {
  return apiFetch(`/review/delete?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}
