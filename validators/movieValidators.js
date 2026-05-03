/**
 * DTO-in validation for movie endpoints (before DAO calls).
 */

export function validateMovieCreateDto(dtoIn) {
  if (!dtoIn || typeof dtoIn !== "object") {
    return { ok: false, status: 400, message: "Request body must be a JSON object" };
  }

  const { title, year, genre, director } = dtoIn;

  const missing = [];
  if (title === undefined || title === null || String(title).trim() === "") missing.push("title");
  if (year === undefined || year === null || String(year).trim() === "") missing.push("year");
  if (genre === undefined || genre === null || String(genre).trim() === "") missing.push("genre");
  if (director === undefined || director === null || String(director).trim() === "") missing.push("director");

  if (missing.length > 0) {
    return {
      ok: false,
      status: 400,
      message: `Missing or empty required fields: ${missing.join(", ")}`,
    };
  }

  const yearNum = Number(year);
  if (!Number.isInteger(yearNum)) {
    return { ok: false, status: 400, message: "year must be an integer" };
  }

  return {
    ok: true,
    data: {
      title: String(title).trim(),
      year: yearNum,
      genre: String(genre).trim(),
      director: String(director).trim(),
    },
  };
}

export function validateMovieGetQuery(query) {
  const id = query?.id;
  if (id === undefined || id === null || String(id).trim() === "") {
    return { ok: false, status: 400, message: "Query parameter id is required" };
  }
  return { ok: true, data: { id: String(id).trim() } };
}

export function validateMovieUpdateDto(dtoIn) {
  if (!dtoIn || typeof dtoIn !== "object") {
    return { ok: false, status: 400, message: "Request body must be a JSON object" };
  }

  const { id, title, year, genre, director } = dtoIn;

  if (id === undefined || id === null || String(id).trim() === "") {
    return { ok: false, status: 400, message: "id is required" };
  }

  const missing = [];
  if (title === undefined || title === null || String(title).trim() === "") missing.push("title");
  if (year === undefined || year === null || String(year).trim() === "") missing.push("year");
  if (genre === undefined || genre === null || String(genre).trim() === "") missing.push("genre");
  if (director === undefined || director === null || String(director).trim() === "") missing.push("director");

  if (missing.length > 0) {
    return {
      ok: false,
      status: 400,
      message: `Missing or empty required fields: ${missing.join(", ")}`,
    };
  }

  const yearNum = Number(year);
  if (!Number.isInteger(yearNum)) {
    return { ok: false, status: 400, message: "year must be an integer" };
  }

  return {
    ok: true,
    data: {
      id: String(id).trim(),
      title: String(title).trim(),
      year: yearNum,
      genre: String(genre).trim(),
      director: String(director).trim(),
    },
  };
}
