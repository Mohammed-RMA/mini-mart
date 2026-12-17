
const productForm = document.getElementById("add-product-form");
const formAlert = document.getElementById("form-alert");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || currentUser.role !== "user") {
    window.location.href = "login.html";
}

productForm.addEventListener("submit", async function (event) {
    event.preventDefault();
     // base64 convert
    const imageFile = document.getElementById("product-image").files[0];
    const reader = new FileReader();
    reader.readAsDataURL(imageFile);

    reader.onload = async function () {
        const response = await fetch("http://localhost:3000/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: crypto.randomUUID(),
                title: document.getElementById("product-title").value.trim(),
                description: document.getElementById("product-description").value.trim(),
                category: document.getElementById("product-category").value,
                image: reader.result,
                sellerId: currentUser.id,
                price: Number(document.getElementById("product-price").value),
                stock: Number(document.getElementById("product-stock").value),
                isApproved: false
            })
        });

        if (response.ok) {
            formAlert.textContent = "Product added and sent for admin approval.";
            formAlert.className = "alert alert-success";
            productForm.reset();
        } else {
            formAlert.textContent = "Failed to add product.";
            formAlert.className = "alert alert-danger";
        }
    };
});
