import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: { type: String, unique: true, required: true },
  genre: { type: String },
  releaseYear: { type: Number },
  director: { type: String },
  averageRating: { type: Number },
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: "Review" }],
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export const Movie = mongoose.model("Movie", movieSchema);
