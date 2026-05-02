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
