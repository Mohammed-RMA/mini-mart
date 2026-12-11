const API_URL = "http://localhost:3000";
const usersTable = document.getElementById("users-table");
const productsTable = document.getElementById("products-table");
const ordersTable = document.getElementById("orders-table");
const adminAlert = document.getElementById("admin-alert");
const loadingState = document.getElementById("loading-state");
const dashboardContent = document.getElementById("dashboard-content");

let users = [];
let products = [];
let orders = [];

function setAlert(message, type) {
  adminAlert.textContent = message;
  adminAlert.className = `alert alert-${type}`;
}

function hideAlert() {
  adminAlert.className = "alert d-none";
  adminAlert.textContent = "";
}

function makeCell(text, className) {
  const cell = document.createElement("td");
  cell.textContent = text == null || text === "" ? "—" : String(text);
  if (className) cell.className = className;
  return cell;
}

function makeStatus(value, activeValue, inactiveValue) {
  const badge = document.createElement("span");
  const status = String(value || "unknown");
  badge.className = "status-badge";
  if (status.toLowerCase() === activeValue.toLowerCase()) {
    badge.classList.add(`status-${activeValue.toLowerCase()}`);
  } else if (status.toLowerCase() === inactiveValue.toLowerCase()) {
    badge.classList.add(`status-${inactiveValue.toLowerCase()}`);
  } else {
    badge.classList.add("status-other");
  }
  badge.textContent = status;
  return badge;
}

function makeEmptyRow(table, columnCount, message) {
  table.replaceChildren();
  const row = table.insertRow();
  const cell = row.insertCell();
  cell.colSpan = columnCount;
  cell.className = "empty-row";
  cell.textContent = message;
}

