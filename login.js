
// UniMed Login Form Validation

document.getElementById("loginForm").addEventListener("submit", function(event) {

    // Prevent immediate form submission
    event.preventDefault();

    // Get form values
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    // Check university email
    const universityEmailPattern = /^[^\s@]+@g\.bracu\.ac\.bd$/i;

    if (!universityEmailPattern.test(email)) {
        message.textContent = "Please use your BRAC University email ending with @g.bracu.ac.bd.";
        return;
    }

    // Check minimum password length
    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        return;
    }

    // Display temporary message
    message.textContent = "Details are valid! Login authentication will be enabled after connecting PHP and MySQL.";

});
