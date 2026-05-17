/**
 * DTO-in validation for review endpoints (before DAO calls).
 */

export function validateReviewCreateDto(dtoIn) {
  if (!dtoIn || typeof dtoIn !== "object") {
    return { ok: false, status: 400, message: "Request body must be a JSON object" };
  }

  const { movieId, rating, text } = dtoIn;

  if (movieId === undefined || movieId === null || String(movieId).trim() === "") {
    return { ok: false, status: 400, message: "movieId is required" };
  }

  if (rating === undefined || rating === null || rating === "") {
    return { ok: false, status: 400, message: "rating is required" };
  }

  const ratingNum = Number(rating);
  if (Number.isNaN(ratingNum) || !Number.isFinite(ratingNum)) {
    return { ok: false, status: 400, message: "rating must be a number" };
  }

  if (ratingNum < 1 || ratingNum > 5) {
    return { ok: false, status: 400, message: "rating must be between 1 and 5" };
  }

  if (text === undefined || text === null || String(text).trim() === "") {
    return { ok: false, status: 400, message: "text is required" };
  }

  let dateIso;
  if (dtoIn.date !== undefined && dtoIn.date !== null && String(dtoIn.date).trim() !== "") {
    const parsed = new Date(String(dtoIn.date));
    if (Number.isNaN(parsed.getTime())) {
      return { ok: false, status: 400, message: "date must be a valid ISO date string" };
    }
    dateIso = parsed.toISOString();
  } else {
    dateIso = new Date().toISOString();
  }

  return {
    ok: true,
    data: {
      movieId: String(movieId).trim(),
      rating: ratingNum,
      text: String(text).trim(),
      date: dateIso,
    },
  };
}

export function validateReviewDeleteQuery(query) {
  const id = query?.id;
  if (id === undefined || id === null || String(id).trim() === "") {
    return { ok: false, status: 400, message: "Query parameter id is required" };
  }
  return { ok: true, data: { id: String(id).trim() } };
}

export function validateReviewListByMovieQuery(query) {
  const movieId = query?.movieId;
  if (movieId === undefined || movieId === null || String(movieId).trim() === "") {
    return { ok: false, status: 400, message: "Query parameter movieId is required" };
  }
  return { ok: true, data: { movieId: String(movieId).trim() } };
}
