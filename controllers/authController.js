import { User } from "../models/User.js";
import { signRefreshToken } from "../utils/jwtHelper.js";

export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res
        .status(400)
        .json({
          msg: "Please provide all inputs for singup [name, email, password]",
        });
    let user = await User.findOne({ email });
    if (user)
      return res
        .status(400)
        .json({ msg: "User is already registered. Please login" });
    user = await User.create({ name, email, password });
    return res
      .status(201)
      .json({ msg: "Signup success. Login to get the token", user });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({
          msg: "Please provide all inputs for login [ email, password]",
        });
    let user = await User.findOne({ email });
    if (!user)
      return res
        .status(400)
        .json({ msg: "User is not registered. Please signup" });
    const isMatch = await user.verifyPassword(password);
    if (!isMatch) return res.status(400).json({ msg: "Password is incorrect" });
    const token = signRefreshToken({ _id: user._id, isAdmin: user.isAdmin });
    return res.status(201).json({ msg: "Signup success", user, token });
  } catch (error) {
    next(error);
  }
};
