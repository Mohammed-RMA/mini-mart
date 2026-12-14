
class MyNavbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
           <nav class="navbar navbar-expand-md border-bottom bg-white">
  <div class="container">
    <a href="../index.html" class="navbar-brand fw-bold">
      <span class="site-brand-icon ">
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
      </ul>
      <div class="navbar-nav align-items-center gap-2">
        <a href="../pages/login.html" class="nav-link">Login</a>

        <a href="../pages/register.html" class="btn btn-primary btn-sm">
          Register
        </a>
      </div>
    </div>
  </div>
</nav>
        `;
    }
}

customElements.define("my-navbar", MyNavbar);
