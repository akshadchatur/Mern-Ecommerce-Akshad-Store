import express from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// Create Product
router.post("/add", createProduct);

// Get All Products
router.get("/", getProducts);

// Get Single Product by ID
router.get("/:id", getProductById);   // ← Correct

// Update Product
router.put("/update/:id", updateProduct);

// Delete Product
router.delete("/delete/:id", deleteProduct);

export default router;