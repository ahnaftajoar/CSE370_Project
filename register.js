
// Student Registration Form Validation

document.getElementById("registerForm").addEventListener("submit", function(event) {

    // Prevent form submission for now
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("registerMessage");

    // Check full name
    if (fullName === "") {
        message.textContent = "Please enter your full name.";
        return;
    }

    // Check university email domain
    const universityEmailPattern = /^[^\s@]+@g\.bracu\.ac\.bd$/i;

    if (!universityEmailPattern.test(email)) {
        message.textContent =
            "Please use your BRAC University email ending with @g.bracu.ac.bd.";
        return;
    }

    // Check password length
    if (password.length < 8) {
        message.textContent =
            "Password must contain at least 8 characters.";
        return;
    }

    // Check password confirmation
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    // Validation successful
    message.textContent =
        "All details are valid! Account registration will be enabled after connecting PHP and MySQL.";

});
