import Category from "../models/Category.js";

// 🔹 CREATE (faqat admin)
export const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    // faqat admin
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const exist = await Category.findOne({ name });
    if (exist)
      return res.status(400).json({ message: "Category already exists" });

    const category = await Category.create({
      name,
      description,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (err) {
    next(err);
  }
};

// 🔹 GET ALL (hamma ko‘ra oladi)
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().populate("createdBy", "username");
    res.status(200).json(categories);
  } catch (err) {
    next(err);
  }
};

// 🔹 GET ONE
export const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id).populate(
      "createdBy",
      "username email"
    );
    if (!category)
      return res.status(404).json({ message: "Category not found" });

    res.status(200).json(category);
  } catch (err) {
    next(err);
  }
};

// 🔹 UPDATE (faqat admin)
export const updateCategory = async (req, res, next) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!category)
      return res.status(404).json({ message: "Category not found" });

    res.status(200).json({
      message: "Category updated successfully",
      category,
    });
  } catch (err) {
    next(err);
  }
};

// 🔹 DELETE (faqat admin)
export const deleteCategory = async (req, res, next) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category)
      return res.status(404).json({ message: "Category not found" });

    res.status(200).json({ message: "Category deleted successfully" });
  } catch (err) {
    next(err);
  }
};
