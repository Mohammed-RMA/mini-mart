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

                            <!-- cartbtn -->
                         <a href="#" class="nav-link d-none" id="cartBtn"
                            data-bs-toggle="modal"
                            data-bs-target="#cartModal">
                                <i class="fa-solid fa-cart-shopping fa-xl"></i>
                        </a>

                            <a href="../pages/login.html" class="nav-link" id="login-btn">
                                Login
                            </a>

                            <a href="../pages/register.html" class="btn btn-primary btn-sm" id="register-btn">
                                Register
                            </a>

                            <div class="dropdown d-none" id="profile-dropdown">

                                <a class="nav-link" data-bs-toggle="dropdown">
                                    <i class="fa-solid fa-circle-user fa-xl"></i>
                                </a>

                                <ul class="dropdown-menu dropdown-menu-end">
                                    <li><span class="dropdown-item-text fw-bold" id="user-name"></span></li>
                                    <li><hr class="dropdown-divider"></li>
                                    <li>
                                        <button class="dropdown-item text-danger" id="logout-btn">
                                         <i class="fa-solid fa-right-from-bracket me-2"></i>
                                            Logout
                                        </button>
                                    </li>
                                </ul>

                            </div>

                        </div>
                    </div>
                </div>
            </nav>
      <div class="modal fade" id="cartModal">
    <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content">

            <div class="modal-header">
                <h5 class="modal-title">
                    <i class="fa-solid fa-cart-shopping me-2"></i>
                    MiniMart Cart
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <div id="cart-alert" class="alert d-none"></div>
                <div id="cart-items"></div>
            </div>

        </div>
    </div>
</div> `;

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
    const cartButton = this.querySelector("#cartBtn");
    const profile = this.querySelector("#profile-dropdown");
  

    if (currentUser) {
        login.classList.add("d-none");
        register.classList.add("d-none");

        profile.classList.remove("d-none");

        userName.textContent = currentUser.name;

        dashboard.classList.remove("d-none");

        if (currentUser.role === "admin") {
            dashboard.href = "../pages/admin-dashboard.html";
            cartButton.classList.add("d-none");

        } else {
            dashboard.href = "../pages/user-dashboard.html";
            cartButton.classList.remove("d-none");

            const cart = JSON.parse(
                localStorage.getItem(`cart_${currentUser.id}`)
            ) || [];
            localStorage.setItem(`cart_${currentUser.id}`, JSON.stringify(cart));

        }

    } else {
        login.classList.remove("d-none");
        register.classList.remove("d-none");

        profile.classList.add("d-none");
        dashboard.classList.add("d-none");
        cartButton.classList.add("d-none");
    }
}
}

customElements.define("my-navbar", MyNavbar);
