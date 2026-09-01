let products = PRODUCTS_DATA || [];
let selectedCategory = "all";
let searchTerm = "";

const productsGrid = document.getElementById("productsGrid");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");
const searchInput = document.getElementById("productSearch");

/**
 * Display products in the grid
 */
function displayProducts(productList) {
    productsGrid.innerHTML = "";
    productCount.textContent = productList.length;
    noProducts.style.display = productList.length ? "none" : "block";

    productList.forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";
        
        // Calculate discount percentage
        const discountPercent = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
        
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='poster.png'">
                <span class="product-category">${product.category}</span>
                ${discountPercent > 0 ? `<span class="discount-badge">-${discountPercent}%</span>` : ''}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="rating">★★★★★ <span>${Number(product.rating || 4.5).toFixed(1)}</span> (${product.reviews})</div>
                <p class="product-short-desc">${product.shortDescription}</p>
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

/**
 * Enhanced filter function with better search
 * Filters by category and searches across name, description, category, and features
 */
function applyFilters() {
    const filtered = products.filter((product) => {
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        
        if (!matchesCategory) return false;
        
        if (!searchTerm) return true;
        
        // Search in multiple fields
        const name = product.name.toLowerCase();
        const description = product.description.toLowerCase();
        const category = product.category.toLowerCase();
        const features = product.features.map(f => f.toLowerCase()).join(' ');
        const searchableText = `${name} ${description} ${category} ${features}`;
        
        return searchableText.includes(searchTerm);
    });
    
    displayProducts(filtered);
}

/**
 * Load and initialize products
 */
function loadProducts() {
    products = PRODUCTS_DATA || [];
    applyFilters();
}

/**
 * Clear search input
 */
function clearSearch() {
    if (searchInput) {
        searchInput.value = '';
        searchTerm = '';
        applyFilters();
    }
}

// Category button event listeners
document.querySelectorAll(".category-btn").forEach((button) => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;
        document.querySelectorAll(".category-btn").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        applyFilters();
    });
});

// Search input event listener - case-insensitive with real-time update
if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value.toLowerCase().trim();
        applyFilters();
    });
    
    // Allow clearing search with Escape key
    searchInput.addEventListener("keydown", (e) => {
        if (e.key === 'Escape') {
            clearSearch();
        }
    });
}

// Initialize products on page load
loadProducts();
