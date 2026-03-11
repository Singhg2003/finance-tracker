document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menubtn");
  const closeBtn = document.getElementById("close");
  const mainContent = document.querySelector(".main-content");
  const content = document.getElementById("content");
  const pageTitle = document.getElementById("page-title");

  // Sidebar toggle
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    mainContent.classList.toggle("shift");
  });
  closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("open");
    mainContent.classList.remove("shift");
  });

  // Load pages dynamically
  function loadPage(pageName, pageTitleText) {
    fetch(`pages/${pageName}.html`)
      .then(res => res.text())
      .then(data => {
        content.innerHTML = data;
        pageTitle.textContent = pageTitleText;
      })
      .catch(err => {
        content.innerHTML = `<div class="card">⚠️ Failed to load ${pageName}</div>`;
      });
  }

  // Attach listeners to menu links
  document.querySelectorAll(".menu a[data-page]").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const page = link.getAttribute("data-page");
      const title = link.textContent.trim();
      loadPage(page, title);

      // close sidebar after clicking (mobile)
      sidebar.classList.remove("open");
      mainContent.classList.remove("shift");
    });
  });

  // Load dashboard by default
  loadPage("dashboard", "Dashboard");
});