import Category from "../models/categoryModel.js";

// POST
export const createCategory = async (req, res) => {
  try {
    const { title, desc } = req.body;

    const newCategory = await Category.create({
      title,
      desc,
    });

    return res.status(201).json({
      message: "Category yaratildi",
      newCategory,
    });
  } catch (err) {
    return res.status(500).json("Failed server");
  }
};

// GET ALL
export const getAllCategory = async (req, res) => {
  try {
    const allCategory = await Category.find();

    return res.status(200).json({
      message: "Categoriyalar",
      allCategory,
    });
  } catch (err) {
    return res.status(500).json("Failed server");
  }
};

// GET ONE
export const getCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        message: "Bunaqa category topilmadi!",
      });
    }

    return res.status(200).json({
      message: "Category",
      category,
    });
  } catch (err) {
    return res.status(500).json("Failed server");
  }
};

// PUT
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, desc } = req.body;

    const update_category = await Category.findByIdAndUpdate(
      id,
      { title, desc },
      { new: true }
    );

    if (!update_category) {
      return res.status(404).json({
        message: "Bunaqa category topilmadi!",
      });
    }

    return res.status(200).json({
      message: "Category yangilandi",
      update_category,
    });
  } catch (err) {
    return res.status(500).json("Failed server");
  }
};

// DELETE
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const delete_category = await Category.findByIdAndDelete(id);

    if (!delete_category) {
      return res.status(404).json({
        message: "Bunaqa category topilmadi!",
      });
    }

    return res.status(200).json({
      message: "Category o'chirildi",
    });
  } catch (err) {
    return res.status(500).json("Failed server");
  }
};