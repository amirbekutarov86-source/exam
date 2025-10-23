import Car from "../models/Car.js";
import Category from "../models/Category.js";

// 🔹 CREATE CAR (faqat admin)
export const createCar = async (req, res, next) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const { name, model, price, color, category } = req.body;

    const cat = await Category.findById(category);
    if (!cat) return res.status(404).json({ message: "Category not found" });

    const car = await Car.create({
      name,
      model,
      price,
      color,
      category,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Car created successfully",
      car,
    });
  } catch (err) {
    next(err);
  }
};

// 🔹 GET ALL CARS (barcha foydalanuvchilar)
export const getCars = async (req, res, next) => {
  try {
    const cars = await Car.find()
      .populate("category", "name")
      .populate("createdBy", "username");
    res.status(200).json(cars);
  } catch (err) {
    next(err);
  }
};

// 🔹 GET ONE CAR
export const getCarById = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id)
      .populate("category", "name description")
      .populate("createdBy", "username email");

    if (!car) return res.status(404).json({ message: "Car not found" });

    res.status(200).json(car);
  } catch (err) {
    next(err);
  }
};

// 🔹 UPDATE CAR (faqat admin)
export const updateCar = async (req, res, next) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!car) return res.status(404).json({ message: "Car not found" });

    res.status(200).json({
      message: "Car updated successfully",
      car,
    });
  } catch (err) {
    next(err);
  }
};

// 🔹 DELETE CAR (faqat admin)
export const deleteCar = async (req, res, next) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });

    res.status(200).json({ message: "Car deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// 🔹 GET CARS BY CATEGORY ID
export const getCarsByCategory = async (req, res, next) => {
  try {
    const cars = await Car.find({ category: req.params.id }).populate(
      "category",
      "name"
    );

    if (!cars.length)
      return res
        .status(404)
        .json({ message: "No cars found for this category" });

    res.status(200).json(cars);
  } catch (err) {
    next(err);
  }
};
