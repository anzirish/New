import { login, signup } from "../controllers/authController.js";
import express from "express";

export const authRouter = express.Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
