import { v4 as uuidv4 } from "uuid";
import * as movieDao from "../dao/movieDao.js";
import * as reviewDao from "../dao/reviewDao.js";
import {
  validateReviewCreateDto,
  validateReviewDeleteQuery,
  validateReviewListByMovieQuery,
} from "../validators/reviewValidators.js";

export async function createReview(req, res, next) {
  try {
    const check = validateReviewCreateDto(req.body);
    if (!check.ok) {
      return res.status(check.status).json({ message: check.message });
    }

    const movie = await movieDao.findMovieById(check.data.movieId);
    if (!movie) {
      return res.status(400).json({ message: "movieId does not reference an existing movie" });
    }

    const review = {
      id: uuidv4(),
      movieId: check.data.movieId,
      rating: check.data.rating,
      text: check.data.text,
      date: check.data.date,
    };

    await reviewDao.createReview(review);
    return res.status(200).json(review);
  } catch (err) {
    next(err);
  }
}

export async function deleteReview(req, res, next) {
  try {
    const check = validateReviewDeleteQuery(req.query);
    if (!check.ok) {
      return res.status(check.status).json({ message: check.message });
    }

    const removed = await reviewDao.deleteReviewById(check.data.id);
    if (!removed) {
      return res.status(404).json({ message: "Review not found" });
    }

    return res.status(200).json({ message: "Review deleted successfully" });
  } catch (err) {
    next(err);
  }
}

export async function listReviewsByMovie(req, res, next) {
  try {
    const check = validateReviewListByMovieQuery(req.query);
    if (!check.ok) {
      return res.status(check.status).json({ message: check.message });
    }

    const movie = await movieDao.findMovieById(check.data.movieId);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const reviews = await reviewDao.findReviewsByMovieId(check.data.movieId);
    return res.status(200).json(reviews);
  } catch (err) {
    next(err);
  }
}
