const API_URL = "http://localhost:3000";
const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
const userId = currentUser && currentUser.id;
const productsTable = document.getElementById("products-table");
const ordersTable = document.getElementById("orders-table");
const dashboardAlert = document.getElementById("dashboard-alert");
const loadingState = document.getElementById("loading-state");
const dashboardContent = document.getElementById("dashboard-content");

function addCell(row, value) {
  const cell = row.insertCell();
  cell.textContent = value == null || value === "" ? "—" : String(value);
  return cell;
}

function addEmptyRow(table, columns, message) {
  table.replaceChildren();
  const row = table.insertRow();
  const cell = row.insertCell();
  cell.colSpan = columns;
  cell.className = "text-center text-secondary py-5";
  cell.textContent = message;
}
function renderProducts(products) {
  document.getElementById("product-count").textContent = products.length;
  document.getElementById("pending-count").textContent =
    products.filter(product => !product.isApproved).length;

  if (!products.length) {
    addEmptyRow(productsTable, 5, "You have not added any products yet.");
    return;
  }

  productsTable.replaceChildren();
  products.forEach(product => {
    const row = productsTable.insertRow();
    const title = addCell(row, product.title);
    title.className = "px-3 fw-semibold";
    addCell(row, product.category);
    addCell(row, Number.isFinite(Number(product.price)) ? `$${Number(product.price).toFixed(2)}` : "—");
    addCell(row, product.stock);
    const status = addCell(row, "");
status.innerHTML = product.isApproved
  ? '<span class="badge bg-success">Approved</span>'
  : '<span class="badge bg-warning text-dark">Pending</span>';
  });
}

function getOrderItems(order) {
  const items = Array.isArray(order.items) ? order.items : Array.isArray(order.products) ? order.products : [];
  return items.map(item => {
    if (typeof item === "string" || typeof item === "number") return String(item);
    return item.title || item.name || item.productName || item.productId || "Item";
  }).join(", ") || "—";
}

function renderOrders(orders) {
  document.getElementById("order-count").textContent = orders.length;
  if (!orders.length) {
    addEmptyRow(ordersTable, 5, "You do not have any orders yet.");
    return;
  }

  ordersTable.replaceChildren();
  orders.forEach(order => {
    const row = ordersTable.insertRow();
    const orderId = addCell(row, `#${order.id}`);
    orderId.className = "px-3";
    addCell(row, getOrderItems(order));
    const total = order.total ?? order.totalPrice ?? order.amount;
    addCell(row, Number.isFinite(Number(total)) && total !== "" ? `$${Number(total).toFixed(2)}` : total);
    addCell(row, ""), order.status;
    addCell(row, order.createdAt || order.orderDate || order.date);
  });
}

function showSection(section) {
  document.querySelectorAll(".nav-link[data-section]").forEach(button => {
    const isActive = button.dataset.section === section;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-current", isActive ? "page" : "false");
  });
  document.querySelectorAll(".dashboard-section").forEach(panel => {
    panel.classList.toggle("d-none", panel.id !== `${section}-section`);
  });
}

async function loadDashboard() {
  if (!currentUser || currentUser.role !== "user" || !userId) {
    window.location.replace("login.html");
    return;
  }

  try {
    const [productsResponse, ordersResponse] = await Promise.all([
      fetch(`${API_URL}/products?sellerId=${encodeURIComponent(userId)}`),
      fetch(`${API_URL}/orders`)
    ]);

    if (!productsResponse.ok || !ordersResponse.ok) {
      throw new Error("The server could not load your dashboard data.");
    }

    const [products, allOrders] = await Promise.all([
      productsResponse.json(),
      ordersResponse.json()
    ]);
    const userOrders = allOrders.filter(order =>
      String(order.userId ?? order.customerId ?? order.buyerId) === String(userId)
    );

    renderProducts(products);
    renderOrders(userOrders);
    loadingState.classList.add("d-none");
    dashboardContent.classList.remove("d-none");

    const requestedSection = new URLSearchParams(window.location.search).get("section");
    showSection(["overview", "products", "orders"].includes(requestedSection) ? requestedSection : "overview");
  } catch (error) {
    loadingState.classList.add("d-none");
    dashboardAlert.textContent = "Unable to load your dashboard. Make sure the backend is running on port 3000, then refresh this page.";
    dashboardAlert.className = "alert alert-danger";
    console.error(error);
  }
}

document.querySelectorAll(".nav-link[data-section]").forEach(button => {
  button.addEventListener("click", () => showSection(button.dataset.section));
});

loadDashboard();
