const categories = ["Earbuds", "Headphones", "Speakers", "Smart Watches", "Gaming", "Accessories"];
const API_BASE = (() => {
    const configuredBase = window.API_BASE_URL || window.__API_BASE_URL__ || "";
    if (configuredBase) {
        return configuredBase.replace(/\/$/, "") + "/api";
    }
    if (window.location.protocol === "file:") {
        return "http://localhost:5000/api";
    }
    return "/api";
})();

let products = [];
let selectedCategory = "all";
let searchTerm = "";

const productsGrid = document.getElementById("productsGrid");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");
const searchInput = document.getElementById("productSearch");

function displayProducts(productList) {
    productsGrid.innerHTML = "";
    productCount.textContent = productList.length;
    noProducts.style.display = productList.length ? "none" : "block";

    productList.forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='poster.png'">
                <span class="product-category">${product.category}</span>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="rating">★★★★★ <span>${Number(product.rating || 4.5).toFixed(1)}</span></div>
                <div class="price-box">
                    <strong>${formatPrice(product.price)}</strong>
                    <del>${formatPrice(product.oldPrice)}</del>
                </div>
                <div class="product-buttons">
                    <button class="add-cart" type="button">🛒 Add to Cart</button>
                    <button class="buy-now" type="button">Buy Now</button>
                </div>
            </div>
        `;
        card.querySelector(".add-cart").addEventListener("click", () => addProductToCart(product));
        card.querySelector(".buy-now").addEventListener("click", () => addProductToCart(product, true));
        productsGrid.appendChild(card);
    });
}

function applyFilters() {
    const filtered = products.filter((product) => {
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        const text = `${product.name} ${product.category}`.toLowerCase();
        return matchesCategory && text.includes(searchTerm);
    });
    displayProducts(filtered);
}

async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE}/products`);

        if (!response.ok) {
            throw new Error(`Product API returned ${response.status}`);
        }

        const contentType = response.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
            const responseText = await response.text();
            console.error("Expected JSON product response but received HTML/non-JSON:", responseText.substring(0, 300));
            throw new Error("Backend returned HTML instead of JSON");
        }

        const payload = await response.json();
        const productList = Array.isArray(payload) ? payload : payload.products || payload.data || [];

        if (!Array.isArray(productList)) {
            throw new Error("Invalid product payload format");
        }

        products = productList;
        applyFilters();
    } catch (error) {
        productsGrid.innerHTML = "";
        productCount.textContent = "0";
        noProducts.style.display = "block";
        noProducts.querySelector("p").textContent = error.message || "Products are unavailable right now.";
        console.error("Backend catalog unavailable:", error);
    }
}

document.querySelectorAll(".category-btn").forEach((button) => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;
        document.querySelectorAll(".category-btn").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        applyFilters();
    });
});

searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.toLowerCase().trim();
    applyFilters();
});

loadProducts();
