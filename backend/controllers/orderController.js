const mongoose = require("mongoose");
const Order = require("../models/Order");

async function getOrder(req, res, next) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: "Invalid order ID" });
        }

        const order = await Order.findById(req.params.id).lean();
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        const requestedEmail = String(req.query.email || "").trim().toLowerCase();
        if (!requestedEmail || requestedEmail !== order.customerEmail.toLowerCase()) {
            return res.status(403).json({ success: false, message: "Order access is not authorized" });
        }

        res.json({
            success: true,
            data: {
                id: order._id,
                orderNumber: order.orderNumber,
                items: order.items,
                subtotal: order.subtotal,
                shipping: order.shipping,
                total: order.total,
                currency: order.currency,
                customerName: order.customerName,
                customerEmail: order.customerEmail,
                paymentStatus: order.paymentStatus,
                orderStatus: order.orderStatus,
                createdAt: order.createdAt
            }
        });
    } catch (error) {
        next(error);
    }
}

module.exports = { getOrder };
