import { Movie } from "../models/Movie.js";
import { Review } from "../models/Review.js";

export const createReview = async (req, res, next) => {
  try {
    const id = req.params.id;
    const movie = await Movie.findById(id);
    if (!movie) return res.status(404).json({ msg: "Movie not found" });
    const userId = req.user._id;
    const { comment, rating } = req.body;
    if (!comment || !rating)
      return res
        .status(400)
        .json({ msg: "Please add comment and rating while reviewing a movie" });
    const review = await Review.create({
      movie: id,
      user: userId,
      rating: Number(rating),
      comment,
    });
    // check if already reviewd the movie <<!
    movie.reviews.push(review);
    await movie.save();
    return res.status(400).json({ msg: "Added the review" });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (req, res, next) => {};

export const getAllReviews = async (req, res, next) => {};

export const updateReview = async (req, res, next) => {};
