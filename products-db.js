/**
 * AVIX Products Database
 * Comprehensive product management system with structured product data
 * All images in .jfif format with proper categorization
 */

const PRODUCTS_DATA = [
    // ========================================
    // EARBUDS & TRUE WIRELESS AUDIO
    // ========================================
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
            "Color": "Purple & White",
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
        category: "Gaming",
        price: 3999,
        oldPrice: 5999,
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
            "Color": "Purple/Pink Gaming",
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
        description: "LED Gaming True Wireless Earbuds with neon blue aesthetic and glowing indicators",
        shortDescription: "Gaming earbuds with neon LED lights and low latency",
        rating: 4.4,
        reviews: 156,
        features: [
            "LED gaming mode with neon lights",
            "Low-latency gaming technology",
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
            "Color": "Black with Neon Blue",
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
            "Color": "Lavender",
            "Warranty": "6 Months",
            "Water Resistance": "IPX3"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "1-2 business days"
    },
    {
        id: 5,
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
        id: 6,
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
    },
    {
        id: 7,
        name: "Vyora Premium Wireless Earbuds",
        category: "Earbuds",
        price: 5500,
        oldPrice: 8000,
        image: "#Vyora_#WirelessEarbuds_#BluetoothEarbuds_#TechGadgets_#PurpleAesthetic_#Electronics_#MusicLover_#AudioGear_#Earbuds_#GadgetStore_#TechAccessories_#ProductPhotography_#NoiseCancelling_#PurpleTech_#WirelessAudio_#N.jfif",
        description: "Vyora premium wireless earbuds with high-fidelity audio and noise isolation",
        shortDescription: "Premium true wireless earbuds with matte finish",
        rating: 4.7,
        reviews: 198,
        features: [
            "Premium matte finish",
            "High-fidelity audio drivers",
            "Noise isolation technology",
            "42-hour battery life",
            "Ergonomic design",
            "Premium packaging"
        ],
        specifications: {
            "Bluetooth Version": "5.2",
            "Battery Life": "42 hours",
            "Charging Time": "2 hours",
            "Weight": "88g",
            "Color": "Lavender Premium",
            "Warranty": "1 Year",
            "Water Resistance": "IPX4"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 8,
        name: "Purple Wireless Earbuds TWS",
        category: "Earbuds",
        price: 2500,
        oldPrice: 3999,
        image: "Purple wireless earbuds.jfif",
        description: "Stylish purple wireless earbuds with minimalist design and reliable connectivity",
        shortDescription: "Compact wireless earbuds in lavender aesthetic",
        rating: 4.2,
        reviews: 287,
        features: [
            "Minimalist design",
            "18-hour battery life",
            "Easy pairing technology",
            "Lightweight and compact",
            "Casual aesthetic",
            "Budget-friendly"
        ],
        specifications: {
            "Bluetooth Version": "5.0",
            "Battery Life": "18 hours",
            "Charging Time": "2.5 hours",
            "Weight": "75g",
            "Color": "Lavender",
            "Warranty": "6 Months",
            "Water Resistance": "IPX3"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "1-2 business days"
    },

    // ========================================
    // HEADPHONES & OVER-EAR AUDIO
    // ========================================
    {
        id: 9,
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
        id: 10,
        name: "Flash Professional Headphones",
        category: "Headphones",
        price: 3992,
        oldPrice: 5999,
        image: "download.jfif",
        description: "Professional audio headphones with gradient iridescent design",
        shortDescription: "Studio-quality sound with gradient aesthetic",
        rating: 4.5,
        reviews: 178,
        features: [
            "Flat frequency response",
            "Detachable cable design",
            "Professional-grade drivers",
            "30-hour battery life",
            "Comfortable for extended wear",
            "Gradient iridescent finish"
        ],
        specifications: {
            "Bluetooth Version": "5.1",
            "Battery Life": "30 hours",
            "Driver Size": "40mm",
            "Charging Time": "2.5 hours",
            "Weight": "260g",
            "Color": "Purple-Blue-Pink Gradient",
            "Warranty": "1 Year",
            "Frequency Response": "20Hz-20kHz"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 11,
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
        id: 12,
        name: "Gradient Iridescent Over-Ear Headphones",
        category: "Headphones",
        price: 4500,
        oldPrice: 6999,
        image: "download (7).jfif",
        description: "Stylish over-ear headphones with decorative flower aesthetic and premium sound",
        shortDescription: "Decorative flower design headphones with premium audio",
        rating: 4.3,
        reviews: 145,
        features: [
            "Decorative floral embellishment",
            "Premium audio drivers",
            "Comfortable padded design",
            "Foldable and portable",
            "Fashion-forward styling",
            "Retro-inspired aesthetic"
        ],
        specifications: {
            "Bluetooth Version": "5.0",
            "Battery Life": "28 hours",
            "Driver Size": "40mm",
            "Charging Time": "2.5 hours",
            "Weight": "240g",
            "Color": "Lavender with Flower",
            "Warranty": "1 Year",
            "Water Resistance": "IPX2"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 13,
        name: "Kawaii Pastel Over-Ear Headphones",
        category: "Headphones",
        price: 2500,
        oldPrice: 3999,
        image: "download (8).jfif",
        description: "Cute pastel purple over-ear headphones with delicate flower design",
        shortDescription: "Kawaii aesthetic headphones with flower detail",
        rating: 4.1,
        reviews: 189,
        features: [
            "Pastel periwinkle color",
            "Delicate floral design",
            "Lightweight construction",
            "Comfortable headband",
            "Cute styling",
            "Budget-friendly"
        ],
        specifications: {
            "Bluetooth Version": "5.0",
            "Battery Life": "24 hours",
            "Driver Size": "38mm",
            "Charging Time": "2 hours",
            "Weight": "200g",
            "Color": "Pastel Purple",
            "Warranty": "6 Months",
            "Water Resistance": "No"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "1-2 business days"
    },
    {
        id: 14,
        name: "DAUIT Gaming Headphones",
        category: "Gaming",
        price: 5500,
        oldPrice: 8499,
        image: "Фиолетовый сетап, фиолетовый рабочий стол с игровыми наушниками.jfif",
        description: "Professional gaming headphones optimized for competitive gaming and streaming",
        shortDescription: "Gaming headset with precision audio and RGB lighting",
        rating: 4.6,
        reviews: 367,
        features: [
            "Precision gaming audio",
            "RGB LED lighting",
            "Comfortable over-ear fit",
            "Noise-cancelling microphone",
            "5.1 surround sound",
            "USB and 3.5mm connectivity"
        ],
        specifications: {
            "Bluetooth Version": "5.1",
            "Wired Connection": "USB + 3.5mm",
            "Driver Size": "50mm",
            "Microphone": "Noise-cancelling",
            "Weight": "310g",
            "Color": "White with Purple Accents",
            "Warranty": "1 Year",
            "Frequency Response": "20Hz-20kHz"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },

    // ========================================
    // SPEAKERS & AUDIO SYSTEMS
    // ========================================
    {
        id: 15,
        name: "LLEVTIC RGB Gaming Speakers",
        category: "Speakers",
        price: 3500,
        oldPrice: 5499,
        image: "LLEVTIC Computer Speakers, Desktop Speakers with 6 Colorful RGB Lights, Volume Control PC Speakers, USB Powered Gaming Speakers with 3_5mm Aux Cable for PC Monitor Laptop Tablet Phone (Pink).jfif",
        description: "Desktop speakers with 6 colorful RGB lights, volume control and USB power",
        shortDescription: "Gaming speakers with rainbow RGB lighting and aux connectivity",
        rating: 4.4,
        reviews: 421,
        features: [
            "6 RGB color options",
            "Dual speaker setup",
            "Volume control",
            "USB powered",
            "3.5mm aux cable included",
            "Gaming aesthetic"
        ],
        specifications: {
            "Speaker Type": "Desktop Stereo",
            "Power": "USB",
            "Connectivity": "3.5mm Aux + USB",
            "RGB Options": "6 Colors",
            "Weight": "450g",
            "Color": "Pink with RGB",
            "Warranty": "1 Year",
            "Frequency Range": "20Hz-20kHz"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "1-2 business days"
    },
    {
        id: 16,
        name: "Purple Desktop Speaker Pair",
        category: "Speakers",
        price: 2500,
        oldPrice: 3999,
        image: "download (2).jfif",
        description: "Beautiful purple desktop speakers with musical aesthetic design",
        shortDescription: "Artistic purple speakers for desktop setup",
        rating: 4.0,
        reviews: 134,
        features: [
            "2-speaker setup",
            "Large woofer drivers",
            "Musical design elements",
            "Bookshelf placement",
            "Vibrant purple finish",
            "Budget-friendly"
        ],
        specifications: {
            "Speaker Type": "Bookshelf Stereo",
            "Drivers": "2x Large Woofers",
            "Power": "AC Powered",
            "Connectivity": "3.5mm + RCA",
            "Weight": "2.5kg",
            "Color": "Deep Purple",
            "Warranty": "6 Months",
            "Frequency Range": "50Hz-20kHz"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 17,
        name: "Premium Textured Bluetooth Speaker",
        category: "Speakers",
        price: 4500,
        oldPrice: 6999,
        image: "5 Things To Consider Before Buying A Wireless Bluetooth Speaker.jfif",
        description: "Portable bluetooth speaker with textured fabric exterior and premium audio",
        shortDescription: "Textured fabric speaker with blue LED accent lighting",
        rating: 4.5,
        reviews: 256,
        features: [
            "Textured fabric design",
            "Blue LED accent lighting",
            "Premium audio quality",
            "Portable design",
            "Bluetooth connectivity",
            "Long battery life"
        ],
        specifications: {
            "Bluetooth Version": "5.0",
            "Battery Life": "20 hours",
            "Power": "Rechargeable",
            "Charging Time": "3 hours",
            "Weight": "650g",
            "Color": "Deep Purple",
            "Warranty": "1 Year",
            "Frequency Range": "20Hz-20kHz"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },

    // ========================================
    // SMART HOME & ACCESSORIES
    // ========================================
    {
        id: 18,
        name: "Echo Dot Max",
        category: "Smart Home",
        price: 4500,
        oldPrice: 6999,
        image: "Echo Dot Max.jfif",
        description: "Amazon Echo Dot Max smart speaker with premium sound and Alexa voice control",
        shortDescription: "Premium smart speaker with rich sound quality",
        rating: 4.6,
        reviews: 512,
        features: [
            "Alexa voice assistant",
            "Premium sound quality",
            "Touch controls",
            "LED ring display",
            "Smart home compatible",
            "Compact spherical design"
        ],
        specifications: {
            "Voice Assistant": "Amazon Alexa",
            "Speaker Size": "3.5 inch",
            "Connectivity": "WiFi + Bluetooth",
            "Power": "AC powered",
            "Weight": "280g",
            "Color": "Purple",
            "Warranty": "1 Year",
            "Smart Features": "Home control, Music, Weather"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 19,
        name: "DEEPAPPLE Portable Smart Speaker",
        category: "Smart Home",
        price: 3500,
        oldPrice: 5499,
        image: "download (1).jfif",
        description: "Portable smart speaker with fabric texture wrap and LED ring display",
        shortDescription: "Portable smart speaker with LED display and voice control",
        rating: 4.3,
        reviews: 289,
        features: [
            "LED ring display",
            "Portable design",
            "Fabric texture",
            "Voice commands",
            "Compact size",
            "Premium finish"
        ],
        specifications: {
            "Speaker Size": "3 inch",
            "Connectivity": "WiFi + Bluetooth",
            "Power": "Battery powered",
            "Battery Life": "12 hours",
            "Weight": "450g",
            "Color": "Lavender Purple",
            "Warranty": "1 Year",
            "Water Resistance": "IPX3"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 20,
        name: "Buffbee Sound Machine & Alarm Clock",
        category: "Smart Home",
        price: 3500,
        oldPrice: 5299,
        image: "Buffbee Sound Machine & Alarm Clock 2-in-1, 0-100% Clock Face Brightness, Bottom Colored Light, Sleep Timer, Precise 30-Level Volume White Noise Machine, Digital Alarm Clocks for Bedrooms - Purple.jfif",
        description: "2-in-1 sound machine and digital alarm clock with adjustable brightness and 30-level volume control",
        shortDescription: "Smart sound machine with white noise and sleep timer",
        rating: 4.4,
        reviews: 378,
        features: [
            "0-100% brightness control",
            "30-level volume control",
            "White noise machine",
            "Digital alarm clock",
            "Sleep timer function",
            "Bottom colored lighting"
        ],
        specifications: {
            "Type": "2-in-1 Device",
            "Display": "Digital LED",
            "Brightness": "Adjustable 0-100%",
            "Volume Levels": "30 Levels",
            "Functions": "Alarm, Sleep Timer, White Noise",
            "Power": "AC Powered",
            "Color": "Lavender Purple",
            "Warranty": "1 Year"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "1-2 business days"
    },

    // ========================================
    // GAMING PERIPHERALS & ACCESSORIES
    // ========================================
    {
        id: 21,
        name: "MEENICE Gaming Chair",
        category: "Gaming",
        price: 8999,
        oldPrice: 13999,
        image: "MEENICE Gaming Chair.jfif",
        description: "Premium gaming chair with paw print kawaii aesthetic and ergonomic design",
        shortDescription: "Kawaii gaming chair with paw print design",
        rating: 4.7,
        reviews: 203,
        features: [
            "Ergonomic gaming design",
            "Paw print kawaii theme",
            "Padded armrests",
            "Rolling casters",
            "Adjustable height",
            "Purple & white aesthetic"
        ],
        specifications: {
            "Type": "Gaming Chair",
            "Material": "Mesh & Foam",
            "Color": "Purple & White",
            "Max Weight": "150kg",
            "Height Adjustment": "Full Range",
            "Warranty": "1 Year",
            "Dimensions": "65x65x110cm",
            "Base Type": "5-wheel casters"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "5-7 business days"
    },
    {
        id: 22,
        name: "Bunny Ear Kawaii Gaming Chair",
        category: "Gaming",
        price: 10999,
        oldPrice: 15999,
        image: "Purple Gaming Setup with Kawaii Pastel Aesthetic - 20 Purple Gaming Setup Ideas for Vibrant Play.jfif",
        description: "Premium gaming chair with cute bunny ear headrest and pastel purple aesthetic",
        shortDescription: "Premium kawaii gaming chair with bunny ear design",
        rating: 4.8,
        reviews: 156,
        features: [
            "Bunny ear headrest",
            "Pastel purple aesthetic",
            "Fully ergonomic design",
            "Gaming-optimized",
            "Cute kawaii theme",
            "Premium construction"
        ],
        specifications: {
            "Type": "Premium Gaming Chair",
            "Material": "High-grade Mesh",
            "Color": "Pastel Purple",
            "Max Weight": "160kg",
            "Special Features": "Bunny ear headrest",
            "Warranty": "2 Years",
            "Dimensions": "70x70x115cm",
            "Recline Angle": "180 degrees"
        },
        warranty: "2 Years Manufacturer Warranty",
        inStock: true,
        deliveryTime: "5-7 business days"
    },
    {
        id: 23,
        name: "RGB Gaming Chair Minty Aesthetic",
        category: "Gaming",
        price: 10000,
        oldPrice: 14999,
        image: "🌿 Minty Dream Study Corner ✨.jfif",
        description: "Gaming chair with RGB LED lighting integration in minty green aesthetic",
        shortDescription: "RGB gaming chair with minty green aesthetic design",
        rating: 4.6,
        reviews: 167,
        features: [
            "RGB LED lighting",
            "Minty green aesthetic",
            "Ergonomic support",
            "Matching desk setup",
            "Neon accents",
            "Premium materials"
        ],
        specifications: {
            "Type": "RGB Gaming Chair",
            "Material": "Premium Mesh",
            "Color": "Minty Green with White",
            "Max Weight": "155kg",
            "RGB Options": "16 color modes",
            "Warranty": "1 Year",
            "Dimensions": "68x68x112cm",
            "Power": "USB powered RGB"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "5-7 business days"
    },
    {
        id: 24,
        name: "PS4 DualShock 4 Lavender Edition",
        category: "Gaming",
        price: 3500,
        oldPrice: 4999,
        image: "download (4).jfif",
        description: "PlayStation 4 DualShock 4 controller in premium lavender edition",
        shortDescription: "Lavender PS4 gaming controller with carbon fiber texture",
        rating: 4.5,
        reviews: 298,
        features: [
            "PS4 DualShock 4 compatible",
            "Lavender color option",
            "Carbon fiber touchpad",
            "Ergonomic grip design",
            "All standard controls",
            "Wireless connectivity"
        ],
        specifications: {
            "Platform": "PlayStation 4",
            "Type": "Wireless Controller",
            "Color": "Lavender Premium",
            "Battery Life": "8 hours",
            "Charging Time": "2 hours",
            "Weight": "210g",
            "Warranty": "1 Year",
            "Features": "Touchpad, Light Bar, Motion Sensor"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 25,
        name: "Cute Gaming Controller Set",
        category: "Gaming",
        price: 2500,
        oldPrice: 3999,
        image: "download (5).jfif",
        description: "Set of two cute gaming controllers with anime aesthetic designs",
        shortDescription: "Cute cat and Pokémon themed gaming controllers",
        rating: 4.2,
        reviews: 234,
        features: [
            "Two controller designs",
            "Cute anime aesthetic",
            "Nintendo Switch compatible",
            "Full button configuration",
            "Wireless capability",
            "Budget-friendly pair"
        ],
        specifications: {
            "Platform": "Nintendo Switch",
            "Type": "Wireless Controllers",
            "Colors": "Lavender with Cat/Pokemon",
            "Battery Life": "6 hours each",
            "Charging Time": "3 hours",
            "Weight": "100g each",
            "Warranty": "6 Months",
            "Set": "2 controllers included"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 26,
        name: "DualSense Gaming Controller",
        category: "Gaming",
        price: 4500,
        oldPrice: 6499,
        image: "🎮💕🌸✨.jfif",
        description: "PlayStation 5 DualSense controller with pink aesthetic and haptic feedback",
        shortDescription: "PS5 controller with pink aesthetic and advanced haptic features",
        rating: 4.6,
        reviews: 312,
        features: [
            "PS5 DualSense compatible",
            "Pink aesthetic finish",
            "Haptic feedback technology",
            "Advanced trigger features",
            "Ergonomic design",
            "Wireless connectivity"
        ],
        specifications: {
            "Platform": "PlayStation 5",
            "Type": "Wireless Controller",
            "Color": "Pink with White",
            "Battery Life": "9 hours",
            "Charging Time": "2 hours",
            "Weight": "290g",
            "Warranty": "1 Year",
            "Features": "Haptic Feedback, Adaptive Triggers, Gyro"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 27,
        name: "Floating Feather Gaming Controller",
        category: "Gaming",
        price: 2000,
        oldPrice: 3299,
        image: "721209327853396927.jfif",
        description: "Artistic gaming controller with ethereal floating feather design",
        shortDescription: "Fantasy-designed gaming controller with dream aesthetic",
        rating: 4.1,
        reviews: 145,
        features: [
            "Artistic feather design",
            "Full gaming controls",
            "Ergonomic comfort grip",
            "High-quality plastic",
            "Multiple platform support",
            "Budget gaming solution"
        ],
        specifications: {
            "Type": "Wired/Wireless Gaming Controller",
            "Color": "Pastel Lavender",
            "Compatibility": "Multiple Platforms",
            "Weight": "180g",
            "Buttons": "Standard configuration",
            "Battery Life": "12 hours (wireless)",
            "Warranty": "6 Months",
            "Design": "Artistic/Fantasy style"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "1-2 business days"
    },

    // ========================================
    // DECORATIVE & LIFESTYLE
    // ========================================
    {
        id: 28,
        name: "Lilac Aesthetic Workspace Headphones",
        category: "Accessories",
        price: 3000,
        oldPrice: 4799,
        image: "beautiful little lilac thing💜⚪✨🎧.jfif",
        description: "Cute workspace headphone and keyboard combination with lilac aesthetic",
        shortDescription: "Lilac workspace collection with headphones and keyboard",
        rating: 4.3,
        reviews: 198,
        features: [
            "Matching keyboard set",
            "Cute lilac design",
            "Pastel color scheme",
            "Compact workspace design",
            "Aesthetic focus",
            "Premium materials"
        ],
        specifications: {
            "Type": "Workspace Collection",
            "Items": "Headphones + Keyboard",
            "Color": "Lilac/Pink",
            "Material": "Premium plastic & metal",
            "Weight": "450g total",
            "Warranty": "1 Year",
            "Connectivity": "Wireless",
            "Style": "Cute Aesthetic"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 29,
        name: "Purple Gaming Peripherals Collection",
        category: "Accessories",
        price: 12000,
        oldPrice: 17999,
        image: "🎮💕🌸✨.jfif",
        description: "Complete purple gaming setup with keyboard, headphones, and accessories",
        shortDescription: "Complete gaming collection with matching purple aesthetic",
        rating: 4.7,
        reviews: 167,
        features: [
            "Mechanical keyboard included",
            "Custom keycaps",
            "Matching headphones",
            "Cable organizers",
            "Gaming charms",
            "Coordinated aesthetic"
        ],
        specifications: {
            "Type": "Gaming Bundle",
            "Items": "Keyboard, Headphones, Accessories",
            "Color": "Purple theme",
            "Material": "Premium",
            "Weight": "3.5kg",
            "Warranty": "1 Year",
            "Switch Type": "Mechanical",
            "Style": "Gaming/Aesthetic"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "5-7 business days"
    },
    {
        id: 30,
        name: "Premium Desk Workspace Setup Collection",
        category: "Accessories",
        price: 8500,
        oldPrice: 12999,
        image: "_A View from the Inside_.jfif",
        description: "Premium workspace collection with professional aesthetic and modern design",
        shortDescription: "Complete professional desk setup with accessories",
        rating: 4.6,
        reviews: 212,
        features: [
            "Laptop station",
            "Desk accessories",
            "Professional lighting",
            "Artistic presentation",
            "Premium quality",
            "Modern minimalist design"
        ],
        specifications: {
            "Type": "Workspace Collection",
            "Items": "Multiple accessories",
            "Color": "Purple gradient aesthetic",
            "Material": "Premium materials",
            "Weight": "4kg",
            "Warranty": "1 Year",
            "Style": "Professional/Modern",
            "Setup": "Complete workspace"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "5-7 business days"
    },

    // ========================================
    // SMART WATCHES & WEARABLES
    // ========================================
    {
        id: 31,
        name: "Elegant Smartwatch for Everyday Life - White",
        category: "Smart Watches",
        price: 7500,
        oldPrice: 9999,
        image: "Elegant Smartwatch for Everyday Life _ White Wearable Tech & Fitness Style.jfif",
        description: "Premium elegant smartwatch with AMOLED display and beautiful floral watchface",
        shortDescription: "Women's smartwatch with AMOLED display and elegant design",
        rating: 4.6,
        reviews: 328,
        features: [
            "AMOLED round display with floral watchface",
            "Water resistant design",
            "Heart rate monitoring",
            "Activity tracking",
            "Premium metal body",
            "Customizable watch faces",
            "Comfortable silicone strap"
        ],
        specifications: {
            "Display Type": "AMOLED Round 1.3 inch",
            "Material": "Premium Metal with Silicone",
            "Color": "White with Silver Bezel",
            "Heart Rate": "Yes",
            "Water Resistance": "3 ATM",
            "Warranty": "1 Year",
            "Battery Life": "5-7 days",
            "Compatibility": "iOS & Android"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "3-4 business days"
    },
    {
        id: 32,
        name: "Kids Smart Watch - Purple Pastel",
        category: "Smart Watches",
        price: 2500,
        oldPrice: 3999,
        image: "Kids Smart Watch for a Lower Cost.jfif",
        description: "Kid-friendly smartwatch with colorful gradient display and fun features",
        shortDescription: "Budget-friendly kids smartwatch with square LCD display",
        rating: 4.3,
        reviews: 156,
        features: [
            "Large square LCD display",
            "Colorful gradient watchface",
            "Kids-friendly interface",
            "Time, date & day tracking",
            "Lightweight design",
            "Adjustable strap with safety clasp",
            "Durable silicone construction"
        ],
        specifications: {
            "Display Type": "LCD Square 1.4 inch",
            "Material": "Kid-Safe Silicone",
            "Color": "Purple and White",
            "Age Group": "4-10 years",
            "Water Resistance": "No",
            "Warranty": "6 Months",
            "Battery Life": "3-5 days",
            "Strap Adjustment": "Multiple sizes"
        },
        warranty: "6 Months Manufacturer Warranty",
        inStock: true,
        deliveryTime: "2-3 business days"
    },
    {
        id: 33,
        name: "Stylish Female Watch - Purple with Golden Accents",
        category: "Smart Watches",
        price: 6200,
        oldPrice: 8500,
        image: "Stylish Female Watch.jfif",
        description: "Fashionable women's smartwatch with purple aesthetic and golden accents",
        shortDescription: "Elegant women's smartwatch with AMOLED display and floral design",
        rating: 4.7,
        reviews: 412,
        features: [
            "AMOLED round display",
            "Purple with golden buckle strap",
            "Floral watchface design",
            "Heart rate monitoring",
            "Sleep tracking",
            "Activity monitoring",
            "Water resistant",
            "Multiple watch face options"
        ],
        specifications: {
            "Display Type": "AMOLED Round 1.1 inch",
            "Material": "Premium Metal Bezel with Silicone",
            "Color": "Purple with Golden Accents",
            "Heart Rate": "Yes",
            "Sleep Tracking": "Yes",
            "Water Resistance": "3 ATM",
            "Warranty": "1 Year",
            "Battery Life": "6-8 days"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "3-4 business days"
    },
    {
        id: 34,
        name: "Stylish Women's Smartwatch with AMOLED Display & Call",
        category: "Smart Watches",
        price: 8500,
        oldPrice: 11999,
        image: "Stylish Women's Smartwatch with AMOLED Display & Call #SmartWatch #FitnessTracke.jfif",
        description: "Premium women's smartwatch with AMOLED display and Bluetooth call functionality",
        shortDescription: "Advanced smartwatch with call reception and health tracking features",
        rating: 4.8,
        reviews: 587,
        features: [
            "AMOLED display technology",
            "Bluetooth call reception & microphone",
            "Heart rate monitoring",
            "Blood oxygen tracking",
            "Sleep quality tracking",
            "Multiple fitness modes",
            "Message notifications",
            "Water resistant design",
            "Long battery life",
            "Customizable watch faces"
        ],
        specifications: {
            "Display Type": "AMOLED 1.3-1.4 inch",
            "Material": "Metal Case with Silicone/Leather",
            "Color": "Multi-color Options",
            "Heart Rate": "Yes",
            "Blood Oxygen": "Yes",
            "Call Function": "Yes",
            "Water Resistance": "5 ATM",
            "Warranty": "1 Year",
            "Battery Life": "7-10 days",
            "Fitness Modes": "8+ modes"
        },
        warranty: "1 Year Manufacturer Warranty",
        inStock: true,
        deliveryTime: "3-4 business days"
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
 * Enhanced search products with better filtering
 * Searches in name, description, category, and features
 * Case-insensitive and handles partial matches
 */
function searchProducts(query) {
    const searchTerm = query.toLowerCase().trim();
    if (!searchTerm) {
        return PRODUCTS_DATA;
    }

    return PRODUCTS_DATA.filter(product => {
        const name = product.name.toLowerCase();
        const description = product.description.toLowerCase();
        const category = product.category.toLowerCase();
        const features = product.features.map(f => f.toLowerCase()).join(' ');
        const searchableText = `${name} ${description} ${category} ${features}`;
        
        return searchableText.includes(searchTerm);
    });
}

/**
 * Get unique categories
 */
function getCategories() {
    const categories = [...new Set(PRODUCTS_DATA.map(product => product.category))];
    return categories.sort();
}

/**
 * Format price to Indian currency
 */
function formatPrice(value) {
    return `₹${Number(value).toLocaleString("en-IN")}`;
}
