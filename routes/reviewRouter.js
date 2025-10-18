import express from "express";
import { authorize } from "../middlewares/authorize.js";
import {
  createReview,
  deleteReview,
  getAllReviews,
  updateReview,
} from "../controllers/reviewControler.js";

export const reviewRouter = express.Router();

reviewRouter.use(authorize);

reviewRouter.post("/", createReview);
reviewRouter.delete("/:id", deleteReview);
reviewRouter.get("/:id", getAllReviews);
reviewRouter.put("/:", updateReview);
