const CART_STORAGE_KEY = "cart";

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
        return Array.isArray(cart)
            ? cart.filter((item) => item && item.id && Number(item.price) > 0)
            : [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartCount();
}

function addProductToCart(product, redirect = false) {
    if (!product || !product.id) {
        return;
    }

    const cart = getCart();
    const existing = cart.find((item) => String(item.id) === String(product.id));

    if (existing) {
        existing.quantity = Number(existing.quantity || 1) + 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            category: product.category || "Product",
            price: Number(product.price),
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);

    if (redirect) {
        window.location.href = "cart.html";
    }
}

function updateCartCount() {
    const count = getCart().reduce((total, item) => total + Math.max(0, Number(item.quantity) || 0), 0);

    document.querySelectorAll("#cartCount").forEach((element) => {
        element.textContent = count;
    });
}

function formatPrice(value) {
    return `₹${Number(value).toLocaleString("en-IN")}`;
}

function setupHomeProducts() {
    const cards = [...document.querySelectorAll(".collection-items")];
    if (!cards.length) {
        return;
    }

    const homeProducts = PRODUCTS_DATA || [];
    cards.forEach((card, index) => {
        const product = homeProducts[index];
        if (!product) return;

        const image = card.querySelector("img");
        const nameElement = card.querySelector("p");
        const priceElement = card.querySelector("p:last-of-type");
        const addButton = card.querySelector(".cart-btn");
        const buyButton = card.querySelector(".buy-btn");

        if (!image || !nameElement || !priceElement || !addButton || !buyButton) return;

        image.src = product.image;
        image.alt = product.name;
        nameElement.textContent = product.name;
        priceElement.textContent = `Price: ${formatPrice(product.price)}`;

        addButton.addEventListener("click", () => addProductToCart(product));
        buyButton.addEventListener("click", () => addProductToCart(product, true));
    });
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");
    const cartSummary = document.getElementById("cartSummary");

    if (!cartItems || !emptyCart || !cartSummary) {
        return;
    }

    const cart = getCart();
    cartItems.innerHTML = "";
    cartSummary.hidden = cart.length === 0;
    emptyCart.hidden = cart.length !== 0;

    if (cart.length === 0) {
        updateCartCount();
        return;
    }

    cart.forEach((item) => {
        const row = document.createElement("article");
        row.className = "cart-item";
        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='poster.png'">
            <div class="cart-item-info">
                <span>${item.category || "Product"}</span>
                <h3>${item.name}</h3>
                <strong>${formatPrice(item.price)}</strong>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls" aria-label="Quantity controls">
                    <button type="button" data-action="decrease" aria-label="Decrease quantity">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-action="increase" aria-label="Increase quantity">+</button>
                </div>
                <strong class="item-total">${formatPrice(item.price * item.quantity)}</strong>
                <button type="button" class="remove-item" data-action="remove">Remove</button>
            </div>
        `;

        row.querySelectorAll("button").forEach((button) => {
            button.addEventListener("click", () => {
                const updatedCart = getCart();
                const current = updatedCart.find((cartItem) => String(cartItem.id) === String(item.id));

                if (!current) {
                    return;
                }

                if (button.dataset.action === "increase") {
                    current.quantity += 1;
                } else if (button.dataset.action === "decrease") {
                    current.quantity = Math.max(1, current.quantity - 1);
                } else {
                    updatedCart.splice(updatedCart.indexOf(current), 1);
                }

                saveCart(updatedCart);
                renderCart();
            });
        });

        cartItems.appendChild(row);
    });

    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("cartShipping").textContent = "₹0";
    document.getElementById("cartTotal").textContent = formatPrice(subtotal);
    updateCartCount();
}

function renderContactOrder() {
    const summary = document.getElementById("contactOrderSummary");
    const itemsContainer = document.getElementById("contactOrderItems");

    if (!summary || !itemsContainer) {
        return;
    }

    const cart = getCart();

    if (cart.length === 0) {
        summary.innerHTML = `
            <h3>Your Order</h3>
            <p class="empty-order">No products are currently in your cart.</p>
            <a href="products.html" class="primary-btn">Continue Shopping</a>
        `;
        return;
    }

    itemsContainer.innerHTML = "";

    cart.forEach((item) => {
        const row = document.createElement("div");
        row.className = "contact-order-item";
        row.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <span>Quantity: ${item.quantity}</span>
            </div>
            <strong>${formatPrice(item.price * item.quantity)}</strong>
        `;
        itemsContainer.appendChild(row);
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById("contactOrderTotal").textContent = formatPrice(total);
}

document.addEventListener("DOMContentLoaded", () => {
    setupHomeProducts();
    renderCart();
    renderContactOrder();
    updateCartCount();
});
