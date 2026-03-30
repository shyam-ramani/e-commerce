import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        items: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                },
                name: {
                    type: String,
                },
                price: {
                    type: Number,
                },
                size: {
                    type: String,
                },
                category: {
                    type: String,
                },
                quantity: {
                    type: Number,
                    required: true,
                },
                image: {
                    type: String,
                },
            },
        ],
        amount: {
            type: Number,
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        status: {
            type: String,
  enum: ["pending", "paid", "processing", "shipped", "delivered", "cancelled"],
  default: "pending",
        },
        paymentId: {
            type: String,
            required: true,
        },
        paymentMethod: {
            type: String,
            required: true,
        },
        date: {
            type: Number,
            required: true,
        },
    },
    { timestamps: true }
);

export const orderModel = mongoose.model("Order", orderSchema);