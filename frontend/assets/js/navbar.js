class MyNavbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <nav class="navbar navbar-expand-md border-bottom bg-white">
                <div class="container">
                    <a href="../index.html" class="navbar-brand fw-bold">
                        <span class="site-brand-icon">
                            <i class="fa-solid fa-store" style="color: #0B5ED7;"></i>
                        </span>
                        Mini<span class="text-primary">Mart</span>
                    </a>

                    <button class="navbar-toggler" type="button"
                        data-bs-toggle="collapse" data-bs-target="#menu">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="menu">
                        <ul class="navbar-nav mx-auto">
                            <li class="nav-item">
                                <a class="nav-link" href="../index.html">Home</a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="../pages/products.html">Products</a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link d-none" id="dashboard-link" href="#">Dashboard</a>
                            </li>
                        </ul>

                        <div class="navbar-nav align-items-center gap-2">
                            <a href="../pages/login.html" class="nav-link" id="login-btn">Login</a>

                            <a href="../pages/register.html" class="btn btn-primary btn-sm" id="register-btn">
                                Register
                            </a>

                            <span id="user-name" class="fw-bold"></span>

                            <button class="btn btn-outline-danger btn-sm d-none" id="logout-btn">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        `;

        this.updateNav();

        this.querySelector("#logout-btn").addEventListener("click", () => {
            localStorage.removeItem("currentUser");
            localStorage.removeItem("productId");
            localStorage.removeItem("accessToken");
            window.location.href = "../index.html";
        });
    }

    updateNav() {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        const login = this.querySelector("#login-btn");
        const register = this.querySelector("#register-btn");
        const logout = this.querySelector("#logout-btn");
        const userName = this.querySelector("#user-name");
        const dashboard = this.querySelector("#dashboard-link");

        if (currentUser) {
            login.classList.add("d-none");
            register.classList.add("d-none");

            userName.textContent = currentUser.name;
            logout.classList.remove("d-none");

            dashboard.classList.remove("d-none");

            if (currentUser.role === "admin") {
                dashboard.href = "../pages/admin-dashboard.html";
            } else {
                dashboard.href = "../pages/user-dashboard.html";
            }

        } else {
            login.classList.remove("d-none");
            register.classList.remove("d-none");
            userName.textContent = "";
            logout.classList.add("d-none");
            dashboard.classList.add("d-none");
        }
    }
}

customElements.define("my-navbar", MyNavbar);
