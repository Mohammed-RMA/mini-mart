const productDetails = document.getElementById("product-details");

const productId = localStorage.getItem("productId");

async function getProductDetails() {
  const response = await fetch(`http://localhost:3000/products/${productId}`);

  const product = await response.json();

  displayProduct(product);
}

function displayProduct(product) {
  productDetails.innerHTML = `
        <div class="card shadow-sm border-0">

            <div class="row">

                <div class="col-6 p-4">
                    <img
                        src="../assets/images/p1.jpg"
                        class="w-100"
                        alt="${product.title}"
                    >
                </div>

                <div class="col-6 p-4">

                    <span class="badge bg-primary">
                        ${product.category}
                    </span>

                    <h2 class="mt-3">${product.title}</h2>

                    <p class="text-secondary">
                        ${product.description}
                    </p>

                    <hr>

                    <h3 class="text-primary">
                        $${Number(product.price).toFixed(2)}
                    </h3>

                    <p>
                        <strong>Availability:</strong>
                        ${product.stock > 0 ? product.stock + " in stock" : "Out of stock"}
                    </p>

                    <p>
                        <strong>Seller:</strong>
                        ${product.sellerId ? "Seller #" + product.sellerId : "MiniMart seller"}
                    </p>

                    <hr>

<div class="mb-3">
    <label class="form-label fw-bold">Quantity:</label>

    <div class="d-flex align-items-center gap-3">
        <div class="input-group" style="width: 180px;">
            <button class="btn btn-outline-primary" onclick="changeQuantity(-1)">
                -
            </button>

            <input
                type="number"
                id="quantity"
                class="form-control text-center"
                value="1"
                min="1"
                max="${product.stock}"
                readonly
            >

            <button class="btn btn-outline-primary" onclick="changeQuantity(1)">
                +
            </button>
        </div>

       
        <button class="btn btn-primary" ${product.stock <= 0 ? "disabled" : ""}>
            <i class="fa-solid fa-cart-plus me-2"></i>
            Buy Now
        </button>

    </div>
</div>


<a href="products.html" class="btn btn-outline-primary">
    <i class="fa-solid fa-arrow-left me-2"></i>
    Back to Products
</a>

                </div>

            </div>

        </div>
    `;

  document.getElementById("product-breadcrumb").textContent = product.title;
}

getProductDetails();

function changeQuantity(value) {
    const quantity = document.getElementById("quantity");

    let currentQuantity = Number(quantity.value);

    currentQuantity += value;

    if (currentQuantity >= 1 && currentQuantity <= Number(quantity.max)) {
        quantity.value = currentQuantity;
    }
}