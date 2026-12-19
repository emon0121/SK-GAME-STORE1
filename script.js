let allProducts = [];

// ======================
// LOAD PRODUCTS
// ======================

async function loadProducts() {
  const box = document.getElementById("productList");

  if (!box) {
    console.error("productList element not found!");
    return;
  }

  try {
    const response = await fetch("products.json?v=2", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Products file could not be loaded");
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid products.json format");
    }

    allProducts = data;

    showProducts(allProducts);

    console.log("Products loaded:", allProducts.length);

  } catch (error) {
    console.error("Product loading error:", error);
    box.textContent = "Products could not be loaded. Please try again.";
  }
}

// ======================
// SHOW PRODUCTS
// ======================

function showProducts(list) {
  const box = document.getElementById("productList");

  if (!box) return;

  box.innerHTML = "";

  list.forEach(p => {

    const card = document.createElement("div");
    card.className = "product";

    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.name;
    img.loading = "lazy";

    const name = document.createElement("h4");
    name.textContent = p.name;

    const price = document.createElement("p");
    price.textContent = p.price;

    const sold = document.createElement("div");
    sold.className = "sold";

    const soldCount = Number(p.sold);

    sold.textContent =
      `🔥 ${Number.isFinite(soldCount) ? soldCount : 0} sold`;

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(sold);

    card.addEventListener("click", () => {
      localStorage.setItem("product", JSON.stringify(p));
      window.location.href = "product.html";
    });

    box.appendChild(card);
  });
}

// ======================
// CATEGORY FILTER
// ======================

function filterCategory(cat) {
  if (cat === "All") {
    showProducts(allProducts);
  } else {
    showProducts(
      allProducts.filter(p => p.category === cat)
    );
  }
}

// ======================
// TELEGRAM USER INFO
// ======================

if (window.Telegram && Telegram.WebApp) {

  Telegram.WebApp.ready();

  const user = Telegram.WebApp.initDataUnsafe?.user;

  if (user) {
    localStorage.setItem("tgUser", JSON.stringify(user));
  }
}

// ======================
// BALLOON ANIMATION
// ======================

document.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("balloon-container");

  if (!container) return;

  const colors = [
    "#ff4d4d",
    "#ffd633",
    "#4dff88",
    "#4da6ff",
    "#d966ff"
  ];

  for (let i = 0; i < 20; i++) {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.style.left = Math.random() * 100 + "vw";

    balloon.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    balloon.style.animationDuration =
      4 + Math.random() * 3 + "s";

    container.appendChild(balloon);

    setTimeout(() => {
      balloon.remove();
    }, 7000);
  }
});

// ======================
// START
// ======================

loadProducts();
