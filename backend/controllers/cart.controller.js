import { userModel } from "../models/user.model.js";
import { productModel } from "../models/product.model.js";

// ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, size } = req.body;
    const userId = req.user.id;

    if (!size) {
      return res.status(400).json({ success: false, message: "Size is required" });
    }

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const productData = await productModel.findById(productId);
    if (!productData) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // Convert Map to plain object for safe manipulation
    let cartData = Object.fromEntries(userData.cartData || new Map());

    if (!cartData[productId]) cartData[productId] = {};
    if (!cartData[productId][size]) cartData[productId][size] = 0;
    cartData[productId][size] += quantity;

    await userModel.findByIdAndUpdate(userId, { $set: { cartData } });

    res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      cart: cartData,
    });
  } catch (error) {
    console.log("addToCart ERROR:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// UPDATE CART
const updateCart = async (req, res) => {
  try {
    const { productId, quantity, size } = req.body;
    const userId = req.user.id;

    if (!productId || !size || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: "productId, size, and quantity are required",
      });
    }

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Convert Map to plain object for safe manipulation
    let cartData = Object.fromEntries(userData.cartData || new Map());

    if (quantity <= 0) {
      if (cartData[productId]) {
        delete cartData[productId][size];
        if (Object.keys(cartData[productId]).length === 0) {
          delete cartData[productId];
        }
      }
    } else {
      if (!cartData[productId]) cartData[productId] = {};
      cartData[productId][size] = quantity;
    }

    await userModel.findByIdAndUpdate(userId, { $set: { cartData } });

    res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      cart: cartData,
    });
  } catch (error) {
    console.log("updateCart ERROR:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// GET USER CART
const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Convert Map to plain object before sending to frontend
    const cart = Object.fromEntries(userData.cartData || new Map());

    res.status(200).json({ success: true, cart });
  } catch (error) {
    console.log("getUserCart ERROR:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export { addToCart, updateCart, getUserCart };