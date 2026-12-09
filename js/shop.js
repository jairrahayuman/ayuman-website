// Product category filtering and add-to-cart interactions.
document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".add-to-cart");
    const message = document.getElementById("cart-message");
    const filter = document.getElementById("category-filter");
    const cards = document.querySelectorAll(".product-card");
    const count = document.getElementById("product-count");
    function getCart() { return JSON.parse(localStorage.getItem("jailuxeCart") || "[]"); }
    function saveCart(cart) { localStorage.setItem("jailuxeCart", JSON.stringify(cart)); }

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const card = button.closest(".product-card");
            const size = card.querySelector(".product-size").value;
            const cart = getCart();
            const id = button.dataset.id + "-" + size;
            const existing = cart.find(function (item) { return item.id === id; });
            if (existing) existing.quantity += 1;
            else cart.push({ id: id, productId: button.dataset.id, name: button.dataset.name, price: Number(button.dataset.price), size: size, quantity: 1 });
            saveCart(cart);
            message.textContent = button.dataset.name + " (Size " + size + ") added to your cart.";
            updateCartCount();
        });
    });
    if (filter) filter.addEventListener("change", function () {
        let visible = 0;
        cards.forEach(function (card) {
            const show = filter.value === "all" || card.dataset.category === filter.value;
            card.hidden = !show;
            if (show) visible++;
        });
        count.textContent = visible + (visible === 1 ? " product" : " products");
    });
    function updateCartCount() {
        const total = getCart().reduce(function (sum, item) { return sum + item.quantity; }, 0);
        document.querySelectorAll(".cart-count").forEach(function (el) { el.textContent = total; });
    }
    updateCartCount();
});
