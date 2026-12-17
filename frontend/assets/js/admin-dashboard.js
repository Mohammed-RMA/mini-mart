const API_URL = "http://localhost:3000";
const usersTable = document.getElementById("users-table");
const productsTable = document.getElementById("products-table");
const ordersTable = document.getElementById("orders-table");
const dashboardContent = document.getElementById("dashboard-content");
const adminAlert = document.getElementById("admin-alert");

let users = [];
let products = [];
let orders = [];

function addCell(row, value) {
    const cell = row.insertCell();
    cell.textContent = value ?? "—";
    return cell;
}

// switching 
function showSection(section) {
    document.getElementById("overview-section").classList.add("d-none");
    document.getElementById("users-section").classList.add("d-none");
    document.getElementById("products-section").classList.add("d-none");
    document.getElementById("orders-section").classList.add("d-none");
    document.getElementById(section + "-section").classList.remove("d-none");
}

// users
function renderUsers() {
    const activeUsers = users.filter(user => user.isActive).length;

    document.getElementById("user-total").textContent = users.length;
    document.getElementById("user-active").textContent = activeUsers;
    document.getElementById("user-inactive").textContent = users.length - activeUsers;

    document.getElementById("overview-users").textContent = users.length;
    document.getElementById("overview-inactive").textContent = users.length - activeUsers;

    usersTable.innerHTML = "";

    users.forEach(user => {
        const row = usersTable.insertRow();

        addCell(row, user.name);
        addCell(row, user.email);
        addCell(row, user.role);
        addCell(row, user.isActive ? "Active" : "Inactive");

        const actionCell = row.insertCell();

        if (user.role === "admin") {
            actionCell.textContent = "Admin account";
            return;
        }

        const button = document.createElement("button");

        button.className = `btn btn-sm w-50 ${user.isActive ? "btn-danger" : "btn-success"}`;
        button.textContent = user.isActive ? "Ban" : "Activate";

        button.onclick = () => {
             updateField("users", user.id, "isActive", !user.isActive);
        };

        actionCell.append(button);
    });
}
// products
function renderProducts() {
    const approvedProducts = products.filter(product => product.isApproved).length;

    document.getElementById("product-total").textContent = products.length;
    document.getElementById("product-approved").textContent = approvedProducts;
    document.getElementById("product-pending").textContent = products.length - approvedProducts;

    document.getElementById("overview-products").textContent = approvedProducts;

    productsTable.innerHTML = "";

    products.forEach(product => {
        const row = productsTable.insertRow();

        addCell(row, product.title);
        addCell(row, product.category);
        addCell(row, `$${Number(product.price).toFixed(2)}`);
        addCell(row, product.stock);
        addCell(row, product.isApproved ? "Approved" : "Pending");

        const actionCell = row.insertCell();
        const button = document.createElement("button");

        button.className = `btn btn-sm ${product.isApproved ? "btn-outline-danger" : "btn-success"}`;
           button.style.width = "100px"; 
        button.textContent = product.isApproved ? "Unapprove" : "Approve";


        button.onclick = () => {
            updateField("products", product.id, "isApproved", !product.isApproved);
        };

        actionCell.append(button);

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn btn-sm btn-danger ms-2";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteProduct(product);
        actionCell.append(deleteButton);
    });
}
async function deleteProduct(product) {
 
  if (confirm("Are you sure you want to delete this product?")) {
            const response = await fetch(`${API_URL}/products/${product.id}`, {
            method: "DELETE"
        });
  }

        products = products.filter(item => item.id !== product.id);
        renderProducts();
}

// orders
function renderOrders() {
    document.getElementById("overview-orders").textContent = orders.length;
    document.getElementById("order-count").textContent = orders.length + " orders";

    ordersTable.innerHTML = "";

    orders.forEach(order => {
        const row = ordersTable.insertRow();

        const customer = users.find(user => user.id == order.userId);
        addCell(row, `#${order.id}`);
        addCell(row, customer.name);
        addCell(row, order.quantity);
        addCell(row, `$${Number(order.totalAmount).toFixed(2)}`);
    });
}

// update users and products
async function updateField(type, id, field, value) {
     await fetch(`${API_URL}/${type}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ [field]: value })
    });
    
    const records = type === "users" ? users : products;
    const record = records.find(item => item.id == id);

    record[field] = value;

    if (type === "users") {
        renderUsers();
    } else {
        renderProducts();
    }
}

//load  dashboard
async function loadDashboard() {
    const usersResponse = await fetch(`${API_URL}/users`);
    const productsResponse = await fetch(`${API_URL}/products`);
    const ordersResponse = await fetch(`${API_URL}/orders`);

    users = await usersResponse.json();
    products = await productsResponse.json();
    orders = await ordersResponse.json();

    renderUsers();
    renderProducts();
    renderOrders();

    dashboardContent.classList.remove("d-none");

    showSection("overview");
}

loadDashboard();