import express from "express";
import {
  addNewMovie,
  deleteMovie,
  getMovieDetails,
  getMoviews,
} from "../controllers/movieController.js";
import { authorize } from "../middlewares/authorize.js";

export const movieRouter = express.Router();

movieRouter.use(authorize)

movieRouter.post("/", addNewMovie);
movieRouter.delete("/:id", deleteMovie);
movieRouter.get("/:id", getMovieDetails);
movieRouter.get("/:", getMoviews);
