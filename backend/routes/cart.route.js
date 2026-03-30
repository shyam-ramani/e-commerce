import express from "express";
import authUser from "../middleware/auth.js";
import { addToCart, updateCart, getUserCart } from "../controllers/cart.controller.js";

const cartRouter = express.Router();

// Add to Cart
cartRouter.post("/add", authUser, addToCart);
cartRouter.post("/update", authUser, updateCart);
cartRouter.get("/mycart", authUser, getUserCart);

export default cartRouter;