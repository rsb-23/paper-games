function loadLayout() {
  const main = document.querySelector("main");
  if (!main) return;

  const headerHTML = `
    <header class="site-header glass">
      <a href="/" class="logo">Paper Games</a>
    </header>
  `;

  const footerHTML = `
    <footer class="site-footer glass">
      <span>© Paper Games by Tchh</span>
    </footer>
  `;

  main.insertAdjacentHTML("beforebegin", headerHTML);
  main.insertAdjacentHTML("afterend", footerHTML);
}

document.addEventListener("DOMContentLoaded", loadLayout);
