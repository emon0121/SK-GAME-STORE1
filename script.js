let allProducts = [];

// ======================
// LOAD PRODUCTS
// ======================

async function loadProducts() {
  const box = document.getElementById("productList");
  if (!box) return;

  try {
    const response = await fetch("products.json?v=3", {
      cache: "no-store"
    });

    if (!response.ok) throw new Error("Products loading failed");

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid products data");
    }

    allProducts = data;
    showProducts(allProducts);

  } catch (error) {
    console.error(error);
    box.textContent = "Products could not be loaded.";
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

    const soldCount = Number(p.sold) || 0;

    const hasOffer = Boolean(p.offerEnd);
    const offerEnd = hasOffer
      ? new Date(p.offerEnd).getTime()
      : 0;

    const isExpired = hasOffer &&
      (!Number.isFinite(offerEnd) || Date.now() >= offerEnd);

    const offerHTML = hasOffer
      ? isExpired
        ? `<div class="offer-expired">⏰ Offer Expired</div>`
        : `
          <div class="offer-timer" data-end="${offerEnd}">
            ⏳ OFFER ENDS IN
            <div class="countdown">Loading...</div>
          </div>
        `
      : "";

    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h4></h4>
      <p class="current-price"></p>
      ${
        p.originalPrice
          ? `<del>${p.originalPrice}</del>`
          : ""
      }
      ${
        p.discount
          ? `<span class="discount">${p.discount}</span>`
          : ""
      }
      ${offerHTML}
      <div class="sold">🔥 ${soldCount} sold</div>
    `;

    card.querySelector("h4").textContent = p.name;
    card.querySelector(".current-price").textContent = p.price;

    card.addEventListener("click", () => {
      localStorage.setItem("product", JSON.stringify(p));
      window.location.href = "product.html";
    });

    box.appendChild(card);
  });

  updateCountdowns();
}

// ======================
// COUNTDOWN TIMER
// ======================

function updateCountdowns() {
  document.querySelectorAll(".offer-timer").forEach(timer => {
    const end = Number(timer.dataset.end);
    const remaining = end - Date.now();

    if (remaining <= 0 || !Number.isFinite(end)) {
      timer.className = "offer-expired";
      timer.textContent = "⏰ Offer Expired";
      return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    const output = timer.querySelector(".countdown");

    if (output) {
      output.textContent =
        `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }
  });
}

setInterval(updateCountdowns, 1000);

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

    setTimeout(() => balloon.remove(), 7000);
  }
});

// ======================
// START
// ======================

loadProducts();
