import { orderModel } from "../models/order.model.js";
import { userModel } from "../models/user.model.js";
import Stripe from "stripe";
import Razorpay from "razorpay";

// --- Gateway Initialization ---
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// --- Constants ---
const DELIVERY_FEE = 10; // adjust as needed
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5000";

// ─────────────────────────────────────────────
// @route   POST /api/order/placeorder
// @desc    Place order using Cash on Delivery
// @access  Private (authUser)
// ─────────────────────────────────────────────
const placeOrder = async (req, res) => {
    try {
        const { items, amount, address } = req.body;
        const userId = req.user.id;

        const newOrder = new orderModel({
            userId,
            items,
            amount,
            address,
            status: "pending",
            paymentId: "COD",
            paymentMethod: "COD",
            date: Date.now(),
        });

        await newOrder.save();

        // Clear the user's cart after placing order
        await userModel.findByIdAndUpdate(userId, { cartData: {} });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order: newOrder,
        });
    } catch (error) {
        console.error("placeOrder error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// ─────────────────────────────────────────────
// @route   POST /api/order/placeorderstripe
// @desc    Create a Stripe Checkout session
// @access  Private (authUser)
// ─────────────────────────────────────────────
const placeOrderStripe = async (req, res) => {
    try {
        const { items, amount, address } = req.body;
        const userId = req.user.id;

        // Save order with payment pending
        const newOrder = new orderModel({
            userId,
            items,
            amount,
            address,
            status: "pending",
            paymentId: "stripe_pending",
            paymentMethod: "Stripe",
            date: Date.now(),
        });

        await newOrder.save();

        // Build Stripe line items from order items
        const lineItems = items.map((item) => ({
            price_data: {
                currency: "usd",
                product_data: {
                    name: item.productId?.name || `Product (${item.productId})`,
                },
                unit_amount: Math.round((item.price || amount / items.length) * 100),
            },
            quantity: item.quantity,
        }));

        // Add delivery fee as a separate line item
        lineItems.push({
            price_data: {
                currency: "usd",
                product_data: { name: "Delivery Fee" },
                unit_amount: DELIVERY_FEE * 100,
            },
            quantity: 1,
        });

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: lineItems,
            mode: "payment",
            success_url: `${FRONTEND_URL}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${FRONTEND_URL}/verify?success=false&orderId=${newOrder._id}`,
            metadata: { orderId: newOrder._id.toString(), userId },
        });

        return res.status(200).json({ success: true, sessionUrl: session.url });
    } catch (error) {
        console.error("placeOrderStripe error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// ─────────────────────────────────────────────
// @route   POST /api/order/placeorderrazorpay
// @desc    Create a Razorpay order
// @access  Private (authUser)
// ─────────────────────────────────────────────
const placeOrderRazorpay = async (req, res) => {
    try {
        const { items, amount, address } = req.body;
        const userId = req.user.id;

        // Save order with payment pending
        const newOrder = new orderModel({
            userId,
            items,
            amount,
            address,
            status: "pending",
            paymentId: "razorpay_pending",
            paymentMethod: "Razorpay",
            date: Date.now(),
        });

        await newOrder.save();

        // Create Razorpay order (amount in paise)
        const razorpayOrder = await razorpay.orders.create({
            amount: Math.round(amount * 100),
            currency: "INR",
            receipt: newOrder._id.toString(),
            notes: { orderId: newOrder._id.toString(), userId },
        });

        return res.status(200).json({
            success: true,
            razorpayOrderId: razorpayOrder.id,
            orderId: newOrder._id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            keyId: process.env.RAZORPAY_KEY_ID,
        });
    } catch (error) {
        console.error("placeOrderRazorpay error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// ─────────────────────────────────────────────
// @route   GET /api/order/allorders
// @desc    Get all orders (admin panel)
// @access  Private (adminAuth)
// ─────────────────────────────────────────────
const allOrders = async (req, res) => {
    try {
        const orders = await orderModel
            .find()
            .populate("userId", "name email")
            .populate("items.productId", "name image price")
            .sort({ createdAt: -1 });

        return res.status(200).json({ success: true, orders });
    } catch (error) {
        console.error("allOrders error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// ─────────────────────────────────────────────
// @route   GET /api/order/userorders
// @desc    Get logged-in user's orders
// @access  Private (authUser)
// ─────────────────────────────────────────────
const userOrders = async (req, res) => {
    try {
        const userId = req.user.id;

        const orders = await orderModel
            .find({ userId })
            .populate("items.productId", "name image price")
            .sort({ createdAt: -1 });

        return res.status(200).json({ success: true, orders });
    } catch (error) {
        console.error("userOrders error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// ─────────────────────────────────────────────
// @route   PUT /api/order/updateorderstatus/:id
// @desc    Update order status (admin)
// @access  Private (adminAuth)
// ─────────────────────────────────────────────
const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = [
            "pending",
            "processing",
            "shipped",
            "delivered",
            "cancelled",
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
            });
        }

        const order = await orderModel.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        return res.status(200).json({
            success: true,
            message: "Order status updated",
            order,
        });
    } catch (error) {
        console.error("updateOrderStatus error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

export {
    placeOrder,
    placeOrderStripe,
    placeOrderRazorpay,
    allOrders,
    userOrders,
    updateOrderStatus,
};