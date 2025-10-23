import express from "express";
import {
  getProfile,
  getAllUsers,
  deleteUser,
} from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Login bo‘lgan foydalanuvchi o‘z profilini ko‘rishi
router.get("/profile", authMiddleware, getProfile);

// Faqat admin uchun
router.get("/", authMiddleware, getAllUsers);
router.delete("/:id", authMiddleware, deleteUser);

export default router;
