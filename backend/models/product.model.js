import mongoose from "mongoose";

const variantSchema = new mongoose.Schema({
  size: {
    type: String,
    required: true,
  },
  images: {
    type: [String], // 🔥 multiple images per variant
    required: true,
  },
  stock: {
    type: Number,
    default: 0,
  }
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },

    image: {
      type: [String], // 🔥 TOP LEVEL IMAGES (VERY IMPORTANT)
      required: true,
    },

    variants: [variantSchema], // optional but powerful

    category: { type: String, required: true },
    subCategory: { type: String, required: true },
    bestseller: { type: Boolean, required: true },

    date: { type: Number, required: true },
  },
  { timestamps: true }
);

export const productModel = mongoose.model("Product", productSchema);