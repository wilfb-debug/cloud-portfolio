document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const currentPath = window.location.pathname.replace(/\/$/, "") || "/index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    const normalizedHref = href.replace(/^\.\//, "/").replace(/\/$/, "");
    if (
      currentPath.endsWith(normalizedHref) ||
      (currentPath === "" && normalizedHref === "/index.html")
    ) {
      link.setAttribute("aria-current", "page");
    }
  });
});
