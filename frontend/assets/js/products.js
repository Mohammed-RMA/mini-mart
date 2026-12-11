const productsGrid = document.getElementById("products-grid");
const productsCount = document.getElementById("products-count");
const productSearch = document.getElementById("product-search");
const categoryFilter = document.getElementById("category-filter");
const productSort = document.getElementById("product-sort");
const productsPagination = document.getElementById("products-pagination");

let products = [];
let currentPage = 1;
const productsPerPage = 8;

async function getProducts() {
  try {
    const response = await fetch("http://localhost:3000/products");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const responseProducts = await response.json();

    products = responseProducts.filter(
      product => product.isApproved
    );

    populateCategories();
    displayProducts();
  } catch (error) {
    productsGrid.innerHTML = `
      <div class="col-12 text-center py-5">
        <p class="text-danger">
          Failed to load products. Please try again.
        </p>
      </div>
    `;
    productsCount.textContent = "Products unavailable";
    productsPagination.innerHTML = "";
    console.error(error);
  }
}

function populateCategories() {
  const categories = [...new Set(products.map(product => product.category))]
    .filter(category => category)
    .sort();

  categoryFilter.innerHTML = '<option value="">All Categories</option>';

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function getFilteredProducts() {
  const searchTerm = productSearch.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredProducts = products.filter(product => {
    const searchableText = `${product.title} ${product.description} ${product.category}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchTerm);
    const matchesCategory = !selectedCategory || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  switch (productSort.value) {
    case "price-low":
      filteredProducts.sort((firstProduct, secondProduct) => Number(firstProduct.price) - Number(secondProduct.price));
      break;
    case "price-high":
      filteredProducts.sort((firstProduct, secondProduct) => Number(secondProduct.price) - Number(firstProduct.price));
      break;
    case "name":
      filteredProducts.sort((firstProduct, secondProduct) => firstProduct.title.localeCompare(secondProduct.title));
      break;
  }

  return filteredProducts;
}

function displayProducts() {
  const filteredProducts = getFilteredProducts();
  const pageCount = Math.ceil(filteredProducts.length / productsPerPage);

  currentPage = Math.min(currentPage, Math.max(pageCount, 1));

  const firstProductIndex = (currentPage - 1) * productsPerPage;
  const pageProducts = filteredProducts.slice(
    firstProductIndex,
    firstProductIndex + productsPerPage
  );

  productsCount.textContent = `Showing ${pageProducts.length} of ${filteredProducts.length} products`;

  if (pageProducts.length === 0) {
    productsGrid.innerHTML = `
      <div class="col-12 text-center py-5">
        <p class="text-secondary">No products found.</p>
      </div>
    `;
    productsPagination.innerHTML = "";
    return;
  }

  productsGrid.innerHTML = pageProducts.map(product => `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100 p-2">
        <img
          src="../assets/images/p1.jpg"
          alt="${product.title}"
          class="card-img-top product-img"
        />
        <div class="card-body p-2 d-flex flex-column">
          <span class="badge bg-primary-subtle text-primary align-self-start">
            ${product.category}
          </span>
          <h6 class="mt-2">${product.title}</h6>
          <small class="text-secondary">${product.description}</small>
          <div class="d-flex justify-content-between align-items-center mt-auto pt-3">
            <strong>$${Number(product.price).toFixed(2)}</strong>
            <button
              class="btn btn-primary btn-sm"
              type="button"
              onclick="viewProduct('${product.id}')"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  displayPagination(pageCount);
}

function displayPagination(pageCount) {
  if (pageCount <= 1) {
    productsPagination.innerHTML = "";
    return;
  }

  const pageButtons = Array.from({ length: pageCount }, (_, index) => {
    const page = index + 1;

    return `
      <li class="page-item ${page === currentPage ? "active" : ""}">
        <button class="page-link" type="button" data-page="${page}">${page}</button>
      </li>
    `;
  }).join("");

  productsPagination.innerHTML = `
    <li class="page-item ${currentPage === 1 ? "disabled" : ""}">
      <button class="page-link" type="button" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>
        Previous
      </button>
    </li>
    ${pageButtons}
    <li class="page-item ${currentPage === pageCount ? "disabled" : ""}">
      <button class="page-link" type="button" data-page="${currentPage + 1}" ${currentPage === pageCount ? "disabled" : ""}>
        Next
      </button>
    </li>
  `;
}

function viewProduct(productId) {
  window.location.href = `product-details.html?id=${encodeURIComponent(productId)}`;
}

productSearch.addEventListener("input", () => {
  currentPage = 1;
  displayProducts();
});

categoryFilter.addEventListener("change", () => {
  currentPage = 1;
  displayProducts();
});

productSort.addEventListener("change", () => {
  currentPage = 1;
  displayProducts();
});

productsPagination.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");

  if (!pageButton || pageButton.disabled) {
    return;
  }

  currentPage = Number(pageButton.dataset.page);
  displayProducts();
});

getProducts();
