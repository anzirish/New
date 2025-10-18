import { Movie } from "../models/Movie.js";

export const addNewMovie = async (res, res, next) => {
  try {
    const { title, releaseYear, genre, director } = req.body;
    const addedBy = req.user._id;
    if (!addedBy)
      return res.status(401).json({
        msg: "Please login to add moviews",
      });
    if (!title || !releaseYear || !genre || !director)
      return res.status(400).json({
        msg: "Please provide all required inputs for adding a movie [title, releaseYear, genre, director]",
      });

    const movie = await Movie.create({
      title,
      genre,
      director,
      releaseYear,
      addedBy,
    });
    return res.status(201).json({ msg: "Added movie", movie });
  } catch (error) {
    next(error);
  }
};

export const getMoviews = async (req, res, next) => {
  try {
    const addedBy = req.user._id;
    if (!addedBy)
      return res.status(401).json({
        msg: "Please login to add moviews",
      });
    const queries = req.query;
    let movies = [];
    if (queries) {
      movies = await Movie.find(queries);
    } else {
      movies = await Movie.find({ addedBy });
    }
    return res.status(200).json({ movies });
  } catch (error) {
    next(error);
  }
};

export const getMovieDetails = async (req, res, next) => {
  try {
    const id = req.params.id;
    const userId = req.user._id;
    if (!id)
      return res.status(404).json({
        msg: "Please provide a movie id",
      });
    if (!userId)
      return res.status(401).json({
        msg: "Please login to add moviews",
      });
    const movie = await Movie.findById(id).populate("addedBy");
    if (!movie)
      return res.status(401).json({
        msg: "This movie doesn't exists",
      });
    return res.status(200).json({ movie });
  } catch (error) {
    next(error);
  }
};

export const deleteMovie = async (req, res, next) => {
  try {
    const id = req.params.id;
    const isAdmin = req.isAdmin;
    if (!id)
      return res.status(404).json({
        msg: "Please provide a movie id",
      });
    if (!isAdmin)
      return res.status(401).json({
        msg: "You should login or not have access to delete a movie",
      });
    const deletedMovie = await Movie.findByIdAndDelete(id);
    if (!deletedMovie)
      return res.status(401).json({
        msg: "This movie doesn't exists",
      });
    return res.status(200).json({ deletedMovie });
  } catch (error) {
    next(error);
  }
};
