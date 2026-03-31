import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/user.route.js";
import productRouter from "./routes/product.route.js";
import cartRouter from "./routes/cart.route.js";
import orderRouter from "./routes/order.route.js";

const port = process.env.PORT || 5000;
const app = express();

// Connect Database
connectDB();
connectCloudinary();

// Middlewares
app.use(cors({
  origin: true, 
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/api/user", userRouter);
app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
// Test Route

app.get("/", (req, res) => {
  res.send("API Working 🚀");
});

// Start Server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});