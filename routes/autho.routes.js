import express from "express";
import {
  register,
  login,
  verify,
  logout,
  refreshToken,
  forgotPassword,
  changePassword,
} from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/verify", verify);
router.post("/logout", logout);
router.post("/refresh-token", refreshToken);
router.post("/forgot-password", forgotPassword);
router.post("/change-password", authMiddleware, changePassword);

export default router;
