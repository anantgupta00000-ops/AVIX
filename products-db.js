/**
 * AVIX Products Database
 * Centralized product management system with structured product data
 */

const PRODUCTS_DATA = [
    {
        id: 1,
        name: "Flash Premium Wireless Earbuds",
        category: "Earbuds",
        price: 2999,
        oldPrice: 4999,
        image: "Bluetooth Earbuds Bluetooth Earphones High-fidelity Bluetooth Headphones Support Loss Audio.jfif",
        description: "Premium wireless earbuds with excellent sound quality and noise cancellation",
        shortDescription: "High-fidelity wireless earbuds with noise cancellation",
        rating: 4.5,
        reviews: 248,
        features: [
            "Active Noise Cancellation",
            "30-hour battery life",
            "Premium sound quality",
            "Water-resistant design",
            "Fast charging capability",
            "Comfortable fit for long hours"
        ],
        specifications: {
            "Bluetooth Version": "5.2",
            "Battery Life": "30 hours",
            "Charging Time": "2 hours",
            "Weight": "85g",
            "Color": "Black",
            "Warranty": "1 Year",
            "Water Resistance": "IPX5"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 2,
        name: "Boult Audio Maverick Gaming TWS Earbuds",
        category: "Earbuds",
        price: 2399,
        oldPrice: 3999,
        image: "Boult Audio maverick gaming tws earbuds.jfif",
        description: "Gaming-focused earbuds with low latency and immersive sound",
        shortDescription: "Optimized for gaming with 60ms low latency",
        rating: 4.6,
        reviews: 312,
        features: [
            "60ms gaming mode latency",
            "Immersive 3D sound",
            "Dual microphone noise cancellation",
            "35-hour battery life",
            "Quick charge - 10 min for 2 hours",
            "RGB LED design"
        ],
        specifications: {
            "Bluetooth Version": "5.3",
            "Battery Life": "35 hours",
            "Gaming Mode Latency": "60ms",
            "Charging Time": "1.5 hours",
            "Weight": "88g",
            "Color": "Black with RGB",
            "Warranty": "1 Year",
            "Water Resistance": "IPX4"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 3,
        name: "Neon Blue Wireless Earbuds",
        category: "Earbuds",
        price: 3949,
        oldPrice: 5999,
        image: "download (3).jfif",
        description: "Vibrant neon blue earbuds with premium acoustic performance",
        shortDescription: "Stylish neon design with premium sound quality",
        rating: 4.4,
        reviews: 156,
        features: [
            "Vibrant neon blue finish",
            "Premium drivers for rich sound",
            "Touch control support",
            "25-hour battery life",
            "Lightweight and portable",
            "Sweat and rain resistant"
        ],
        specifications: {
            "Bluetooth Version": "5.1",
            "Battery Life": "25 hours",
            "Charging Time": "2 hours",
            "Weight": "82g",
            "Color": "Neon Blue",
            "Warranty": "1 Year",
            "Water Resistance": "IPX4"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 4,
        name: "Realme Wireless Earbuds Pro",
        category: "Earbuds",
        price: 1699,
        oldPrice: 2999,
        image: "Realme Wireless Earbuds Product Advertising Design _ Savage Arun.jfif",
        description: "Affordable wireless earbuds with solid performance and battery life",
        shortDescription: "Budget-friendly earbuds with excellent value",
        rating: 4.3,
        reviews: 489,
        features: [
            "Powerful bass drivers",
            "20-hour battery life",
            "Fast charging technology",
            "Ergonomic ear tips",
            "Stable Bluetooth connection",
            "Dual-mic call quality"
        ],
        specifications: {
            "Bluetooth Version": "5.0",
            "Battery Life": "20 hours",
            "Charging Time": "2.5 hours",
            "Weight": "80g",
            "Color": "Black",
            "Warranty": "6 Months",
            "Water Resistance": "IPX3"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "1-2 business days"
    },
    {
        id: 5,
        name: "Boult Audio Premium Headphones",
        category: "Headphones",
        price: 4899,
        oldPrice: 7999,
        image: "PurpleAesthetic .jfif",
        description: "Premium over-ear headphones with superior comfort and sound",
        shortDescription: "Professional-grade headphones with active noise cancellation",
        rating: 4.7,
        reviews: 234,
        features: [
            "Active Noise Cancellation",
            "40-hour battery life",
            "Comfortable ear cushions",
            "Foldable design for portability",
            "3.5mm jack connectivity",
            "Built-in microphone for calls"
        ],
        specifications: {
            "Bluetooth Version": "5.2",
            "Battery Life": "40 hours",
            "Driver Size": "40mm",
            "Charging Time": "2 hours",
            "Weight": "250g",
            "Color": "Purple",
            "Warranty": "1 Year",
            "Frequency Response": "20Hz-20kHz"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 6,
        name: "Flash Professional Headphones",
        category: "Headphones",
        price: 3992,
        oldPrice: 5999,
        image: "download.jfif",
        description: "Professional audio headphones suitable for music production and listening",
        shortDescription: "Studio-quality sound with precision audio",
        rating: 4.5,
        reviews: 178,
        features: [
            "Flat frequency response",
            "Detachable cable design",
            "Professional-grade drivers",
            "30-hour battery life",
            "Comfortable for extended wear",
            "Includes audio cable and adapter"
        ],
        specifications: {
            "Bluetooth Version": "5.1",
            "Battery Life": "30 hours",
            "Driver Size": "40mm",
            "Charging Time": "2.5 hours",
            "Weight": "260g",
            "Color": "Black",
            "Warranty": "1 Year",
            "Frequency Response": "20Hz-20kHz"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 7,
        name: "Candy Bila Kids Headphones",
        category: "Headphones",
        price: 1979,
        oldPrice: 2999,
        image: "Candy Bila Kids Headphones – Cute Pink & Lavender Wired Headphones 🎧.jfif",
        description: "Kid-friendly headphones with volume-limiting technology for safety",
        shortDescription: "Safe and comfortable headphones designed for children",
        rating: 4.2,
        reviews: 342,
        features: [
            "Volume-limiting technology (85dB max)",
            "Colorful design options",
            "Padded ear cups",
            "Adjustable headband",
            "3.5mm wired connection",
            "Durable construction"
        ],
        specifications: {
            "Connection Type": "3.5mm Wired",
            "Max Volume": "85dB",
            "Cable Length": "1.2m",
            "Weight": "120g",
            "Color": "Pink & Lavender",
            "Warranty": "6 Months",
            "Age Group": "3-10 years"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "1-2 business days"
    },
    {
        id: 8,
        name: "Lavender Aesthetic Wireless Earbuds",
        category: "Earbuds",
        price: 5989,
        oldPrice: 8999,
        image: "Lavender.jfif",
        description: "Premium lavender-colored earbuds with ultra-premium audio quality",
        shortDescription: "Luxury earbuds with premium craftsmanship",
        rating: 4.8,
        reviews: 167,
        features: [
            "Premium materials and finish",
            "Superior audio drivers",
            "Advanced noise cancellation",
            "45-hour battery life",
            "Wireless charging case",
            "Premium packaging"
        ],
        specifications: {
            "Bluetooth Version": "5.3",
            "Battery Life": "45 hours",
            "Charging Time": "1.5 hours",
            "Weight": "90g",
            "Color": "Lavender",
            "Warranty": "2 Years",
            "Case Charging": "Wireless"
        },
        warranty: "2 Years Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 9,
        name: "Realme Premium Audio Earbuds",
        category: "Earbuds",
        price: 6399,
        oldPrice: 9999,
        image: "Realme Wireless Earbuds Product Advertising Design _ Savage Arun.jfif",
        description: "Latest model with cutting-edge audio technology and features",
        shortDescription: "Flagship earbuds with latest technology",
        rating: 4.9,
        reviews: 421,
        features: [
            "Spatial audio support",
            "50-hour battery life",
            "Premium build quality",
            "AI-powered noise cancellation",
            "Touch and voice control",
            "Ultra-fast charging"
        ],
        specifications: {
            "Bluetooth Version": "5.3",
            "Battery Life": "50 hours",
            "Charging Time": "1 hour",
            "Weight": "92g",
            "Color": "Premium Black",
            "Warranty": "2 Years",
            "Fast Charge": "10 min for 5 hours"
        },
        warranty: "2 Years Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    }
];

/**
 * Get all products
 */
function getAllProducts() {
    return PRODUCTS_DATA;
}

/**
 * Get product by ID
 */
function getProductById(id) {
    return PRODUCTS_DATA.find(product => product.id === parseInt(id));
}

/**
 * Get products by category
 */
function getProductsByCategory(category) {
    if (category === 'all') {
        return PRODUCTS_DATA;
    }
    return PRODUCTS_DATA.filter(product => product.category === category);
}

/**
 * Search products by name or description
 */
function searchProducts(query) {
    const searchTerm = query.toLowerCase().trim();
    if (!searchTerm) {
        return PRODUCTS_DATA;
    }
    return PRODUCTS_DATA.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.features.some(feature => feature.toLowerCase().includes(searchTerm))
    );
}

/**
 * Get unique categories
 */
function getCategories() {
    const categories = [...new Set(PRODUCTS_DATA.map(product => product.category))];
    return ['all', ...categories];
}

/**
 * Format price to Indian currency
 */
function formatPrice(value) {
    return `₹${Number(value).toLocaleString("en-IN")}`;
}
