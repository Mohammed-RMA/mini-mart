// toggle password 
document.querySelectorAll("[password-toggle]").forEach(button => {
    button.addEventListener("click", () => {
        const input = button.parentElement.querySelector("input");

        if (input.type === "password") {
            input.type = "text";
        } else {
            input.type = "password";
        }
    });
});


// register
const registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", async event => {
        event.preventDefault();

        const name = document.getElementById("full-name").value;
        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const alertBox = document.getElementById("register-alert");
        if (password !== confirmPassword) {
            alertBox.textContent = "Passwords do not match";
            alertBox.className = "alert alert-danger";
            return;
        }

        const response = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
               id:crypto.randomUUID(),
                name: name,
                email: email,
                password: password,
                role: "user",
                isActive: true
            })
        });
        if (response.ok) {
            alertBox.textContent = "account created successfully!";
            alertBox.className = "alert alert-success";
            registerForm.reset();
        } else {
            alertBox.textContent = "registration failed. ";
            alertBox.className = "alert alert-danger";
        }
    });
}


// login
const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", async event => {
        event.preventDefault();

        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;
        const alertBox = document.getElementById("login-alert");

        const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        if (response.ok) {

            const data = await response.json();

            localStorage.setItem("accessToken", data.accessToken);
            localStorage.setItem("currentUser", JSON.stringify(data.user));

            if (data.user.role === "admin") {
                window.location.href = "./admin-dashboard.html";
            } else {
                window.location.href = "./user-dashboard.html";
            }

        } else {
            alertBox.textContent = "login failed ";
            alertBox.className = "alert alert-danger";
        }
    });
}
