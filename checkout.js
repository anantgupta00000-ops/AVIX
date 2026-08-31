const checkoutApiBase = window.location.protocol === "file:"
    ? "http://localhost:5000/api"
    : "/api";

function checkoutCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("cart"));
        return Array.isArray(cart) ? cart.filter((item) => item && item.id && Number(item.quantity) > 0) : [];
    } catch (error) {
        return [];
    }
}

function showCheckoutMessage(message) {
    document.getElementById("checkoutMessage").textContent = message;
}

function loadRazorpayCheckout() {
    if (typeof window.Razorpay === "function") {
        return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = resolve;
        script.onerror = () => reject(new Error("Razorpay Checkout could not be loaded. Check your internet connection."));
        document.head.appendChild(script);
    });
}

function renderCheckoutSummary() {
    const cart = checkoutCart();
    const items = document.getElementById("checkoutItems");
    items.innerHTML = "";
    cart.forEach((item) => {
        const row = document.createElement("div");
        row.className = "checkout-item";
        row.innerHTML = `<span>${item.name} x ${item.quantity}</span><strong>${formatPrice(item.price * item.quantity)}</strong>`;
        items.appendChild(row);
    });
    const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    document.getElementById("checkoutTotal").textContent = formatPrice(total);
    if (!cart.length) {
        showCheckoutMessage("Your cart is empty. Add a product before checkout.");
        document.querySelector("#checkoutForm button").disabled = true;
    }
}

async function createPaymentOrder(event) {
    event.preventDefault();
    const cart = checkoutCart();
    if (!cart.length) {
        return;
    }

    const form = event.currentTarget;
    const customer = {
        name: document.getElementById("customerName").value.trim(),
        email: document.getElementById("customerEmail").value.trim(),
        phone: document.getElementById("customerPhone").value.trim()
    };
    const shippingAddress = {
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        state: document.getElementById("state").value.trim(),
        pincode: document.getElementById("pincode").value.trim(),
        country: document.getElementById("country").value.trim()
    };

    showCheckoutMessage("Validating cart and creating a secure Razorpay order...");
    form.querySelector("button").disabled = true;

    try {
        const response = await fetch(`${checkoutApiBase}/payment/create-order`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items: cart.map((item) => ({ productId: item.id, quantity: item.quantity })), customer, shippingAddress })
        });
        const payload = await response.json();
        if (!response.ok || !payload.success) {
            throw new Error(payload.message || "Unable to create payment order");
        }
        await loadRazorpayCheckout();

        const payment = new window.Razorpay({
            key: payload.data.keyId,
            amount: payload.data.amount,
            currency: payload.data.currency,
            name: "My Website",
            description: `Order ${payload.data.orderNumber}`,
            order_id: payload.data.razorpayOrderId,
            prefill: customer,
            handler: async (response) => {
                const verifyResponse = await fetch(`${checkoutApiBase}/payment/verify`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(response)
                });
                const verified = await verifyResponse.json();
                if (!verifyResponse.ok || !verified.success) {
                    throw new Error(verified.message || "Payment verification failed");
                }
                localStorage.removeItem("cart");
                localStorage.setItem("lastOrder", JSON.stringify(verified.data));
                window.location.href = "order-success.html";
            },
            modal: { ondismiss: () => { form.querySelector("button").disabled = false; showCheckoutMessage("Payment was cancelled. Your cart is still saved."); } }
        });
        payment.on("payment.failed", (response) => {
            form.querySelector("button").disabled = false;
            showCheckoutMessage(response.error?.description || "Payment failed. Your cart is still saved.");
        });
        payment.open();
    } catch (error) {
        form.querySelector("button").disabled = false;
        showCheckoutMessage(error instanceof TypeError
            ? "Backend server is not running. Start it with npm.cmd start after configuring MongoDB and Razorpay keys."
            : error.message);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderCheckoutSummary();
    document.getElementById("checkoutForm").addEventListener("submit", createPaymentOrder);
});
