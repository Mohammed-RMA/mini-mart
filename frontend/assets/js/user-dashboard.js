const API_URL = "http://localhost:3000";
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const userId = currentUser?.id;
const productsTable = document.getElementById("products-table");
const ordersTable = document.getElementById("orders-table");
const dashboardContent = document.getElementById("dashboard-content");

function addCell(row, value) {
    const cell = row.insertCell();
    cell.textContent = value || "—";
    return cell;
}

//products
function renderProducts(products) {
    document.getElementById("product-count").textContent = products.length;

    document.getElementById("pending-count").textContent =
        products.filter(product => !product.isApproved).length;

    productsTable.innerHTML = "";

    products.forEach(product => {
        const row = productsTable.insertRow();

        addCell(row, product.title);
        addCell(row, product.category);
        addCell(row, `$${Number(product.price).toFixed(2)}`);
        addCell(row, product.stock);
        addCell(row, product.isApproved ? "Approved" : "Pending");
    });
}

//  orders
function renderOrders(orders) {
    document.getElementById("order-count").textContent = orders.length;
    ordersTable.innerHTML = "";

    orders.forEach(order => {
        const row = ordersTable.insertRow();

        addCell(row, `#${order.id}`);
        addCell(row, order.quantity);
        addCell(row, `$${Number(order.totalAmount).toFixed(2)}`);
      
    });
}

// switching
function showSection(section) {
    document.getElementById("overview-section").classList.add("d-none");
    document.getElementById("products-section").classList.add("d-none");
    document.getElementById("orders-section").classList.add("d-none");
    document.getElementById(section + "-section").classList.remove("d-none");
}

// dashboard
async function loadDashboard() {
    if (!currentUser || currentUser.role !== "user") {
        window.location.href = "login.html";
        return;
    }
    const productsResponse = await fetch(`${API_URL}/products?sellerId=${userId}`);
    const ordersResponse = await fetch(`${API_URL}/orders`);
    const allProducts = await productsResponse.json();
    const allOrders = await ordersResponse.json();

    const userOrders = allOrders.filter(order => order.userId == userId);

    renderProducts(allProducts);
    renderOrders(userOrders);
    dashboardContent.classList.remove("d-none");
    showSection("overview");
}

loadDashboard();
