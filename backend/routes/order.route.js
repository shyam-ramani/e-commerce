import {
    placeOrder,
    placeOrderStripe,
    placeOrderRazorpay,
    allOrders,
    userOrders,
    updateOrderStatus,
    verifyStripePayment,
} from "../controllers/order.controller.js";
import authUser from "../middleware/auth.js";
import adminAuth from "../middleware/adminAuth.js";
import express from "express";

const orderRouter = express.Router();

// Place Order
orderRouter.post("/placeorder", authUser, placeOrder);
orderRouter.post("/placeorderstripe", authUser, placeOrderStripe);
orderRouter.post("/placeorderrazorpay", authUser, placeOrderRazorpay);

// Get All Orders
orderRouter.get("/allorders", adminAuth, allOrders);
orderRouter.put("/updateorderstatus/:id", adminAuth, updateOrderStatus);

// Get User Orders
orderRouter.get("/userorders", authUser, userOrders);
orderRouter.post("/verifyStripePayment",authUser,verifyStripePayment);


export default orderRouter;