
document.addEventListener("DOMContentLoaded", () => {

    // GET HTML ELEMENTS

    const cartItems = document.getElementById("cartItems");
    const subtotalDisplay = document.getElementById("subtotal");
    const totalDisplay = document.getElementById("total");


    // GET SAVED CART

    let cart = JSON.parse(localStorage.getItem("brewCart")) || [];


    // FORMAT PRICE

    function formatPrice(price) {
        return `₦${price.toLocaleString()}`;
    }


    // SAVE CART

    function saveCart() {
        localStorage.setItem("brewCart", JSON.stringify(cart));
    }


    // DISPLAY CART ITEMS

    function displayCart() {

        cartItems.innerHTML = "";

        let subtotal = 0;


        // CHECK IF CART IS EMPTY

        if (cart.length === 0) {

            const emptyMessage = document.createElement("p");

            emptyMessage.textContent = "Your cart is empty ☕";

            cartItems.appendChild(emptyMessage);

        }


        // CREATE EACH CART CARD

        cart.forEach((item, index) => {

            const card = document.createElement("div");
            card.className = "cart-card";


            // IMAGE

            const imageContainer = document.createElement("div");
            imageContainer.className = "cart-image";

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.drink;

            imageContainer.appendChild(image);


            // DRINK INFORMATION

            const info = document.createElement("div");
            info.className = "cart-info";

            const name = document.createElement("h3");
            name.textContent = item.drink;

            const options = document.createElement("p");

            options.textContent = item.options
                .filter(option => option !== "")
                .join(" · ");

            const price = document.createElement("h4");
            price.textContent = formatPrice(item.price * item.quantity);


            // QUANTITY CONTROLS

            const quantityControl = document.createElement("div");
            quantityControl.className = "cart-quantity";

            const decreaseButton = document.createElement("button");
            decreaseButton.type = "button";
            decreaseButton.textContent = "−";

            const quantityNumber = document.createElement("span");
            quantityNumber.textContent = item.quantity;

            const increaseButton = document.createElement("button");
            increaseButton.type = "button";
            increaseButton.textContent = "+";


            // DECREASE QUANTITY

            decreaseButton.addEventListener("click", () => {

                if (item.quantity > 1) {

                    item.quantity--;

                    item.total = item.price * item.quantity;

                    saveCart();

                    displayCart();

                }

            });


            // INCREASE QUANTITY

            increaseButton.addEventListener("click", () => {

                item.quantity++;

                item.total = item.price * item.quantity;

                saveCart();

                displayCart();

            });


            quantityControl.appendChild(decreaseButton);
            quantityControl.appendChild(quantityNumber);
            quantityControl.appendChild(increaseButton);


            info.appendChild(name);
            info.appendChild(options);
            info.appendChild(price);
            info.appendChild(quantityControl);


            // DELETE BUTTON

            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-btn";
            deleteButton.type = "button";

            const deleteIcon = document.createElement("i");
            deleteIcon.className = "fa-solid fa-trash-can";

            deleteButton.appendChild(deleteIcon);


            deleteButton.addEventListener("click", () => {

                cart.splice(index, 1);

                saveCart();

                displayCart();

            });


            // PUT EVERYTHING INSIDE THE CARD

            card.appendChild(imageContainer);
            card.appendChild(info);
            card.appendChild(deleteButton);

            cartItems.appendChild(card);


            // ADD TO SUBTOTAL

            subtotal += item.price * item.quantity;

        });


        // UPDATE TOTALS

        subtotalDisplay.textContent = formatPrice(subtotal);

        totalDisplay.textContent = formatPrice(subtotal);

    }


    // DISPLAY CART WHEN PAGE OPENS

    displayCart();

});
