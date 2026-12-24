const supabaseClient = window.supabase.createClient(
    "https://xezckwugiwprkmvllpgs.supabase.co",
"sb_publishable_U6QYIBt8WgMMib1EsUlYiA_dr8fkhFu"
);

document.addEventListener("DOMContentLoaded", function() {

    // 1. Select our screens
    const welcomeScreen = document.querySelector(".welcome-card");
    const signinScreen = document.querySelector("#signinScreen");
    const signupScreen = document.querySelector("#signupScreen");

    // 2. Select our buttons
    const getStartedBtn = document.querySelector("#getStartedBtn");
    const createAccountBtn = document.querySelector("#createAccountBtn");
    const backToSigninBtn = document.querySelector("#backToSigninBtn");
    const guestBtn = document.querySelector("#guestBtn");
    // 3. Select our forms
const signupForm = document.querySelector("#signupForm");
console.log("Signup form:", signupForm);
const signinForm = document.querySelector("#signinForm");
   
   signupForm.addEventListener("submit", async function(event) {
       console.log("SIGNUP SUBMIT EVENT FIRED!");
alert("Signup button is connected!");
    event.preventDefault();
    const fullName = signupForm.elements.fullName.value.trim();
const email = signupForm.elements.email.value.trim();
const password = signupForm.elements.password.value;

const { data, error } = await supabaseClient.auth.signUp({
    email: email,
    password: password,
    options: {
        emailRedirectTo: "https://brew-coffee-site-opal.vercel.app/home.html",
        data: {
            full_name: fullName
        }
    }
});

 console.log("Supabase response:", data, error);
 
     if (error) {
    alert(error.message);
    return;
}

alert("Account created successfully! Please check your email to confirm your account.");
 
});
      signinForm.addEventListener("submit", async function(event) {

    event.preventDefault();
    const email = signinForm.elements.email.value.trim();
const password = signinForm.elements.password.value;

const { data, error } = await supabaseClient.auth.signInWithPassword({
   
    email: email,
    password: password
});
    if (error) {
    alert(error.message);
    return;
}
alert("Welcome to Brew and Co.")

window.location.href = "home.html";
});


    // 3. Welcome to Sign In
    getStartedBtn.addEventListener("click", function() {
        welcomeScreen.hidden = true;
        signinScreen.hidden = false;
    });

    // 4. Sign In to Sign Up
    createAccountBtn.addEventListener("click", function() {
        signinScreen.hidden = true;
        signupScreen.hidden = false;
    });

    // 5. Sign Up back to Sign In
    backToSigninBtn.addEventListener("click", function() {
        signupScreen.hidden = true;
        signinScreen.hidden = false;
    });

    // 6. Continue as guest
    guestBtn.addEventListener("click", async function() {
    await supabaseClient.auth.signOut();
    window.location.href = "home.html";
});

});
