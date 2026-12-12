
import Product from "../models/productModel.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const { title, price, desc, image } = req.body;

    const newProduct = await Product.create({
      title,
      price,
      desc,
      image,
    });

    return res.status(201).json({
      message: "Product yaratildi",
      newProduct,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Product yaratishda xatolik!",
    });
  }
};

// GET ALL PRODUCTS
export const getAllProduct = async (req, res) => {
  try {
    const allProduct = await Product.find();

    return res.status(200).json({
      message: "Barcha productlar",
      allProduct,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Server xatosi!",
    });
  }
};

// GET ONE PRODUCT
export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product topilmadi!",
      });
    }

    return res.status(200).json({
      message: "Product",
      product,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Server xatosi!",
    });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, price, desc, image } = req.body;

    const update_product = await Product.findByIdAndUpdate(
      id,
      {
        title,
        price,
        desc,
        image,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!update_product) {
      return res.status(404).json({
        message: "Product topilmadi!",
      });
    }

    return res.status(200).json({
      message: "Product yangilandi",
      update_product,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Server xatosi!",
    });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const delete_product = await Product.findByIdAndDelete(id);

    if (!delete_product) {
      return res.status(404).json({
        message: "Product topilmadi!",
      });
    }

    return res.status(200).json({
      message: "Product o'chirildi",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Server xatosi!",
    });
  }
};
