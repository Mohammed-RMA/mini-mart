const productsGrid = document.getElementById("products-grid");
const productSearch = document.getElementById("search-product");
const categoryFilter = document.getElementById("category-filter");
const pagination = document.getElementById("pagination");

let products = [];
let currentPage = 1;
const productsPerPage = 8;

async function getProducts() {
    const response = await fetch("http://localhost:3000/products");
    const data = await response.json();
    products = data.filter(product => product.isApproved);
    displayProducts();
}
1
getProducts();


function displayProducts() {
    const search = productSearch.value.toLowerCase();
    const category = categoryFilter.value;
    const filteredProducts = products.filter(product =>
        (product.title.toLowerCase().includes(search))&&
    ( product.category === category || category === ""));

    const pageCount = Math.ceil(filteredProducts.length / productsPerPage);

    const start = (currentPage - 1) * productsPerPage;

    const pageProducts = filteredProducts.slice(start, start + productsPerPage);
    productsGrid.innerHTML = "";

    pageProducts.forEach(product => {
        productsGrid.innerHTML += `
            <div class="col-3">
                <div class="card h-100 p-2">

                    <img src="${product.image}"  class="card-img-top"  style="height: 200px; object-fit: cover;">

                    <div class="card-body p-2 d-flex flex-column">

                        <span class="badge bg-primary-subtle text-primary align-self-start">
                            ${product.category}
                        </span>

                        <h6 class="mt-2">${product.title}</h6>

                        <small class="text-secondary">
                            ${product.description}
                        </small>

                        <div class="d-flex justify-content-between align-items-center mt-auto pt-3">

                            <strong>$${Number(product.price).toFixed(2)}</strong>

                            <button class="btn btn-sm btn-primary"
                                    onclick="viewProduct('${product.id}')">
                                    View Details
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        `;
    });

    displayPagination(pageCount);
}



function displayPagination(pageCount) {

    pagination.innerHTML = "";

    for (let i = 1; i <= pageCount; i++) {
        pagination.innerHTML += `
            <li class="page-item ${i === currentPage ? "active" : ""}">
                <button class="page-link" onclick="changePage(${i})">
                    ${i}
                </button>
            </li>
        `;
    }
}



function changePage(page) {
    currentPage = page;
    displayProducts();
}



productSearch.addEventListener("input", () => {
    currentPage = 1;
    displayProducts();
});


categoryFilter.addEventListener("change", () => {
    currentPage = 1;
    displayProducts();
});

function viewProduct(id) {
    localStorage.setItem("productId", id);
    window.location.href = "product-details.html";
    console.log("Product ID stored in localStorage:", id);
}