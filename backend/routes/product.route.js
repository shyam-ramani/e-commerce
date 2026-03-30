import express from "express";
import { addProduct, listProducts, removeProduct, updateProduct, singleProduct } from "../controllers/product.controller.js";
import { upload } from "../middleware/multer.js";
import adminAuth from "../middleware/adminAuth.js";

const productRouter = express.Router();

// Add Product
productRouter.post(
  "/add",
  adminAuth,
  upload.array("images", 5), // 👈 upload 5 images
  addProduct
);

// List Products
productRouter.get("/list", listProducts);

// Remove Product
productRouter.delete("/remove/:id", adminAuth, removeProduct);

// Update Product
productRouter.put("/update/:id", adminAuth, updateProduct);

// Single Product
productRouter.get("/single/:id", singleProduct);

export default productRouter;