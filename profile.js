// Connect to Supabase
const supabaseClient = window.supabase.createClient(
    "https://xezckwugiwprkmvllpgs.supabase.co",
    "sb_publishable_U6QYIBt8WgMMib1EsUlYiA_dr8fkhFu"
);
// Wait for HTML to load
document.addEventListener("DOMContentLoaded", async () => {
    console.log("Profile page is ready!");
    // 1. Select our profile sections
    const guestProfile = document.getElementById("guestProfile");
    const customerProfile = document.getElementById("customerProfile");
    // 2. Select customer information
    const profileName = document.getElementById("profileName");
    const displayName = document.getElementById("displayName");
    const displayEmail = document.getElementById("displayEmail");
    const displayPhone = document.getElementById("displayPhone");
    // 3. Select edit profile elements
    const editProfileBtn = document.getElementById("editProfileBtn");
    const editProfileForm = document.getElementById("editProfileForm");
    const cancelEditBtn = document.getElementById("cancelEditBtn");
    const editName = document.getElementById("editName");
    const editPhone = document.getElementById("editPhone");
    // 4. Select sign out button
    const signOutBtn = document.getElementById("signOutBtn");
    const logoutModal = document.getElementById("logoutModal");
const cancelLogout = document.getElementById("cancelLogout");
const confirmLogoutBtn = document.getElementById("confirmLogout");
    // 5. Check who is currently signed in
    const { data: { user }, error } =
        await supabaseClient.auth.getUser();
    if (error) {
        console.error("Could not retrieve user:", error.message);
        alert("Could not load your profile. Please try again.");
        return;
    }
    // 6. Show the correct profile
    if (!user) {
        guestProfile.hidden = false;
        customerProfile.hidden = true;
        return;
    } else {
        guestProfile.hidden = true;
        customerProfile.hidden = false;
    }
    // 7. Display customer information
    function displayCustomerDetails() {
        const name = user.user_metadata?.full_name || "Customer";
        const phone = user.user_metadata?.phone || "Not added yet";
        profileName.textContent = name;
        displayName.textContent = name;
        displayEmail.textContent = user.email;
        displayPhone.textContent = phone;
    }
    displayCustomerDetails();
    // 8. Open Edit Profile
    editProfileBtn.addEventListener("click", () => {
        editProfileForm.hidden = false;
        editName.value = user.user_metadata?.full_name || "";
        editPhone.value = user.user_metadata?.phone || "";
    });
    // 9. Cancel editing
    cancelEditBtn.addEventListener("click", () => {
        editProfileForm.hidden = true;
    });
    // 10. Save profile changes
    editProfileForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const newName = editName.value.trim();
        const newPhone = editPhone.value.trim();
        if (newName === "") {
            alert("Please enter your full name!");
            return;
        }
        const { data, error } = await supabaseClient.auth.updateUser({
            data: {
                full_name: newName,
                phone: newPhone
            }
        });
        if (error) {
            alert(error.message);
            return;
        }
        // Update the user information
        user.user_metadata = data.user.user_metadata;
        displayCustomerDetails();
        editProfileForm.hidden = true;
        alert("Your profile has been updated successfully!");
    });
    // 11. Open logout confirmation

signOutBtn.addEventListener("click", () => {
    logoutModal.hidden = false;
});


// 12. Cancel logout

cancelLogout.addEventListener("click", () => {
    logoutModal.hidden = true;
});


// 13. Confirm logout

confirmLogoutBtn.addEventListener("click", async () => {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    window.location.href = "index.html";

});
});