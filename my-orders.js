// Wait for HTML to load
document.addEventListener("DOMContentLoaded", () => {
    console.log("My Orders page is ready!");
    // 1. Select our HTML elements
    const ordersContainer = document.getElementById("ordersContainer");
    const emptyOrders = document.getElementById("emptyOrders");
    const filterButtons = document.querySelectorAll(".filter-btn");
    // 2. Get saved orders from localStorage
    let orders = JSON.parse(localStorage.getItem("brewOrders")) || [];
    // Show the most recent order if history hasn't been set up yet
    if (orders.length === 0) {
        const currentOrder = JSON.parse(localStorage.getItem("brewCurrentOrder"));
        if (currentOrder) {
            orders.push(currentOrder);
        }
    }
    // 3. Format prices in Naira
    function formatPrice(price) {
        return "₦" + Number(price).toLocaleString("en-NG");
    }
    // 4. Format order date
    function getOrderDate(order) {
        let date;
        if (order.createdAt) {
            date = new Date(order.createdAt);
        } else if (order.orderNumber) {
            const timestamp = order.orderNumber.replace("BC", "");
            date = new Date(Number(timestamp));
        } else {
            date = new Date();
        }
        if (isNaN(date.getTime())) {
            return "Date unavailable";
        }
        return date.toLocaleDateString("en-NG", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }
    // 5. Display orders
    function displayOrders(filter = "all") {
        ordersContainer.innerHTML = "";
        let filteredOrders = orders.filter(order => {
            const status = (order.status || "Active").toLowerCase();
            if (filter === "active") {
                return status !== "completed";
            }
            if (filter === "completed") {
                return status === "completed";
            }
            return true;
        });
        // Check if there are orders to display
        if (filteredOrders.length === 0) {
            ordersContainer.hidden = true;
            emptyOrders.hidden = false;
            if (orders.length === 0) {
                emptyOrders.querySelector("h2").textContent = "No orders yet";
                emptyOrders.querySelector("p").textContent =
                    "Your next favourite coffee is just a few clicks away.";
            } else {
                emptyOrders.querySelector("h2").textContent = "No orders found";
                emptyOrders.querySelector("p").textContent =
                    "There are no orders in this category yet.";
            }
            return;
        }
        ordersContainer.hidden = false;
        emptyOrders.hidden = true;
        // Display each order
        filteredOrders.slice().reverse().forEach(order => {
            const status = (order.status || "Active").toLowerCase();
            const statusClass =
                status === "completed" ? "status-completed" : "status-active";
            const statusText =
                status === "completed" ? "Completed" : "Active";
            const orderCard = document.createElement("div");
            orderCard.className = "order-card";
            // Build the order items
            const itemsHTML = (order.items || []).map(item => {
                const itemTotal = item.total ?? (item.price * item.quantity);
                return `
                    <div class="order-item">
                        <img src="${item.image}" alt="${item.drink}">
                        <div class="order-item-info">
                            <h4>${item.drink}</h4>
                            <p>
                                ${(item.options || []).join(" · ")}
                                <br>
                                Quantity: ${item.quantity}
                            </p>
                        </div>
                        <span class="order-item-price">
                            ${formatPrice(itemTotal)}
                        </span>
                    </div>
                `;
            }).join("");
            // Create the order card
            orderCard.innerHTML = `
                <div class="order-top">
                    <div>
                        <p class="order-number">
                            ${order.orderNumber || "Brew & Co. Order"}
                        </p>
                        <p class="order-date">
                            ${getOrderDate(order)}
                        </p>
                    </div>
                    <span class="order-status ${statusClass}">
                        ${statusText}
                    </span>
                </div>
                <div class="order-items">
                    ${itemsHTML}
                </div>
                <div class="order-bottom">
                    <span class="order-method">
                        <i class="fa-solid fa-mug-hot"></i>
                        ${order.method || "Order"}
                    </span>
                    <span class="order-total">
                        ${formatPrice(order.total || order.subtotal || 0)}
                    </span>
                </div>
            `;
            ordersContainer.appendChild(orderCard);
        });
    }
    // 6. Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });
            // Highlight the selected button
            button.classList.add("active");
            // Display the selected category
            const selectedFilter = button.dataset.filter;
            displayOrders(selectedFilter);
        });
    });
    // 7. Display all orders when page opens
    displayOrders();
});