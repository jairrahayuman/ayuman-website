// Display and update cart items and demonstrate checkout form validation.
document.addEventListener("DOMContentLoaded", function () {
    const itemsContainer = document.getElementById("cart-items");
    const subtotalElement = document.getElementById("cart-subtotal");
    const checkoutForm = document.getElementById("checkout-form");
    const checkoutMessage = document.getElementById("checkout-message");
    const paymentSelect = document.getElementById("payment-method");
    const paymentNote = document.getElementById("payment-note");
    function getCart() { return JSON.parse(localStorage.getItem("jailuxeCart") || "[]"); }
    function saveCart(cart) { localStorage.setItem("jailuxeCart", JSON.stringify(cart)); }
    function money(value) { return "₱" + value.toFixed(2); }

    function renderCart() {
        const cart = getCart(); itemsContainer.innerHTML = "";
        let subtotal = 0, itemCount = 0;
        if (!cart.length) itemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty. Visit the Shop page to add products.</p>';
        cart.forEach(function (item) {
            subtotal += item.price * item.quantity; itemCount += item.quantity;
            const row = document.createElement("article"); row.className = "cart-row";
            const details = document.createElement("div"); details.className = "cart-product-details";
            const name = document.createElement("h2"); name.textContent = item.name;
            const price = document.createElement("p"); price.textContent = money(item.price) + " each · Size " + (item.size || "M");
            details.append(name, price);
            const controls = document.createElement("div"); controls.className = "quantity-controls";
            const minus = document.createElement("button"); minus.type = "button"; minus.textContent = "−"; minus.setAttribute("aria-label", "Decrease quantity"); minus.addEventListener("click", function(){ changeQuantity(item.id,-1); });
            const quantity = document.createElement("span"); quantity.textContent = item.quantity;
            const plus = document.createElement("button"); plus.type = "button"; plus.textContent = "+"; plus.setAttribute("aria-label", "Increase quantity"); plus.addEventListener("click", function(){ changeQuantity(item.id,1); });
            const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove-button"; remove.textContent = "Remove"; remove.addEventListener("click", function(){ removeItem(item.id); });
            controls.append(minus,quantity,plus,remove);
            const line = document.createElement("strong"); line.className = "cart-line-total"; line.textContent = money(item.price*item.quantity);
            row.append(details,controls,line); itemsContainer.appendChild(row);
        });
        subtotalElement.textContent = money(subtotal);
        document.querySelectorAll(".cart-count").forEach(function(el){el.textContent=itemCount;});
    }
    function changeQuantity(id, amount) { const cart=getCart(); const item=cart.find(x=>x.id===id); if(!item)return; item.quantity+=amount; saveCart(cart.filter(x=>x.quantity>0)); renderCart(); }
    function removeItem(id) { saveCart(getCart().filter(x=>x.id!==id)); renderCart(); }
    if (paymentSelect) paymentSelect.addEventListener("change", function(){
        const notes={"GCash":"Demo option selected: a real store would provide its verified GCash payment instructions after order confirmation.","Bank Transfer":"Demo option selected: a real store would provide verified bank details securely after order confirmation.","Cash on Delivery":"Demo option selected: payment would be collected upon delivery, subject to the store's actual delivery coverage."};
        paymentNote.textContent=notes[paymentSelect.value] || "Choose a payment method to view its demo instructions.";
    });
    checkoutForm.addEventListener("submit", function(event){
        event.preventDefault(); const cart=getCart();
        if(!cart.length){checkoutMessage.textContent="Your cart is empty. Add a product before checkout.";return;}
        if(!checkoutForm.reportValidity()) return;
        const order={customer:document.getElementById("buyer-name").value.trim(),email:document.getElementById("buyer-email").value.trim(),phone:document.getElementById("buyer-phone").value.trim(),address:document.getElementById("buyer-address").value.trim(),payment:paymentSelect.value,items:cart,subtotal:cart.reduce((sum,item)=>sum+item.price*item.quantity,0),createdAt:new Date().toISOString()};
        const demos=JSON.parse(localStorage.getItem("jailuxeDemoOrders")||"[]"); demos.push(order); localStorage.setItem("jailuxeDemoOrders",JSON.stringify(demos));
        checkoutMessage.textContent="Demo order details validated and saved in this browser only. No real order was placed and no payment was collected.";
    });
    renderCart();
});
