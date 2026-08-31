require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const connectDatabase = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const userRoutes = require("./routes/userRoutes");
const { paymentWebhook } = require("./controllers/paymentController");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5000";
const reactBuildPath = path.join(__dirname, "..", "frontend", "dist");

const allowedOrigins = [
    frontendUrl,
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://localhost:8080",
    "http://127.0.0.1:8080"
].filter(Boolean);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error("CORS origin is not allowed"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: true, legacyHeaders: false }));
app.post("/api/payment/webhook", express.raw({ type: "application/json" }), paymentWebhook);
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => {
    const mongoose = require("mongoose");
    res.json({
        success: true,
        database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
    });
});

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/users", userRoutes);
app.use("/api", notFound);

if (process.env.NODE_ENV === "production") {
    app.use("/app", express.static(reactBuildPath));
    app.get("/app/*", (req, res) => res.sendFile(path.join(reactBuildPath, "index.html")));
}

app.use(express.static(path.join(__dirname, "..")));
app.use((err, req, res, next) => {
    if (req.originalUrl.startsWith("/api/")) {
        return res.status(err.status || 500).json({
            success: false,
            message: err.message || "Internal server error"
        });
    }
    return next(err);
});
app.use(errorHandler);

const port = Number(process.env.PORT) || 5000;

async function start() {
    try {
        await connectDatabase();
        console.log("MongoDB connected");
    } catch (error) {
        console.warn(`Database unavailable: ${error.message}. Starting with JSON fallback products.`);
    }

    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

if (require.main === module) {
    start();
}

module.exports = app;
