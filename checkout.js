const CART_KEY = "cart";
const WHATSAPP_NUMBER = "917042412263";

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
        return Array.isArray(cart) ? cart.filter((item) => item && item.id && Number(item.quantity) > 0) : [];
    } catch (error) {
        return [];
    }
}

function formatPrice(value) {
    return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

function showCheckoutMessage(message, isError = false) {
    const box = document.getElementById("checkoutMessage");
    if (!box) return;
    box.textContent = message;
    box.classList.toggle("error", isError);
}

function renderCheckoutSummary() {
    const cart = getCart();
    const items = document.getElementById("checkoutItems");
    const total = document.getElementById("checkoutTotal");
    const formButton = document.querySelector("#checkoutForm button[type='submit']");

    if (!items || !total) return;

    items.innerHTML = "";
    cart.forEach((item) => {
        const row = document.createElement("div");
        row.className = "checkout-item";
        row.innerHTML = `<span>${item.name} × ${item.quantity}</span><strong>${formatPrice(Number(item.price) * Number(item.quantity))}</strong>`;
        items.appendChild(row);
    });

    const totalValue = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    total.textContent = formatPrice(totalValue);

    if (formButton) {
        formButton.disabled = cart.length === 0;
    }

    if (!cart.length) {
        showCheckoutMessage("Your cart is empty. Add a product before checkout.", true);
    }
}

function validatePhone(phone) {
    return /^[6-9]\d{9}$/.test(String(phone || "").replace(/\s+/g, ""));
}

function validatePincode(pincode) {
    return /^\d{6}$/.test(String(pincode || "").trim());
}

function buildWhatsAppMessage(customer, cart) {
    const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);

    const lines = [
        "🛍️ AVIX — NEW ORDER",
        "",
        "CUSTOMER DETAILS",
        `Name: ${customer.name}`,
        `Mobile: ${customer.mobile}`,
        `Email: ${customer.email || "N/A"}`,
        "",
        "DELIVERY ADDRESS",
        `House / Flat / Shop: ${customer.house}`,
        `Street / Area: ${customer.street}`,
        `Landmark: ${customer.landmark || "N/A"}`,
        `City: ${customer.city}`,
        `State: ${customer.state}`,
        `Pincode: ${customer.pincode}`,
        "",
        "ORDER DETAILS"
    ];

    cart.forEach((item, index) => {
        const subtotal = Number(item.price) * Number(item.quantity);
        lines.push(
            "",
            `${index + 1}. ${item.name}`,
            `Price: ${formatPrice(item.price)}`,
            `Quantity: ${item.quantity}`,
            `Subtotal: ${formatPrice(subtotal)}`
        );
    });

    lines.push(
        "",
        "------------------------",
        `TOTAL: ${formatPrice(total)}`,
        "------------------------",
        "",
        "Please confirm my order."
    );

    return lines.join("\n");
}

document.addEventListener("DOMContentLoaded", () => {
    renderCheckoutSummary();

    const form = document.getElementById("checkoutForm");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const cart = getCart();
        if (!cart.length) {
            showCheckoutMessage("Please complete all required fields.", true);
            return;
        }

        const customer = {
            name: document.getElementById("fullName").value.trim(),
            mobile: document.getElementById("mobile").value.trim().replace(/\s+/g, ""),
            email: document.getElementById("email").value.trim(),
            house: document.getElementById("house").value.trim(),
            street: document.getElementById("street").value.trim(),
            landmark: document.getElementById("landmark").value.trim(),
            city: document.getElementById("city").value.trim(),
            state: document.getElementById("state").value.trim(),
            pincode: document.getElementById("pincode").value.trim()
        };

        const requiredFields = [
            customer.name,
            customer.mobile,
            customer.house,
            customer.street,
            customer.city,
            customer.state,
            customer.pincode
        ];

        if (requiredFields.some((field) => !field)) {
            showCheckoutMessage("Please complete all required fields.", true);
            return;
        }

        if (!validatePhone(customer.mobile)) {
            showCheckoutMessage("Please enter a valid 10-digit Indian mobile number.", true);
            return;
        }

        if (!validatePincode(customer.pincode)) {
            showCheckoutMessage("Please enter a valid 6-digit pincode.", true);
            return;
        }

        const message = buildWhatsAppMessage(customer, cart);
        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        showCheckoutMessage("Your order details are ready. Please send the WhatsApp message to confirm your order.");
        window.location.href = whatsappURL;
    });
});
