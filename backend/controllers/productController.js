const mongoose = require("mongoose");
const Product = require("../models/Product");

const fallbackProducts = [
    {
        _id: "fallback-1",
        id: "fallback-1",
        name: "Flash Air Buds",
        category: "Earbuds",
        description: "Reliable earbuds for everyday listening.",
        price: 2499,
        oldPrice: 2999,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80",
        stock: 24,
        rating: 4.6
    },
    {
        _id: "fallback-2",
        id: "fallback-2",
        name: "Bass Max Headphones",
        category: "Headphones",
        description: "Deep immersive sound with long battery life.",
        price: 3999,
        oldPrice: 4999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        stock: 18,
        rating: 4.5
    },
    {
        _id: "fallback-3",
        id: "fallback-3",
        name: "Mini Boom Speaker",
        category: "Speakers",
        description: "Portable speaker with punchy output.",
        price: 3299,
        oldPrice: 3899,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
        stock: 14,
        rating: 4.7
    },
    {
        _id: "fallback-4",
        id: "fallback-4",
        name: "Smart Fit Watch",
        category: "Smart Watches",
        description: "Fitness-focused smartwatch with elegant design.",
        price: 5299,
        oldPrice: 6499,
        image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=800&q=80",
        stock: 22,
        rating: 4.4
    },
    {
        _id: "fallback-5",
        id: "fallback-5",
        name: "Pro Gaming Mouse",
        category: "Gaming",
        description: "High-precision gaming mouse for responsive play.",
        price: 2899,
        oldPrice: 3499,
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80",
        stock: 27,
        rating: 4.8
    },
    {
        _id: "fallback-6",
        id: "fallback-6",
        name: "Wireless Charger",
        category: "Accessories",
        description: "Fast wireless charging with a clean, minimal look.",
        price: 1499,
        oldPrice: 1899,
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
        stock: 30,
        rating: 4.3
    }
];

function getFallbackProductCatalog() {
    return fallbackProducts.map((product) => ({
        ...product,
        name: product.name,
        category: product.category,
        price: Number(product.price),
        oldPrice: Number(product.oldPrice),
        stock: Number(product.stock),
        rating: Number(product.rating)
    }));
}

async function listProducts(req, res, next) {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.json({
                success: true,
                count: fallbackProducts.length,
                data: getFallbackProductCatalog()
            });
        }

        const { category, search } = req.query;
        const filter = {};

        if (category) {
            filter.category = category;
        }

        if (search) {
            const expression = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
            filter.$or = [{ name: expression }, { category: expression }];
        }

        const products = await Product.find(filter).sort({ createdAt: 1 }).lean();
        return res.json({ success: true, count: products.length, data: products });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to load products",
            error: error.message
        });
    }
}

async function getProduct(req, res, next) {
    try {
        if (mongoose.connection.readyState !== 1) {
            const product = getFallbackProductCatalog().find((item) => String(item.id) === String(req.params.id) || String(item._id) === String(req.params.id));
            if (!product) {
                return res.status(404).json({ success: false, message: "Product not found" });
            }
            return res.json({ success: true, data: product });
        }

        const product = await Product.findById(req.params.id).lean();
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        return res.json({ success: true, data: product });
    } catch (error) {
        error.statusCode = 400;
        return next(error);
    }
}

module.exports = { listProducts, getProduct };
