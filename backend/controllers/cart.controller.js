import { userModel } from "../models/user.model.js";
import { productModel } from "../models/product.model.js";

// ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, size } = req.body;
    const userId = req.user.id;

    if (!productId || !size) {
      return res.status(400).json({
        success: false,
        message: "ProductId and size are required",
      });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    let cartData = user.cartData || {};

    if (!cartData[productId]) cartData[productId] = {};
    if (!cartData[productId][size]) cartData[productId][size] = 0;

    cartData[productId][size] += quantity;

    await userModel.findByIdAndUpdate(userId, { cartData });

    return res.status(200).json({
      success: true,
      message: "Product added to cart",
      cart: cartData,
    });

  } catch (error) {
    console.log("addToCart ERROR:", error);
    return res.status(500).json({ success: false, message: error.message });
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
        message: "productId, size and quantity required",
      });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let cartData = user.cartData || {};

    if (quantity <= 0) {
      if (cartData[productId] && cartData[productId][size]) {
        delete cartData[productId][size];

        if (Object.keys(cartData[productId]).length === 0) {
          delete cartData[productId];
        }
      }
    } else {
      if (!cartData[productId]) cartData[productId] = {};
      cartData[productId][size] = quantity;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    return res.status(200).json({
      success: true,
      message: "Cart updated",
      cart: cartData,
    });

  } catch (error) {
    console.log("updateCart ERROR:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};


// GET USER CART
const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      cart: user.cartData || {},
    });

  } catch (error) {
    console.log("getUserCart ERROR:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart };