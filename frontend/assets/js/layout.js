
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

  } catch (error) {
    console.error(error);
  }
}

async function loadLayout() {

  const basePath = document.body.dataset.siteRoot || "./";

  await loadComponent("navbar", basePath + "shared/navbar.html");

  await loadComponent("footer", basePath + "shared/footer.html");

}

loadLayout();
