const crypto = require("crypto");
const mongoose = require("mongoose");
const Razorpay = require("razorpay");
const Product = require("../models/Product");
const Order = require("../models/Order");
const { verifyPaymentSignature, verifyWebhookSignature } = require("../utils/paymentVerification");

function httpError(statusCode, message) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

function validateCustomer(customer, shippingAddress) {
    const requiredCustomer = ["name", "email", "phone"];
    const requiredAddress = ["address", "city", "state", "pincode", "country"];
    if (!customer || requiredCustomer.some((field) => !String(customer[field] || "").trim())) {
        throw httpError(400, "Customer name, email and phone are required");
    }
    if (!shippingAddress || requiredAddress.some((field) => !String(shippingAddress[field] || "").trim())) {
        throw httpError(400, "Complete shipping address is required");
    }
    if (!/^\S+@\S+\.\S+$/.test(customer.email)) {
        throw httpError(400, "A valid customer email is required");
    }
}

async function priceCart(items) {
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
        throw httpError(400, "At least one cart item is required");
    }

    const normalized = items.map((item) => ({
        productId: item.productId,
        quantity: Number(item.quantity)
    }));
    if (normalized.some((item) => !mongoose.isValidObjectId(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99)) {
        throw httpError(400, "Each item needs a valid product ID and quantity");
    }

    const products = await Product.find({ _id: { $in: normalized.map((item) => item.productId) } }).lean();
    if (products.length !== normalized.length) {
        throw httpError(400, "One or more products are no longer available");
    }

    const productMap = new Map(products.map((product) => [product._id.toString(), product]));
    const pricedItems = normalized.map((item) => {
        const product = productMap.get(item.productId.toString());
        if (product.stock < item.quantity) {
            throw httpError(409, `${product.name} does not have enough stock`);
        }
        return {
            product: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            quantity: item.quantity
        };
    });

    const subtotal = pricedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 2000 ? 0 : 99;
    return { items: pricedItems, subtotal, shipping, total: subtotal + shipping };
}

function razorpayClient() {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
        throw httpError(503, "Razorpay is not configured. Add test keys to backend/.env");
    }
    return new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
}

function newOrderNumber() {
    return `ORD-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

async function createPaymentOrder(req, res, next) {
    try {
        const { items, customer, shippingAddress } = req.body;
        validateCustomer(customer, shippingAddress);
        const priced = await priceCart(items);
        const razorpay = razorpayClient();
        const orderNumber = newOrderNumber();
        const razorpayOrder = await razorpay.orders.create({ amount: priced.total * 100, currency: "INR", receipt: orderNumber });
        const order = await Order.create({
            orderNumber,
            items: priced.items,
            subtotal: priced.subtotal,
            shipping: priced.shipping,
            total: priced.total,
            currency: "INR",
            customerName: customer.name.trim(),
            customerEmail: customer.email.trim().toLowerCase(),
            customerPhone: customer.phone.trim(),
            shippingAddress,
            razorpayOrderId: razorpayOrder.id,
            paymentStatus: "pending",
            orderStatus: "pending"
        });

        res.status(201).json({ success: true, data: { orderId: order._id, orderNumber, razorpayOrderId: razorpayOrder.id, amount: razorpayOrder.amount, currency: razorpayOrder.currency, keyId: process.env.RAZORPAY_KEY_ID } });
    } catch (error) {
        next(error);
    }
}

async function markOrderPaid(order, paymentId, signature) {
    if (order.paymentStatus === "paid") {
        return order;
    }

    const session = await mongoose.startSession();
    try {
        let updatedOrder;
        await session.withTransaction(async () => {
                updatedOrder = await Order.findOneAndUpdate(
                    { _id: order._id, paymentStatus: { $ne: "paid" } },
                    { paymentStatus: "paid", orderStatus: "confirmed", razorpayPaymentId: paymentId, razorpaySignature: signature },
                    { new: true, session }
                );

                if (!updatedOrder) {
                    return;
                }

            for (const item of order.items) {
                const result = await Product.updateOne({ _id: item.product, stock: { $gte: item.quantity } }, { $inc: { stock: -item.quantity } }, { session });
                if (result.modifiedCount !== 1) {
                    throw httpError(409, `${item.name} is out of stock`);
                }
            }
        });
        return updatedOrder || await Order.findById(order._id);
    } finally {
        await session.endSession();
    }
}

async function verifyPayment(req, res, next) {
    try {
        const { razorpay_order_id: razorpayOrderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = req.body;
        if (!razorpayOrderId || !paymentId || !signature || !verifyPaymentSignature(razorpayOrderId, paymentId, signature)) {
            return res.status(400).json({ success: false, message: "Payment signature verification failed" });
        }
        const order = await Order.findOne({ razorpayOrderId });
        if (!order) {
            return res.status(404).json({ success: false, message: "Internal order not found" });
        }
        const updatedOrder = await markOrderPaid(order, paymentId, signature);
        res.json({ success: true, data: { orderId: updatedOrder._id, orderNumber: updatedOrder.orderNumber, paymentId: updatedOrder.razorpayPaymentId, amount: updatedOrder.total, email: updatedOrder.customerEmail } });
    } catch (error) {
        next(error);
    }
}

async function paymentWebhook(req, res, next) {
    try {
        const signature = req.headers["x-razorpay-signature"];
        if (!process.env.RAZORPAY_WEBHOOK_SECRET || !verifyWebhookSignature(req.body, signature)) {
            return res.status(400).json({ success: false, message: "Invalid webhook signature" });
        }
        const event = JSON.parse(req.body.toString("utf8"));
        const payment = event.payload?.payment?.entity;
        if (event.event === "payment.captured" || event.event === "payment.authorized") {
            const order = await Order.findOne({ razorpayOrderId: payment?.order_id });
            if (order && payment?.id) {
                await markOrderPaid(order, payment.id, order.razorpaySignature);
            }
        } else if (event.event === "payment.failed" && payment?.order_id) {
            await Order.findOneAndUpdate({ razorpayOrderId: payment.order_id, paymentStatus: "pending" }, { paymentStatus: "failed" });
        }
        res.json({ success: true, received: true });
    } catch (error) {
        next(error);
    }
}

module.exports = { createPaymentOrder, verifyPayment, paymentWebhook };
