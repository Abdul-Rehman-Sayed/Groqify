import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import protect from "../middleware/authMiddleware.js";
import {
  validate,
  registerRules,
  loginRules,
  updateRules,
} from "../middleware/validationMiddleware.js";
import { authLimiter } from "../middleware/rateLimitMiddleware.js";

const router = express.Router();

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

router.post(
  "/register",
  authLimiter,
  registerRules,
  validate,
  async (req, res, next) => {
    const { name, email, password } = req.body;
    try {
      const userExists = await User.findOne({ email });
      if (userExists) {
        res.status(400);
        return next(new Error("An account with this email already exists"));
      }
      const user = await User.create({ name, email, password });
      const token = generateToken(user._id);
      res.cookie("token", token, cookieOptions);
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.post(
  "/login",
  authLimiter,
  loginRules,
  validate,
  async (req, res, next) => {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ email });
      if (!user) {
        res.status(404);
        return next(new Error("No account found with this email"));
      }
      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        res.status(401);
        return next(new Error("Incorrect password"));
      }
      const token = generateToken(user._id);
      res.cookie("token", token, cookieOptions);
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.post("/logout", (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.json({ message: "Logged out successfully" });
});

router.put(
  "/update",
  protect,
  updateRules,
  validate,
  async (req, res, next) => {
    const { name } = req.body;
    try {
      const user = await User.findByIdAndUpdate(
        req.user._id,
        { name: name.trim() },
        { new: true },
      ).select("-password");
      res.json({ name: user.name, email: user.email });
    } catch (error) {
      next(error);
    }
  },
);

router.get("/me", protect, (req, res) => {
  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  });
});

export default router;
