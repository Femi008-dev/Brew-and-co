
// Order Confirmation Script

document.addEventListener("DOMContentLoaded", () => {

    // Retrieve the saved order
    const savedOrder = localStorage.getItem("brewCurrentOrder");

    if (!savedOrder) {
        alert("No order information found!");
        window.location.href = "home.html";
        return;
    }

    // Convert the saved string back into an object
    const order = JSON.parse(savedOrder);

    // Get HTML elements
    const confirmedItems = document.getElementById("confirmedItems");
    const confirmedTotal = document.getElementById("confirmedTotal");
    const orderNumber = document.getElementById("orderNumber");

    // Format prices
    function formatPrice(price) {
        return "₦" + price.toLocaleString("en-NG");
    }

    // Display each ordered drink
    order.items.forEach((item) => {

        const itemDiv = document.createElement("div");
        itemDiv.className = "confirmed-item";

        const info = document.createElement("div");
        info.className = "confirmed-item-info";

        const name = document.createElement("h4");
        name.textContent = item.drink + " × " + item.quantity;

        const options = document.createElement("p");
        options.textContent = item.options.filter(Boolean).join(" · ");

        const price = document.createElement("span");
        price.textContent = formatPrice(item.price * item.quantity);

        info.appendChild(name);
        info.appendChild(options);

        itemDiv.appendChild(info);
        itemDiv.appendChild(price);

        confirmedItems.appendChild(itemDiv);

    });

    // Display the total amount
    confirmedTotal.textContent = formatPrice(order.total);

    // Display the order number
    orderNumber.textContent = "Order Reference: " + order.orderNumber;

});
