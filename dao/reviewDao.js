import { readJsonArray, writeJsonArray } from "./jsonStore.js";

const FILE = "reviews.json";

export async function findAllReviews() {
  return readJsonArray(FILE);
}

export async function findReviewsByMovieId(movieId) {
  const reviews = await readJsonArray(FILE);
  return reviews.filter((r) => r.movieId === movieId);
}

export async function findReviewById(id) {
  const reviews = await readJsonArray(FILE);
  return reviews.find((r) => r.id === id) ?? null;
}

export async function createReview(review) {
  const reviews = await readJsonArray(FILE);
  reviews.push(review);
  await writeJsonArray(FILE, reviews);
  return review;
}

export async function deleteReviewById(id) {
  const reviews = await readJsonArray(FILE);
  const index = reviews.findIndex((r) => r.id === id);
  if (index === -1) {
    return false;
  }
  reviews.splice(index, 1);
  await writeJsonArray(FILE, reviews);
  return true;
}

export async function deleteReviewsByMovieId(movieId) {
  const reviews = await readJsonArray(FILE);
  const next = reviews.filter((r) => r.movieId !== movieId);
  const removed = reviews.length - next.length;
  if (removed > 0) {
    await writeJsonArray(FILE, next);
  }
  return removed;
}
