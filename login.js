const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const hashedPassword = await hashPassword(password);

    const user = users.find(
        u => u.email === email && u.password === hashedPassword
    );

    if (!user) {

        message.style.color = "red";
        message.textContent = "Invalid Email or Password.";

        return;
    }

    // Save Login Session

    localStorage.setItem("loggedInUser", JSON.stringify(user));

    message.style.color = "lime";
    message.textContent = "Login Successful!";

    setTimeout(() => {

        window.location.href = "dashboard.html";

    }, 1000);

});