

document.addEventListener("DOMContentLoaded", () => {

    // 1. GET HTML ELEMENTS

    const drinkName = document.getElementById("drinkName");
    const drinkDescription = document.getElementById("drinkDescription");
    const drinkPrice = document.getElementById("drinkPrice");
    const drinkImage = document.getElementById("drinkImage");

    const quantityDisplay = document.getElementById("quantity");
    const decreaseQty = document.getElementById("decreaseQty");
    const increaseQty = document.getElementById("increaseQty");
    const addToCart = document.getElementById("addToCart");

    const optionTitle1 = document.getElementById("optionTitle1");
    const optionTitle2 = document.getElementById("optionTitle2");
    const optionTitle3 = document.getElementById("optionTitle3");

    const optionChoices1 = document.getElementById("optionChoices1");
    const optionChoices2 = document.getElementById("optionChoices2");
    const optionChoices3 = document.getElementById("optionChoices3");


    // 2. GET THE SELECTED DRINK

    const params = new URLSearchParams(window.location.search);
    const selectedDrink = params.get("drink");


    // 3. ALL DRINK INFORMATION

    const drinks = {

        "iced-latte": {
            name: "Iced Latte",
            description: "Chilled espresso blended with smooth milk for a refreshing coffee experience.",
            price: 2500,
            image: "images/Iced-latte.JPEG",
            sizes: { Small: 2000, Medium: 2500, Large: 3000 }
        },

        "cappuccino": {
            name: "Cappuccino",
            description: "Rich espresso topped with steamed milk and creamy foam.",
            price: 2800,
            image: "images/Cappuccino.JPEG",
            sizes: { Small: 2300, Medium: 2800, Large: 3300 }
        },

        "mocha": {
            name: "Mocha",
            description: "A delicious blend of espresso, smooth milk and rich chocolate.",
            price: 3000,
            image: "images/Mocha.JPEG",
            sizes: { Small: 2500, Medium: 3000, Large: 3500 }
        },

        "vanilla-latte": {
            name: "Vanilla Latte",
            description: "Smooth espresso and steamed milk infused with sweet vanilla.",
            price: 3000,
            image: "images/Vanilla-latte.JPEG",
            sizes: { Small: 2500, Medium: 3000, Large: 3500 }
        },

        "espresso": {
            name: "Espresso",
            description: "A bold and rich shot of freshly brewed espresso.",
            price: 1800,
            image: "images/Espresso.JPEG",
            sizes: { Single: 1800, Double: 2000, Triple: 2300 }
        },

        "americano": {
            name: "Americano",
            description: "Rich espresso diluted with hot water for a smooth coffee taste.",
            price: 2200,
            image: "images/Americano.JPEG",
            sizes: { Small: 1800, Medium: 2200, Large: 2600 }
        },

        "caramel-macchiato": {
            name: "Caramel Macchiato",
            description: "Espresso layered with creamy milk and sweet caramel.",
            price: 3500,
            image: "images/Caramel-macchiato.JPEG",
            sizes: { Small: 3000, Medium: 3500, Large: 4000 }
        },

        "flat-white": {
            name: "Flat White",
            description: "A smooth combination of espresso and velvety steamed milk.",
            price: 2800,
            image: "images/Flat-white.JPEG",
            sizes: { Small: 2300, Medium: 2800, Large: 3300 }
        },

        "cold-brew": {
            name: "Cold Brew",
            description: "Slow-steeped coffee served chilled for a smooth refreshing taste.",
            price: 2700,
            image: "images/Cold-brew.JPEG",
            sizes: { Small: 2200, Medium: 2700, Large: 3200 }
        },

        "iced-mocha": {
            name: "Iced Mocha",
            description: "Chilled espresso, creamy milk and rich chocolate served over ice.",
            price: 3200,
            image: "images/Iced-mocha.JPEG",
            sizes: { Small: 2700, Medium: 3200, Large: 3700 }
        },

        "spanish-latte": {
            name: "Spanish Latte",
            description: "A creamy espresso drink blended with sweet condensed milk.",
            price: 3300,
            image: "images/Spanish-latte.JPEG",
            sizes: { Small: 2800, Medium: 3300, Large: 3800 }
        },

        "hazelnut-latte": {
            name: "Hazelnut Latte",
            description: "Smooth espresso and milk infused with delicious hazelnut flavour.",
            price: 3300,
            image: "images/Hazelnut-latte.JPEG",
            sizes: { Small: 2800, Medium: 3300, Large: 3800 }
        }

    };


    const drink = drinks[selectedDrink];

    if (!drink) {
        drinkName.textContent = "Drink not found";
        return;
    }

    drinkName.textContent = drink.name;
    drinkDescription.textContent = drink.description;
    drinkImage.src = drink.image;


    // 4. CUSTOMISATION OPTIONS

    const customOptions = {

        "iced-latte": {
            titles: ["Choose your size", "Choose your milk", "Choose your ice level"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Less ice", "Regular ice", "Extra ice"]
            ]
        },

        "cappuccino": {
            titles: ["Choose your size", "Choose your milk", "Choose your foam"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Regular foam", "Extra foam", "Less foam"]
            ]
        },

        "mocha": {
            titles: ["Choose your size", "Choose your milk", "Choose your chocolate"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Light chocolate", "Regular chocolate", "Extra chocolate"]
            ]
        },

        "vanilla-latte": {
            titles: ["Choose your size", "Choose your milk", "Choose your vanilla"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Light vanilla", "Regular vanilla", "Extra vanilla"]
            ]
        },

        "espresso": {
            titles: ["Choose your shot", "Choose your strength", "Choose your sweetness"],
            choices: [
                ["Single", "Double", "Triple"],
                ["Mild", "Regular", "Strong"],
                ["No sugar", "Less sugar", "Regular sugar"]
            ]
        },

        "americano": {
            titles: ["Choose your size", "Choose your water level", "Choose your extra shot"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Less water", "Regular water", "Extra water"],
                ["No extra shot", "One extra shot", "Two extra shots"]
            ]
        },

        "caramel-macchiato": {
            titles: ["Choose your size", "Choose your milk", "Choose your caramel"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Light caramel", "Regular caramel", "Extra caramel"]
            ]
        },

        "flat-white": {
            titles: ["Choose your size", "Choose your milk", "Choose your shot"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Single shot", "Double shot", "Triple shot"]
            ]
        },

        "cold-brew": {
            titles: ["Choose your size", "Choose your ice level", "Choose your sweetness"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Less ice", "Regular ice", "Extra ice"],
                ["No sugar", "Less sugar", "Regular sugar"]
            ]
        },

        "iced-mocha": {
            titles: ["Choose your size", "Choose your milk", "Choose your ice level"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Less ice", "Regular ice", "Extra ice"]
            ]
        },

        "spanish-latte": {
            titles: ["Choose your size", "Choose your milk", "Choose your sweetness"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Less sweet", "Regular", "Extra sweet"]
            ]
        },

        "hazelnut-latte": {
            titles: ["Choose your size", "Choose your milk", "Choose your hazelnut"],
            choices: [
                ["Small", "Medium", "Large"],
                ["Regular", "Oat", "Almond"],
                ["Light hazelnut", "Regular hazelnut", "Extra hazelnut"]
            ]
        }

    };


    // 5. EXTRA PRICES

    const extraPrices = {
        "Oat": 500,
        "Almond": 700,
        "Extra foam": 300,
        "Extra chocolate": 400,
        "Extra vanilla": 300,
        "Extra caramel": 300,
        "Extra hazelnut": 400,
        "Extra sweet": 200,
        "One extra shot": 500,
        "Two extra shots": 1000,
        "Double shot": 500,
        "Triple shot": 1000
    };


    // 6. QUANTITY

    let quantity = 1;

    let selectedValues = ["", "", ""];


    // 7. CALCULATE THE PRICE

    function calculateUnitPrice() {

        let total = drink.price;

        const firstChoice = selectedValues[0];

        if (drink.sizes[firstChoice] !== undefined) {
            total = drink.sizes[firstChoice];
        }

        selectedValues.forEach((option, index) => {

            if (index === 0) return;

            total += extraPrices[option] || 0;

        });

        return total;

    }


    function updatePrice() {

        const unitPrice = calculateUnitPrice();

        const finalTotal = unitPrice * quantity;

        drinkPrice.textContent = `₦${finalTotal.toLocaleString()}`;

    }


    // 8. CREATE CUSTOMISATION BUTTONS

    function createButtons(container, options, groupIndex) {

        container.innerHTML = "";

        options.forEach(option => {

            const button = document.createElement("button");

            button.type = "button";

            if (groupIndex === 0 && drink.sizes[option] !== undefined) {

                button.textContent =
                    `${option} - ₦${drink.sizes[option].toLocaleString()}`;

            } else {

                const extraCharge = extraPrices[option] || 0;

                if (extraCharge > 0) {
                    button.textContent =
                        `${option} +₦${extraCharge.toLocaleString()}`;
                } else {
                    button.textContent = `${option} (Included)`;
                }

            }

            button.addEventListener("click", () => {

                const allButtons = container.querySelectorAll("button");

                allButtons.forEach(btn => {
                    btn.classList.remove("selected");
                });

                button.classList.add("selected");

                selectedValues[groupIndex] = option;

                updatePrice();

            });

            container.appendChild(button);

        });

    }


    // 9. DISPLAY THE CUSTOMISATION OPTIONS

    const selectedOptions = customOptions[selectedDrink];

    if (selectedOptions) {

        optionTitle1.textContent = selectedOptions.titles[0];
        optionTitle2.textContent = selectedOptions.titles[1];
        optionTitle3.textContent = selectedOptions.titles[2];

        createButtons(optionChoices1, selectedOptions.choices[0], 0);
        createButtons(optionChoices2, selectedOptions.choices[1], 1);
        createButtons(optionChoices3, selectedOptions.choices[2], 2);


        // SELECT DEFAULT OPTIONS

        function selectDefault(container, groupIndex, options) {

            let defaultOption = options.find(option =>
                option === "Medium" ||
                option === "Double" ||
                option === "Regular" ||
                option.startsWith("Regular ") ||
                option === "No extra shot" ||
                option === "No sugar" ||
                option === "Single shot"
            );

            if (!defaultOption) {
                defaultOption = options[0];
            }

            selectedValues[groupIndex] = defaultOption;

            const buttons = container.querySelectorAll("button");

            buttons.forEach(button => {

                const buttonOption = button.textContent
                    .replace(/\s+-\s+₦[\d,]+$/, "")
                    .replace(/\s+\(Included\)$/, "")
                    .replace(/\s+\+₦[\d,]+$/, "");

                if (buttonOption === defaultOption) {
                    button.classList.add("selected");
                }

            });

        }

        selectDefault(optionChoices1, 0, selectedOptions.choices[0]);
        selectDefault(optionChoices2, 1, selectedOptions.choices[1]);
        selectDefault(optionChoices3, 2, selectedOptions.choices[2]);

    }


    // 10. UPDATE THE INITIAL PRICE

    updatePrice();


    // 11. INCREASE QUANTITY

    increaseQty.addEventListener("click", () => {

        quantity++;

        quantityDisplay.textContent = quantity;

        updatePrice();

    });


    // 12. DECREASE QUANTITY

    decreaseQty.addEventListener("click", () => {

        if (quantity > 1) {

            quantity--;

            quantityDisplay.textContent = quantity;

            updatePrice();

        }

    });


    // 13. ADD TO CART

    addToCart.addEventListener("click", () => {

        const unitPrice = calculateUnitPrice();

        let cart = JSON.parse(localStorage.getItem("brewCart")) || [];

        const cartItem = {

            id: Date.now(),

            drink: drink.name,

            image: drink.image,

            options: [...selectedValues],

            quantity: quantity,

            price: unitPrice,

            total: unitPrice * quantity

        };

        cart.push(cartItem);

        localStorage.setItem("brewCart", JSON.stringify(cart));

        alert("Added to cart successfully! ☕");

        window.location.href = "cart.html";

    });

});
