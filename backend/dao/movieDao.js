import { readJsonArray, writeJsonArray } from "./jsonStore.js";

const FILE = "movies.json";

export async function findAllMovies() {
  return readJsonArray(FILE);
}

export async function findMovieById(id) {
  const movies = await readJsonArray(FILE);
  return movies.find((m) => m.id === id) ?? null;
}

export async function findMovieByTitleAndYear(title, year) {
  const movies = await readJsonArray(FILE);
  return (
    movies.find(
      (m) =>
        typeof m.title === "string" &&
        m.title.trim() === title.trim() &&
        Number(m.year) === Number(year)
    ) ?? null
  );
}

export async function createMovie(movie) {
  const movies = await readJsonArray(FILE);
  movies.push(movie);
  await writeJsonArray(FILE, movies);
  return movie;
}

export async function updateMovie(id, fields) {
  const movies = await readJsonArray(FILE);
  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) {
    return null;
  }
  const updated = { ...movies[index], ...fields };
  movies[index] = updated;
  await writeJsonArray(FILE, movies);
  return updated;
}

export async function deleteMovieById(id) {
  const movies = await readJsonArray(FILE);
  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) {
    return false;
  }
  movies.splice(index, 1);
  await writeJsonArray(FILE, movies);
  return true;
}
