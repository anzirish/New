import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: [{ type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }],
  movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true  },
  rating: { type: Number },
  comment: { type: String }
});

export const Review = mongoose.model("Review", reviewSchema);
