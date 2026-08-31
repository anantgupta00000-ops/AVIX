document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact-form-box form");
    if (!form) {
        return;
    }

    const status = document.createElement("p");
    status.className = "contact-form-status";
    status.setAttribute("role", "status");
    form.appendChild(status);

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        status.textContent = "Message form is ready. Please contact us by phone or email for assistance.";
        form.reset();
    });
});
