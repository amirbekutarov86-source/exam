import express from "express";
import {
  createCar,
  getCars,
  getCarById,
  updateCar,
  deleteCar,
  getCarsByCategory,
} from "../controllers/car.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getCars);
router.get("/:id", getCarById);
router.get("/category/:id", getCarsByCategory);

// Faqat admin foydalanuvchilar uchun
router.post("/", authMiddleware, createCar);
router.put("/:id", authMiddleware, updateCar);
router.delete("/:id", authMiddleware, deleteCar);

export default router;
