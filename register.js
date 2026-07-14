const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    // Validation

    if (username.length < 3) {
        message.style.color = "red";
        message.textContent = "Username must be at least 3 characters.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.textContent = "Enter a valid email.";
        return;
    }

    const passwordPattern = /^(?=.*\d).{8,}$/;

    if (!passwordPattern.test(password)) {
        message.style.color = "red";
        message.textContent =
            "Password must be at least 8 characters and contain one number.";
        return;
    }

    // Get existing users

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Duplicate Email Check

    const exists = users.find(user => user.email === email);

    if (exists) {
        message.style.color = "red";
        message.textContent = "Email already registered.";
        return;
    }

    // Hash Password

    const hashedPassword = await hashPassword(password);

    users.push({
        username,
        email,
        password: hashedPassword
    });

    localStorage.setItem("users", JSON.stringify(users));

    message.style.color = "lime";
    message.textContent = "Registration Successful! Redirecting...";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);

});