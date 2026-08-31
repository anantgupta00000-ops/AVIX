const categories = ["Earbuds", "Headphones", "Speakers", "Smart Watches", "Gaming", "Accessories"];

let products = PRODUCTS_DATA || [];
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

function loadProducts() {
    products = PRODUCTS_DATA || [];
    applyFilters();
}

document.querySelectorAll(".category-btn").forEach((button) => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;
        document.querySelectorAll(".category-btn").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        applyFilters();
    });
});

if (searchInput) {
    searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value.toLowerCase().trim();
        applyFilters();
    });
}

loadProducts();
