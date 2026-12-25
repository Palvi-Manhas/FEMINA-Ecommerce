
import express from "express";

import {
  getProducts,
  getSingleProduct,
  addProduct,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getSingleProduct);

// Add product (Admin only)
router.post("/", protect, adminOnly, addProduct);

// Update product (Admin only)
router.put("/:id", protect, adminOnly, updateProduct);

// Delete product (Admin only)
router.delete("/:id", protect, adminOnly, deleteProduct);

export default router;
