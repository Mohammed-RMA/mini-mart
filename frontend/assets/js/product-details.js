const API_URL = "http://localhost:3000";
const productDetails = document.getElementById("product-details");
const productId = localStorage.getItem("productId");
const alertBox = document.getElementById("buy-alert");
async function getProductDetails() {
  const response = await fetch(`http://localhost:3000/products/${productId}`);
  const product = await response.json();
  const sellerResponse = await fetch(`${API_URL}/users/${product.sellerId}`);
  const seller = await sellerResponse.json();
  displayProduct(product, seller);
}

function displayProduct(product, seller) {
  productDetails.innerHTML = `
        <div class="card shadow-sm border-0">

            <div class="row">

                <div class="col-6 p-4">
                    <img
                        src="${product.image}"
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
                        ${seller.name ? seller.name : "seller"}
                    </p>

                    <hr>

<div class="mb-3">
    <label class="form-label fw-bold">Quantity:</label>

    <div class="d-flex align-items-center gap-3">
        <div class="input-group " >
            <button class="btn btn-outline-primary" onclick="changeQuantity(-1)">
                -
            </button>

            <input type="number" id="quantity" class="form-control text-center" value="1" min="1" max="${product.stock}">

            <button class="btn btn-outline-primary" onclick="changeQuantity(1)"> + </button>
        </div>

       
        <button class="btn btn-primary col-6 "  onclick="buyNow()" ${product.stock <= 0 ? "disabled" : ""} >
            <i class="fa-solid fa-cart-plus me-2"></i>
            Buy Now
        </button>

    </div>
</div>


<a href="products.html" class="btn btn-outline-primary col-12 ">
    <i class="fa-solid fa-arrow-left me-2"></i>
    Back to Products
</a>

                </div>

            </div>

        </div>
    `;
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
async function buyNow() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser || currentUser.role !== "user") {
    alertBox.textContent = "only registered users can buy products";
    alertBox.className = "alert alert-danger";
    return;
  }
  

  const quantity = Number(document.getElementById("quantity").value);
  const response = await fetch(`${API_URL}/products/${productId}`);
  const product = await response.json();
  if (quantity <= 0 || isNaN(quantity)) {
    alertBox.textContent = "Please enter a valid quantity";
    alertBox.className = "alert alert-danger";
    return;
  }

  if (quantity > product.stock) {
    alertBox.textContent = "Not enough stock";
    alertBox.className = "alert alert-danger";

    return;
  }
  const totalAmount = product.price * quantity;
  await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId: currentUser.id,
      productId: product.id,
      quantity: quantity,
      totalAmount: totalAmount,
    }),
  });

  await fetch(`${API_URL}/products/${productId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      stock: product.stock - quantity,
    }),
  });
  alertBox.textContent = "Order buyed successfully!";
  alertBox.className = "alert alert-success";
  product.stock -= quantity;
  displayProduct(product);
}
