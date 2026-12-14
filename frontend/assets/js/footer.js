
class MyFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
           <footer class="bg-dark text-white-50 pt-5 pb-3">
  <div class="container ">
    <div class="row justify-content-between">
  <div class="col-md-5">
    <h5 class="text-white">MiniMart</h5>
    <p class="small">A trusted online marketplace where people buy and sell great products with confidence.</p>
  </div>
  <div class="col-6 col-md-2">
    <h6 class="text-white">Marketplace</h6>
    <a href="../index.html" class="d-block small text-white-50 text-decoration-none">Home</a>
    <a href="../pages/products.html" class="d-block small text-white-50 text-decoration-none">Products</a>
  </div>

  <div class="col-6 col-md-2">
    <h6 class="text-white">Account</h6>
    <a href="../pages/login.html" class="d-block small text-white-50 text-decoration-none">Login</a>
    <a href="../pages/register.html" class="d-block small text-white-50 text-decoration-none">Register</a>
  </div>
</div>
    <hr class="border-secondary my-4" />
    <div class="d-flex justify-content-between small">
      <span>© 2026 MiniMart All rights reserved.</span>
      <div class="d-flex  gap-3">
        <a href="#" class="text-white-50 text-decoration-none">Privacy Policy</a>
        <a href="#" class="text-white-50 text-decoration-none">Terms of Service</a>
        <a href="#" class="text-white-50 text-decoration-none">Help Center</a>
      </div>
    </div>
  </div>
</footer>

        `;
    }
}

customElements.define("my-footer", MyFooter);
