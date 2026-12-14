
// Initialise EmailJS
emailjs.init({
    publicKey: "l6ig6OD59Qq8rt1dF",
});

// Wait for the HTML to load
document.addEventListener("DOMContentLoaded", () => {

    console.log("Ready!");

    // Select the contact form
    const form = document.querySelector(".contact-form");

    // Select the success popup and close button
    const successPopup = document.querySelector("#successPopup");
    const closePopup = document.querySelector("#closePopup");

    // Check that all elements exist
    if (!form || !successPopup || !closePopup) {
        console.error("A contact form or popup element is missing.");
        return;
    }

    // Listen for form submission
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        // Send the form using EmailJS
        emailjs.sendForm(
            "service_5ifng7h",
            "template_4yy39t8",
            form
        ).then(() => {

            // Show the celebration popup
            successPopup.style.display = "flex";

            // Clear the form
            form.reset();

        }).catch((error) => {

            // Show an error if sending fails
            alert("Message could not be sent. Please try again.");
            console.error("EmailJS error:", error);

        });

    });

    // Close the success popup
    closePopup.addEventListener("click", () => {
        successPopup.style.display = "none";
    });

});
