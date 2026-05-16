import { v4 as uuidv4 } from "uuid";
import * as movieDao from "../dao/movieDao.js";
import * as reviewDao from "../dao/reviewDao.js";
import {
  validateMovieCreateDto,
  validateMovieGetQuery,
  validateMovieUpdateDto,
} from "../validators/movieValidators.js";

function averageRatingForReviews(reviews) {
  if (!reviews.length) {
    return 0;
  }
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return Math.round((sum / reviews.length) * 100) / 100;
}

export async function listMovies(req, res, next) {
  try {
    const movies = await movieDao.findAllMovies();
    const allReviews = await reviewDao.findAllReviews();

    const byMovie = new Map();
    for (const r of allReviews) {
      if (!byMovie.has(r.movieId)) {
        byMovie.set(r.movieId, []);
      }
      byMovie.get(r.movieId).push(r);
    }

    const payload = movies.map((m) => {
      const reviews = byMovie.get(m.id) ?? [];
      return {
        ...m,
        averageRating: averageRatingForReviews(reviews),
      };
    });

    return res.status(200).json(payload);
  } catch (err) {
    next(err);
  }
}

export async function createMovie(req, res, next) {
  try {
    const check = validateMovieCreateDto(req.body);
    if (!check.ok) {
      return res.status(check.status).json({ message: check.message });
    }

    const existing = await movieDao.findMovieByTitleAndYear(check.data.title, check.data.year);
    if (existing) {
      return res.status(400).json({ message: "Movie already exists" });
    }

    const movie = {
      id: uuidv4(),
      title: check.data.title,
      year: check.data.year,
      genre: check.data.genre,
      director: check.data.director,
    };

    await movieDao.createMovie(movie);
    return res.status(200).json(movie);
  } catch (err) {
    next(err);
  }
}

export async function getMovie(req, res, next) {
  try {
    const check = validateMovieGetQuery(req.query);
    if (!check.ok) {
      return res.status(check.status).json({ message: check.message });
    }

    const movie = await movieDao.findMovieById(check.data.id);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const reviews = await reviewDao.findReviewsByMovieId(movie.id);
    return res.status(200).json({ movie, reviews });
  } catch (err) {
    next(err);
  }
}

export async function updateMovie(req, res, next) {
  try {
    const check = validateMovieUpdateDto(req.body);
    if (!check.ok) {
      return res.status(check.status).json({ message: check.message });
    }

    const current = await movieDao.findMovieById(check.data.id);
    if (!current) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const duplicate = await movieDao.findMovieByTitleAndYear(check.data.title, check.data.year);
    if (duplicate && duplicate.id !== check.data.id) {
      return res.status(400).json({ message: "Movie already exists" });
    }

    const updated = await movieDao.updateMovie(check.data.id, {
      title: check.data.title,
      year: check.data.year,
      genre: check.data.genre,
      director: check.data.director,
    });

    return res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteMovie(req, res, next) {
  try {
    const check = validateMovieGetQuery(req.query);
    if (!check.ok) {
      return res.status(check.status).json({ message: check.message });
    }

    const current = await movieDao.findMovieById(check.data.id);
    if (!current) {
      return res.status(404).json({ message: "Movie not found" });
    }

    await reviewDao.deleteReviewsByMovieId(check.data.id);
    await movieDao.deleteMovieById(check.data.id);
    return res.status(200).json({ message: "Movie deleted successfully" });
  } catch (err) {
    next(err);
  }
}
