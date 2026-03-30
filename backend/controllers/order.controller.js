import { orderModel } from "../models/order.model.js";
import { userModel } from "../models/user.model.js";
import Stripe from "stripe";
import Razorpay from "razorpay";
import crypto from "crypto";
// --- Gateway Initialization ---
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// --- Constants ---
const DELIVERY_FEE = 10; // adjust as needed
const FRONTEND_URL = process.env.FRONTEND_URL;
const currency = "usd";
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
        const { origin } = req.headers;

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

        const lineItems = items.map((item) => {
            const price = Number(item.price);

            if (price === undefined || isNaN(price)) {
                throw new Error("Invalid price in items");
            }

            return {
                price_data: {
                    currency: "usd",
                    product_data: {
                        name: item.name || "Product",
                    },
                    unit_amount: Math.round(price * 100), // ✅ FIXED
                },
                quantity: item.quantity || 1,
            };
        });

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
const verifyStripePayment = async (req, res) => {
    const { orderId, success } = req.body;
    const userId = req.user.id;

    try {
        const order = await orderModel.findById(orderId);

        if (!order) {
            return res.status(404).json({ success: false });
        }

        if (success === "true") {
            order.status = "paid";
            order.paymentId = "stripe_paid";
            await order.save();

            await userModel.findByIdAndUpdate(userId, { cartData: {} });

            return res.json({ success: true });
        } else {
            order.status = "payment_failed";
            await order.save();

            return res.json({ success: false });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false });
    }
};

// ─────────────────────────────────────────────
// @route   POST /api/order/placeorderrazorpay
// @desc    Create a Razorpay order
// @access  Private (authUser)
// ─────────────────────────────────────────────

const placeOrderRazorpay = async (req, res) => {
    try {
        const { items, amount, address, name, email, phone } = req.body;

        // ✅ Save order (guest)
        const newOrder = new orderModel({
            items,
            amount,
            address,
            name,
            email,
            phone,
            isGuest: true,
            status: "pending",
            paymentMethod: "Razorpay",
        });

        await newOrder.save();

        // ✅ Create Razorpay order
        const razorpayOrder = await razorpay.orders.create({
            amount: amount * 100,
            currency: "INR",
            receipt: newOrder._id.toString(),
        });

        res.json({
            success: true,
            orderId: newOrder._id,
            razorpayOrderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            key: process.env.RAZORPAY_KEY_ID,
        });

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const verifyRazorpay = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderId,
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest("hex");

        if (expectedSignature === razorpay_signature) {
            // ✅ Payment verified → update order
            const order = await orderModel.findByIdAndUpdate(
                orderId,
                {
                    paymentId: razorpay_payment_id,
                    status: "paid",
                },
                { new: true }
            );

            return res.json({ success: true, order });
        } else {
            return res.json({ success: false, message: "Invalid signature" });
        }

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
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
            "paid",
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
    verifyStripePayment
};