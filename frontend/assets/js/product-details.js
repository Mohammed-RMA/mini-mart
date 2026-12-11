const productDetails = document.getElementById("product-details");
const productId = new URLSearchParams(window.location.search).get("id");

function showMessage(message) {
  productDetails.innerHTML = `
    <div class="card border-0 shadow-sm">
      <div class="card-body text-center py-5">
        <p class="text-secondary mb-3">${message}</p>
        <a href="products.html" class="btn btn-primary btn-sm">Back to Products</a>
      </div>
    </div>
  `;
}

function displayProduct(product) {
  productDetails.innerHTML = `
    <article class="card border-0 shadow-sm overflow-hidden">
      <div class="row g-0">
        <div class="col-md-6 bg-body-secondary p-3 p-md-4">
          <div class="ratio ratio-4x3 rounded-3 overflow-hidden bg-light">
            <img id="product-image" class="w-100 h-100 object-fit-cover" alt="" />
          </div>
        </div>
        <div class="col-md-6">
          <div class="card-body h-100 d-flex flex-column p-4 p-lg-5">
            <span id="product-category" class="badge bg-primary-subtle text-primary align-self-start text-capitalize"></span>
            <h1 id="product-title" class="h3 fw-bold mt-3 mb-2"></h1>
            <p id="product-description" class="text-secondary"></p>
            <hr />
            <p id="product-price" class="h3 fw-bold text-primary mb-4"></p>
            <div class="row g-3 mb-4">
              <div class="col-6">
                <p class="small text-secondary mb-1">Availability</p>
                <strong id="product-stock"></strong>
              </div>
              <div class="col-6">
                <p class="small text-secondary mb-1">Seller</p>
                <strong id="product-seller"></strong>
              </div>
            </div>
           <div class="d-flex flex-wrap justify-content-between mt-auto">
  <a href="products.html" class="btn btn-outline-primary">
    <i class="fa-solid fa-arrow-left me-2"></i>Back to Products
  </a>

  <button id="add-to-cart" class="btn btn-primary" 
          ${Number(product.stock) <= 0 ? "disabled" : ""}>
    <i class="fa-solid fa-cart-plus me-2"></i>
    Add to Cart
  </button>
</div>
            
          </div>
        </div>
      </div>
    </article>
  `;

  const image = document.getElementById("product-image");
  image.src = product.image && !product.image.includes("BASE64_IMAGE_DATA")
    ? product.image
    : "../assets/images/p1.jpg";
  image.alt = product.title;

  document.getElementById("product-category").textContent = product.category;
  document.getElementById("product-title").textContent = product.title;
  document.getElementById("product-description").textContent = product.description;
  document.getElementById("product-price").textContent = `$${Number(product.price).toFixed(2)}`;
  document.getElementById("product-stock").textContent = Number(product.stock) > 0
    ? `${product.stock} in stock`
    : "Out of stock";
  document.getElementById("product-seller").textContent = product.sellerId
    ? `Seller #${product.sellerId}`
    : "MiniMart seller";
  document.getElementById("product-breadcrumb").textContent = product.title;
}

async function getProductDetails() {
  if (!productId) {
    showMessage("Product not found.");
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:3000/products/${encodeURIComponent(productId)}`
    );

    if (response.status === 404) {
      showMessage("Product not found.");
      return;
    }

    if (!response.ok) {
      throw new Error("Failed to load product details.");
    }

    const product = await response.json();

    if (!product.isApproved) {
      showMessage("This product is not available.");
      return;
    }

    displayProduct(product);
  } catch (error) {
    showMessage("Unable to load product details. Please try again.");
    console.error(error);
  }
}

getProductDetails();
