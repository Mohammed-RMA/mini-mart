
async function loadComponent(elementId, filePath) {

  const element = document.getElementById(elementId);

  try {
    const response = await fetch(filePath);

    if (!response.ok) {
      throw new Error(`Failed to load ${filePath}`);
    }

    element.innerHTML = await response.text();

    const siteRoot = new URL(
      document.body.dataset.siteRoot || "./",
      window.location.href
    );

    element.querySelectorAll("[data-site-link]").forEach(link => {
      link.href = new URL(link.dataset.siteLink, siteRoot).href;
    });

    if (elementId === "navbar") {
      updateAuthNavbar(element, siteRoot);
    }

  } catch (error) {
    console.error(error);
  }
}

function updateAuthNavbar(navbar, siteRoot) {
  let currentUser = null;
  const savedUser = localStorage.getItem("currentUser");

  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
    } catch (error) {
      console.error("Could not read the saved user session.", error);
      localStorage.removeItem("currentUser");
      localStorage.removeItem("accessToken");
    }
  }

  const isLoggedIn = Boolean(currentUser && currentUser.id && currentUser.role);
  navbar.querySelectorAll("[data-auth-link]").forEach(link => {
    link.classList.toggle("d-none", isLoggedIn);
  });

  const dashboardLink = navbar.querySelector("[data-auth-dashboard]");
  const nameLabel = navbar.querySelector("[data-auth-name]");
  const logoutButton = navbar.querySelector("[data-auth-logout]");

  dashboardLink.classList.toggle("d-none", !isLoggedIn);
  nameLabel.classList.toggle("d-none", !isLoggedIn);
  logoutButton.classList.toggle("d-none", !isLoggedIn);

  if (isLoggedIn) {
    const dashboardPath = currentUser.role === "admin"
      ? "pages/admin-dashboard.html"
      : "pages/user-dashboard.html";
    dashboardLink.href = new URL(dashboardPath, siteRoot).href;
    nameLabel.textContent = currentUser.name || currentUser.email;
  }

  logoutButton.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("accessToken");
    window.location.href = new URL("index.html", siteRoot).href;
  });
}

async function loadLayout() {

  const basePath = document.body.dataset.siteRoot || "./";

  await loadComponent("navbar", basePath + "shared/navbar.html?v=3");

  await loadComponent("footer", basePath + "shared/footer.html");

}

loadLayout();