function renderUsers() {
  const query = document.getElementById("user-search").value.trim().toLowerCase();
  const visibleUsers = users.filter(user =>
    `${user.name || ""} ${user.email || ""}`.toLowerCase().includes(query)
  );
  const activeUsers = users.filter(user => user.isActive).length;

  document.getElementById("user-total").textContent = users.length;
  document.getElementById("user-active").textContent = activeUsers;
  document.getElementById("user-inactive").textContent = users.length - activeUsers;
  document.getElementById("overview-users").textContent = users.length;
  document.getElementById("overview-inactive").textContent = users.length - activeUsers;

  if (!visibleUsers.length) {
    makeEmptyRow(usersTable, 5, query ? "No users match your search." : "No users found.");
    return;
  }

  usersTable.replaceChildren();
  visibleUsers.forEach(user => {
    const row = usersTable.insertRow();
    const nameCell = makeCell(user.name || "Unnamed user");
    nameCell.classList.add("fw-semibold");
    row.append(nameCell, makeCell(user.email), makeCell(user.role));

    const statusCell = row.insertCell();
    statusCell.append(makeStatus(user.isActive ? "Active" : "Inactive", "active", "inactive"));
    const actionCell = row.insertCell();
    actionCell.className = "text-end";

    if (user.role === "admin") {
      const protectedLabel = document.createElement("span");
      protectedLabel.className = "small text-secondary";
      protectedLabel.textContent = "Admin account";
      actionCell.append(protectedLabel);
      return;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = `btn btn-sm ${user.isActive ? "btn-outline-danger" : "btn-outline-success"}`;
    button.dataset.action = "toggle-user";
    button.dataset.id = user.id;
    button.textContent = user.isActive ? "Deactivate" : "Activate";
    actionCell.append(button);
  });
}

function renderProducts() {
  const query = document.getElementById("product-search").value.trim().toLowerCase();
  const visibleProducts = products.filter(product =>
    `${product.title || ""} ${product.category || ""}`.toLowerCase().includes(query)
  );
  const approvedProducts = products.filter(product => product.isApproved).length;

  document.getElementById("product-total").textContent = products.length;
  document.getElementById("product-approved").textContent = approvedProducts;
  document.getElementById("product-pending").textContent = products.length - approvedProducts;
  document.getElementById("overview-products").textContent = approvedProducts;

  if (!visibleProducts.length) {
    makeEmptyRow(productsTable, 6, query ? "No products match your search." : "No products found.");
    return;
  }

  productsTable.replaceChildren();
  visibleProducts.forEach(product => {
    const row = productsTable.insertRow();
    const titleCell = makeCell(product.title || "Untitled product");
    titleCell.classList.add("fw-semibold");
    row.append(titleCell, makeCell(product.category));
    row.append(makeCell(Number.isFinite(Number(product.price)) ? `$${Number(product.price).toFixed(2)}` : "—"));
    row.append(makeCell(product.stock));

    const statusCell = row.insertCell();
    statusCell.append(makeStatus(product.isApproved ? "Approved" : "Pending", "approved", "pending"));
    const actionCell = row.insertCell();
    actionCell.className = "text-end";
    const button = document.createElement("button");
    button.type = "button";
    button.className = `btn btn-sm ${product.isApproved ? "btn-outline-danger" : "btn-outline-success"}`;
    button.dataset.action = "toggle-product";
    button.dataset.id = product.id;
    button.textContent = product.isApproved ? "Unapprove" : "Approve";
    actionCell.append(button);
  });
}

function getOrderItems(order) {
  const items = Array.isArray(order.items) ? order.items : Array.isArray(order.products) ? order.products : [];
  return items.map(item => {
    if (typeof item === "string" || typeof item === "number") return String(item);
    return item.title || item.name || item.productName || item.productId || "Item";
  }).join(", ") || "—";
}

function renderOrders() {
  document.getElementById("overview-orders").textContent = orders.length;
  document.getElementById("order-count").textContent = `${orders.length} order${orders.length === 1 ? "" : "s"}`;

  if (!orders.length) {
    makeEmptyRow(ordersTable, 6, "No orders have been placed yet.");
    return;
  }

  ordersTable.replaceChildren();
  orders.forEach(order => {
    const customer = users.find(user => String(user.id) === String(order.userId || order.customerId));
    const row = ordersTable.insertRow();
    row.append(makeCell(`#${order.id}`));
    row.append(makeCell(customer ? customer.name : order.customerName || order.userName || order.userId));
    row.append(makeCell(getOrderItems(order)));

    const total = order.total ?? order.totalPrice ?? order.amount;
    row.append(makeCell(Number.isFinite(Number(total)) && total !== "" ? `$${Number(total).toFixed(2)}` : total));

    const statusCell = row.insertCell();
    statusCell.append(makeStatus(order.status || "Unknown", "completed", "cancelled"));
    row.append(makeCell(order.createdAt || order.orderDate || order.date));
  });
}

function renderAll() {
  renderUsers();
  renderProducts();
  renderOrders();
}

async function loadDashboard() {
  hideAlert();
  try {
    const [usersResponse, productsResponse, ordersResponse] = await Promise.all([
      fetch(`${API_URL}/users`),
      fetch(`${API_URL}/products`),
      fetch(`${API_URL}/orders`)
    ]);

    if (!usersResponse.ok || !productsResponse.ok || !ordersResponse.ok) {
      throw new Error("The server could not load dashboard data.");
    }

    [users, products, orders] = await Promise.all([
      usersResponse.json(),
      productsResponse.json(),
      ordersResponse.json()
    ]);

    renderAll();
    loadingState.classList.add("d-none");
    dashboardContent.classList.remove("d-none");
  } catch (error) {
    loadingState.classList.add("d-none");
    setAlert("Unable to load dashboard data. Make sure the backend is running on port 3000, then refresh this page.", "danger");
    console.error(error);
  }
}

async function updateRecord(resource, id, field, value, button) {
  button.disabled = true;
  hideAlert();
  try {
    const response = await fetch(`${API_URL}/${resource}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value })
    });

    if (!response.ok) {
      throw new Error(`Failed to update ${resource.slice(0, -1)}.`);
    }

    const records = resource === "users" ? users : products;
    const record = records.find(item => String(item.id) === String(id));
    if (!record) throw new Error("The updated record could not be found.");
    record[field] = value;
    renderAll();
    setAlert("Changes saved successfully.", "success");
  } catch (error) {
    button.disabled = false;
    setAlert(error.message || "Unable to save changes. Please try again.", "danger");
    console.error(error);
  }
}

document.querySelectorAll(".nav-link[data-section]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-link[data-section]").forEach(link => link.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".admin-section").forEach(section => section.classList.add("d-none"));
    document.getElementById(`${button.dataset.section}-section`).classList.remove("d-none");
    hideAlert();
  });
});

document.getElementById("user-search").addEventListener("input", renderUsers);
document.getElementById("product-search").addEventListener("input", renderProducts);

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  if (button.dataset.action === "toggle-user") {
    const user = users.find(item => String(item.id) === String(button.dataset.id));
    if (user) updateRecord("users", user.id, "isActive", !user.isActive, button);
  } else if (button.dataset.action === "toggle-product") {
    const product = products.find(item => String(item.id) === String(button.dataset.id));
    if (product) updateRecord("products", product.id, "isApproved", !product.isApproved, button);
  }
});

loadDashboard();
