import { v2 as cloudinary } from "cloudinary";
import { productModel } from "../models/product.model.js";
import fs from "fs";

// ADD PRODUCT


const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      bestseller,
      sizes,
    } = req.body;

    console.log("FILES:", req.files);

    // ✅ SAFE SIZE PARSE
    let parsedSizes = [];
    if (sizes) {
      try {
        parsedSizes =
          typeof sizes === "string" ? JSON.parse(sizes) : sizes;
      } catch (err) {
        return res.status(400).json({
          success: false,
          message: "Invalid sizes format",
        });
      }
    }

    // ✅ IMAGE CHECK
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Images are required",
      });
    }

    // ✅ UPLOAD IMAGES
    const imageUrls = [];

    for (let file of req.files) {
      const result = await cloudinary.uploader.upload(file.path);
      imageUrls.push(result.secure_url);

      // ✅ SAFE DELETE
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    }

    // ✅ CREATE VARIANTS
    const variants = parsedSizes.map((size) => ({
      size,
      images: imageUrls,
      stock: 10,
    }));

    // ✅ CREATE PRODUCT
    const product = await productModel.create({
      name,
      description,
      price: Number(price) || 0,
      category,
      subCategory,
      bestseller,
      date: Date.now(),
      image: imageUrls,
      variants,
    });

    return res.status(200).json({
      success: true,
      message: "Product Added Successfully",
      product,
    });

  } catch (error) {
    console.log("Add Product Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// LIST PRODUCTS
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Products Fetched Successfully",
      products,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};



// REMOVE PRODUCT
const removeProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await productModel.findByIdAndDelete(id);

    res.status(200).json({
      message: "Product Removed Successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};



// SINGLE PRODUCT
const singleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel.findById(id);

    res.status(200).json({
      message: "Product fetched successfully",
      product,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};



// UPDATE PRODUCT
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProduct = await productModel.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Product Updated Successfully",
      updatedProduct,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


export {
  addProduct,
  listProducts,
  removeProduct,
  updateProduct,
  singleProduct,
};