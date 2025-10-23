import User from "../models/User.js";
import Category from "../models/Category.js";
import Car from "../models/Car.js";

// 🔹 PROFILE: foydalanuvchining shaxsiy ma'lumotlari
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    let data = { user };

    // agar admin bo‘lsa — o‘zi yaratgan category va car larni ham chiqaramiz
    if (user.role === "admin") {
      const categories = await Category.find({ createdBy: user._id });
      const cars = await Car.find({ createdBy: user._id }).populate(
        "category",
        "name"
      );

      data = { ...data, categories, cars };
    }

    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
};

// 🔹 GET ALL USERS (faqat admin)
export const getAllUsers = async (req, res, next) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
};

// 🔹 DELETE USER (faqat admin)
export const deleteUser = async (req, res, next) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    next(err);
  }
};
