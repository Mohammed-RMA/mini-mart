{
const API_URL = "http://localhost:3000";
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const cartItems = document.getElementById("cart-items");
const alertBox = document.getElementById("cart-alert");

let products = [];
let cart = [];
const cartModal = new bootstrap.Modal(document.getElementById("cartModal"));

document.getElementById("cartBtn").onclick = loadCart;
async function loadCart() {
    cart = JSON.parse(localStorage.getItem(`cart_${currentUser.id}`)) || [];

    if (cart.length > 0) {
        const response = await fetch(`${API_URL}/products`);
        products = await response.json();

        cart = cart.filter(item =>
            products.find(p => String(p.id) === String(item.productId))
        );

        localStorage.setItem(`cart_${currentUser.id}`, JSON.stringify(cart));
    }

    displayCart();
}

function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="card border-0 shadow-sm p-5 text-center">
                <p class="text-secondary mb-3">Your cart is empty.</p>
                <a href="../pages/products.html" class="btn btn-primary">
                    <i class="fa-solid fa-arrow-left me-2"></i>
                    Browse Products
                </a>
            </div>
        `;
        return;
    }

    let totalPrice = 0;
    let rowsHtml = "";

    cart.forEach(item => {
        const product = products.find(p => String(p.id) === String(item.productId));
        if (!product) return;

        const itemTotal = Number(product.price) * Number(item.quantity);
        totalPrice += itemTotal;

        rowsHtml += `
            <tr>
                <td class="px-3">
                    <div class="d-flex align-items-center gap-3">
                        <img src="${product.image}" alt="${product.title}"
                            class="rounded" style="width: 70px; height: 70px; object-fit: cover;">
                        <div>
                            <h6 class="mb-1">${product.title}</h6>
                            <small class="text-secondary">${product.stock} in stock</small>
                        </div>
                    </div>
                </td>
                <td>$${Number(product.price).toFixed(2)}</td>
                <td>
                    <div class="input-group" style="width: 130px;">
                        <button class="btn btn-outline-primary btn-sm"
                            onclick="changeCartQuantity('${product.id}', -1)">-</button>
                        <input type="text" class="form-control form-control-sm text-center"
                            value="${item.quantity}" readonly>
                        <button class="btn btn-outline-primary btn-sm"
                            onclick="changeCartQuantity('${product.id}', 1)">+</button>
                    </div>
                </td>
                <td class="fw-bold">$${itemTotal.toFixed(2)}</td>
                <td>
                    <button class="btn btn-outline-danger btn-sm"
                        onclick="removeItem('${product.id}')">
                        <i class="fa-solid fa-trash me-1"></i> Remove
                    </button>
                </td>
            </tr>
        `;
    });

    cartItems.innerHTML = `
        <div class="card border-0 shadow-sm overflow-hidden mb-4">
            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                    <thead class="table-light">
                        <tr>
                            <th class="px-3 py-3">Product</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Subtotal</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
        </div>

        <div class="card border-0 shadow-sm">
            <div class="card-body d-flex justify-content-between align-items-center p-4">
                <div>
                    <span class="text-secondary">Total Price:</span>
                    <h3 class="text-primary fw-bold mb-0">$${totalPrice.toFixed(2)}</h3>
                </div>
                <div class="d-flex gap-2">
                    <a href="../pages/products.html" class="btn btn-outline-primary">
                        <i class="fa-solid fa-arrow-left me-2"></i>
                        Continue Shopping
                    </a>
                    <button class="btn btn-primary" onclick="buyNow()">
                        <i class="fa-solid fa-bag-shopping me-2"></i>
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    `;
}

function changeCartQuantity(productId, value) {
    const item = cart.find(item => String(item.productId) === String(productId));
    const product = products.find(p => String(p.id) === String(productId));
    if (!item || !product) return;
    if (Number(item.quantity) + value < 1) return;
    if (Number(item.quantity) + value > Number(product.stock)) {
        alertBox.textContent = "Not enough stock";
        alertBox.className = "alert alert-danger";
        return;
    }

    item.quantity = Number(item.quantity) + value;

    localStorage.setItem(`cart_${currentUser.id}`, JSON.stringify(cart));
    alertBox.className = "alert d-none";
    displayCart();
}

function removeItem(productId) {
    cart = cart.filter(item => String(item.productId) !== String(productId));

    localStorage.setItem(`cart_${currentUser.id}`, JSON.stringify(cart));
    alertBox.className = "alert d-none";
    displayCart();
}

async function buyNow() {
    if (cart.length === 0) return;

    let items = [];

    for (let item of cart) {
        const response = await fetch(`${API_URL}/products/${item.productId}`);
        const product = await response.json();
        const quantity = Number(item.quantity);

        if (!Number.isInteger(quantity) || quantity <= 0) {
            alertBox.textContent = "Please enter a valid quantity";
            alertBox.className = "alert alert-danger";
            return;
        }

        if (quantity > Number(product.stock)) {
            alertBox.textContent = "Not enough stock";
            alertBox.className = "alert alert-danger";
            return;
        }

        items.push({ product, quantity });
    }

    const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            userId: currentUser.id,
            items: items.map(item => ({
                productId: item.product.id,
                quantity: item.quantity
            })),
            quantity: items.reduce((total, item) => total + item.quantity, 0),
            totalAmount: items.reduce((total, item) =>
                total + Number(item.product.price) * item.quantity, 0)
        })
    });

    for (let item of items) {
        const stockResponse = await fetch(`${API_URL}/products/${item.product.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                stock: Number(item.product.stock) - item.quantity
            })
        });
    }

    cart = [];
    localStorage.setItem(`cart_${currentUser.id}`, JSON.stringify(cart));

    alertBox.textContent = "Order bought successfully!";
    alertBox.className = "alert alert-success";

    displayCart();
}

window.changeCartQuantity = changeCartQuantity;
window.removeItem = removeItem;
window.buyNow = buyNow;
}