const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    category: {
        type: String,
        required: true,
        enum: ["Earbuds", "Headphones", "Speakers", "Smart Watches", "Gaming", "Accessories"]
    },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 1 },
    oldPrice: { type: Number, required: true, min: 1 },
    image: { type: String, required: true, trim: true },
    stock: { type: Number, required: true, min: 0, default: 20 },
    rating: { type: Number, min: 0, max: 5, default: 4.5 }
}, { timestamps: { createdAt: true, updatedAt: false } });

productSchema.index({ category: 1 });
productSchema.index({ name: "text", category: "text" });

module.exports = mongoose.model("Product", productSchema);
