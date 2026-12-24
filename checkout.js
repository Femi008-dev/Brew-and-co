
// Checkout Script

document.addEventListener("DOMContentLoaded", () => {

    console.log("Checkout page ready!");

    // Get cart items from localStorage

    let cart = JSON.parse(localStorage.getItem("brewCart")) || [];

    // Get HTML elements

    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutSubtotal = document.getElementById("checkoutSubtotal");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const checkoutDelivery = document.getElementById("checkoutDelivery");

    const customerDetails = document.getElementById("customerDetails");
    const methodButtons = document.querySelectorAll(".method-options button");

    let selectedMethod = "Dine In";
    let selectedTable = "";
    const placeOrderBtn = document.getElementById("placeOrderBtn");
    // Format prices

    function formatPrice(price) {
        return "₦" + price.toLocaleString("en-NG");
    }

    // Display cart items

    function displayCheckoutItems() {

        checkoutItems.innerHTML = "";

        let subtotal = 0;

        if (cart.length === 0) {
            checkoutItems.textContent = "Your cart is empty ☕";
        }

        cart.forEach((item) => {

            const itemTotal = item.price * item.quantity;

            subtotal += itemTotal;

            const itemDiv = document.createElement("div");
            itemDiv.className = "checkout-item";

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.drink;

            const info = document.createElement("div");
            info.className = "checkout-item-info";

            const name = document.createElement("h4");
            name.textContent = item.drink + " × " + item.quantity;

            const options = document.createElement("p");
            options.textContent = item.options.filter(Boolean).join(" · ");

            const price = document.createElement("span");
            price.className = "checkout-item-price";
            price.textContent = formatPrice(itemTotal);

            info.appendChild(name);
            info.appendChild(options);

            itemDiv.appendChild(image);
            itemDiv.appendChild(info);
            itemDiv.appendChild(price);

            checkoutItems.appendChild(itemDiv);

        });

        checkoutSubtotal.textContent = formatPrice(subtotal);
        checkoutTotal.textContent = formatPrice(subtotal);

        checkoutDelivery.textContent = "Calculated at checkout";

    }

    // Display customer details

    function displayCustomerDetails() {

        customerDetails.innerHTML = "";

        if (selectedMethod === "Dine In") {

            customerDetails.innerHTML = `
                <h3>Select your table</h3>

                <div class="table-options">

                    <button type="button">Table 1</button>
                    <button type="button">Table 2</button>
                    <button type="button">Table 3</button>
                    <button type="button">Table 4</button>
                    <button type="button">Table 5</button>
                    <button type="button">Table 6</button>

                </div>

                <div class="notes-section">
                    <h3>Additional notes</h3>
                    <textarea id="orderNotes"
                    placeholder="Any special request?"></textarea>
                </div>
            `;

            const tableButtons = customerDetails.querySelectorAll(".table-options button");

            tableButtons.forEach((button) => {

                button.addEventListener("click", () => {

                    tableButtons.forEach((btn) => {
                        btn.classList.remove("active");
                    });

                    button.classList.add("active");

                    selectedTable = button.textContent;

                });

            });

        }

        else if (selectedMethod === "Takeaway") {

            customerDetails.innerHTML = `
                <h3>Your Details</h3>

                <div class="notes-section">
                    <label>Full Name</label>
                    <input type="text" id="customerName"
                    placeholder="Enter your full name">

                    <label>Phone Number</label>
                    <input type="tel" id="customerPhone"
                    placeholder="Enter your phone number">

                    <label>Pickup Time</label>
                    <input type="time" id="pickupTime">
                </div>
            `;

        }

        else if (selectedMethod === "Delivery") {

            customerDetails.innerHTML = `
                <h3>Delivery Details</h3>

                <div class="notes-section">
                    <label>Full Name</label>
                    <input type="text" id="customerName"
                    placeholder="Enter your full name">

                    <label>Phone Number</label>
                    <input type="tel" id="customerPhone"
                    placeholder="Enter your phone number">

                    <label>Delivery Address</label>
                    <textarea id="deliveryAddress"
                    placeholder="House number, street, area..."></textarea>

                    <label>Additional Directions</label>
                    <textarea id="deliveryDirections"
                    placeholder="Landmarks or directions (optional)"></textarea>
                </div>
            `;

        }

    }

    // Switch order methods

    methodButtons.forEach((button) => {

        button.addEventListener("click", () => {

            methodButtons.forEach((btn) => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedMethod = button.textContent.trim();

            selectedTable = "";

            displayCustomerDetails();

        });

    });

    // Initial display

    methodButtons[0].classList.add("active");

    displayCheckoutItems();
    displayCustomerDetails();
placeOrderBtn.addEventListener("click", () => {

    console.log("Place Order button clicked!");
    if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
}
if (selectedMethod === "Dine In" && selectedTable === "") {
    alert("Please select a table number!");
    return;
}
if (selectedMethod === "Takeaway") {

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const pickupTime = document.getElementById("pickupTime").value;

    if (name === "" || phone === "" || pickupTime === "") {
        alert("Please fill in all your takeaway details!");
        return;
    }

}
if (selectedMethod === "Delivery") {

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("deliveryAddress").value.trim();

    if (name === "" || phone === "" || address === "") {
        alert("Please fill in your delivery details!");
        return;
    }

}
let customerName = "";
let customerPhone = "";
let customerAddress = "";
let pickupTime = "";
let additionalNotes = "";

if (selectedMethod === "Takeaway" || selectedMethod === "Delivery") {
    customerName = document.getElementById("customerName").value.trim();
    customerPhone = document.getElementById("customerPhone").value.trim();
}

if (selectedMethod === "Takeaway") {
    pickupTime = document.getElementById("pickupTime").value;
}

if (selectedMethod === "Delivery") {
    customerAddress = document.getElementById("deliveryAddress").value.trim();
}

if (selectedMethod === "Dine In") {
    additionalNotes = document.getElementById("orderNotes").value.trim();
}

if (selectedMethod === "Delivery") {
    additionalNotes = document.getElementById("deliveryDirections").value.trim();
}
const subtotal = cart.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
}, 0);

const order = {
    orderNumber: "BC" + Date.now(),
    method: selectedMethod,
    customerName: customerName,
    customerPhone: customerPhone,
    customerAddress: customerAddress,
    pickupTime: pickupTime,
    table: selectedTable,
    notes: additionalNotes,
    items: cart,
    subtotal: subtotal,
    total: subtotal
};
localStorage.setItem("brewCurrentOrder", JSON.stringify(order));
localStorage.removeItem("brewCart");
window.location.href = "order-confirmation.html";

});
});
