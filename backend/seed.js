require("dotenv").config();
const connectDatabase = require("./config/db");
const Product = require("./models/Product");

const categories = {
    Earbuds: ["Flash Air Buds", "Bass Pro Earbuds", "Neon Wireless Buds", "Purple Air Earbuds", "Crystal Sound Buds", "Ultra Bass Earbuds", "Pro Wireless Buds", "Air Beat Earbuds"],
    Headphones: ["Flash Pro Headphones", "Bass Max Headphones", "Studio Wireless Headphones", "Purple Sound Headphones", "Elite Music Headphones", "Ultra Pro Headphones", "Gaming Headphones", "Premium Audio Headphones"],
    Speakers: ["Mini Boom Speaker", "Bass Blast Speaker", "Party Box Speaker", "Wireless Music Speaker", "Crystal Sound Speaker", "Portable Boom Speaker", "Ultra Bass Speaker", "Premium Bluetooth Speaker"],
    "Smart Watches": ["Smart Fit Watch", "Ultra Smart Watch", "Active Pro Watch", "Neo Smart Watch", "Health Plus Watch", "Sport Smart Watch", "Infinity Smart Watch", "Elite Smart Watch"],
    Gaming: ["Pro Gaming Mouse", "RGB Gaming Keyboard", "Gaming Headset", "Speed Gaming Mouse", "RGB Mouse Pad", "Gaming Controller", "Mechanical Keyboard", "Pro Gaming Combo"],
    Accessories: ["Fast Charging Cable", "Wireless Charger", "Power Bank", "USB Hub", "Type-C Adapter", "Phone Stand", "Premium Charging Cable", "Mobile Holder"]
};

const images = {
    Earbuds: ["https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80"],
    Headphones: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80"],
    Speakers: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80"],
    "Smart Watches": ["https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"],
    Gaming: ["https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80"],
    Accessories: ["https://images.unsplash.com/photo-1609592424984-7f2a3f0e5f9c?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"]
};

async function seed() {
    await connectDatabase();
    const products = [];
    let index = 0;

    for (const [category, names] of Object.entries(categories)) {
        for (let i = 0; i < 40; i += 1) {
            const price = 499 + ((i * 137 + index * 211) % 4200);
            products.push({
                name: `${names[i % names.length]} ${Math.floor(i / names.length) + 1}`,
                category,
                description: `Reliable ${category.toLowerCase()} designed for modern everyday use.`,
                price,
                oldPrice: Math.round(price * 1.2),
                image: images[category][i % images[category].length],
                stock: 20 + (i % 31),
                rating: Number((4 + ((i * 7) % 10) / 10).toFixed(1))
            });
        }
        index += 1;
    }

    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
    process.exit(0);
}

seed().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
