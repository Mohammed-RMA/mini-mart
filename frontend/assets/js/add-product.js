const API_URL = "http://localhost:3000";
const productForm = document.getElementById("product-form");
const formAlert = document.getElementById("form-alert");
const submitButton = document.getElementById("submit-product");
const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
const sellerIdInput = productForm.elements.sellerId;

if (currentUser && currentUser.role === "user" && currentUser.id) {
  sellerIdInput.value = currentUser.id;
} else {
  window.location.replace("login.html");
}

productForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!sellerIdInput.value) return;
  formAlert.className = "alert d-none";
  submitButton.disabled = true;

  const formData = new FormData(productForm);
  const product = {
    id: crypto.randomUUID(),
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    category: formData.get("category"),
    image: formData.get("image").trim(),
    sellerId: Number(formData.get("sellerId")),
    price: Number(formData.get("price")),
    stock: Number(formData.get("stock")),
    isApproved: false
  };

  try {
    const response = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    if (!response.ok) {
      throw new Error("The product could not be saved. Please try again.");
    }

    formAlert.textContent = "Product added and sent for admin approval.";
    formAlert.className = "alert alert-success";
    productForm.reset();
  } catch (error) {
    formAlert.textContent = error.message || "Unable to add product. Make sure the backend is running.";
    formAlert.className = "alert alert-danger";
    console.error(error);
  } finally {
    submitButton.disabled = false;
  }
});
