
import { Router } from "express";

import {
  createProduct,
  getAllProduct,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import {
  verifyToken,
  isAdmin,
} from "../middlewares/authMiddleware.js";

const route = Router();

route.post("/product", verifyToken, isAdmin, createProduct);
route.get("/product", getAllProduct);
route.get("/product/:id", getProduct);
route.put("/product/:id", verifyToken, isAdmin, updateProduct);
route.delete("/product/:id", verifyToken, isAdmin, deleteProduct);

export default route;
