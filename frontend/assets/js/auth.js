document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const icon = button.querySelector("i");
    const isPassword = input.type === "password";

    input.type = isPassword ? "text" : "password";
    button.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
    icon.classList.toggle("fa-eye", !isPassword);
    icon.classList.toggle("fa-eye-slash", isPassword);
  });
});

async function getResponseError(response, fallbackMessage) {
  const responseBody = await response.text();
  if (!responseBody) return fallbackMessage;

  try {
    const error = JSON.parse(responseBody);
    if (typeof error === "string") return error;
    return error.message || fallbackMessage;
  } catch {
    return responseBody;
  }
}

const registerForm = document.getElementById("register-form");

if (registerForm) {
  const registerAlert = document.getElementById("register-alert");
  const submitButton = registerForm.querySelector('button[type="submit"]');

  registerForm.addEventListener("submit", async event => {
    event.preventDefault();
    registerAlert.className = "alert d-none";
    registerAlert.textContent = "";

    const formData = new FormData(registerForm);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirm-password");

    if (password !== confirmPassword) {
      registerAlert.textContent = "Passwords do not match.";
      registerAlert.className = "alert alert-danger";
      return;
    }

    submitButton.disabled = true;

    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name").trim(),
          email: formData.get("email").trim(),
          password,
          role: "user",
          isActive: true
        })
      });

      if (!response.ok) {
        throw new Error(await getResponseError(response, "Registration failed. Please try again."));
      }

      registerAlert.textContent = "Your account was created successfully. You can now sign in.";
      registerAlert.className = "alert alert-success";
      registerForm.reset();
    } catch (error) {
      registerAlert.textContent = error.message || "Unable to register. Make sure the backend is running.";
      registerAlert.className = "alert alert-danger";
      console.error(error);
    } finally {
      submitButton.disabled = false;
    }
  });
}

const loginForm = document.getElementById("login-form");

if (loginForm) {
  const loginAlert = document.getElementById("login-alert");
  const submitButton = document.getElementById("login-submit");

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    loginAlert.className = "alert d-none";
    loginAlert.textContent = "";
    submitButton.disabled = true;

    const formData = new FormData(loginForm);

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email").trim(),
          password: formData.get("password")
        })
      });

      if (!response.ok) {
        throw new Error(await getResponseError(response, "Email or password is incorrect."));
      }

      const { accessToken, user } = await response.json();
      if (user.isActive === false) {
        throw new Error("This account is inactive. Please contact an administrator.");
      }
      if (user.role !== "admin" && user.role !== "user") {
        throw new Error("This account does not have a supported role.");
      }

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("currentUser", JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive
      }));

      window.location.href = user.role === "admin" ? "./admin-dashboard.html" : "./user-dashboard.html";
    } catch (error) {
      loginAlert.textContent = error.message || "Unable to sign in. Make sure the backend is running.";
      loginAlert.className = "alert alert-danger";
      console.error(error);
    } finally {
      submitButton.disabled = false;
    }
  });
}
