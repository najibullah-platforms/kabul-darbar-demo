const menuItems = [
  {
    id: 1,
    name: "Qabili Pulao",
    category: "Pulaos",
    price: 1100,
    symbol: "✦",
    desc: "A traditional Afghan rice favourite.",
  },
  {
    id: 2,
    name: "Special Malang Pulao",
    category: "Pulaos",
    price: 3000,
    symbol: "❋",
    desc: "Special pulao selection.",
  },
  {
    id: 3,
    name: "Chicken Pulao",
    category: "Pulaos",
    price: 1100,
    symbol: "✦",
    desc: "A comforting chicken and rice dish.",
  },
  {
    id: 4,
    name: "Simple Qabili",
    category: "Pulaos",
    price: 800,
    symbol: "❋",
    desc: "A simple Qabili rice option.",
  },

  {
    id: 5,
    name: "Afghani Tikkah (Beef) – 12*",
    category: "Barbeque",
    price: 1600,
    symbol: "♨",
    desc: "Menu wording and portion mark need owner confirmation.",
  },
  {
    id: 6,
    name: "Afghani Tikkah (Beef) – 8*",
    category: "Barbeque",
    price: 1100,
    symbol: "♨",
    desc: "Menu wording and portion mark need owner confirmation.",
  },
  {
    id: 7,
    name: "Shami Kabab (Beef) – 12*",
    category: "Barbeque",
    price: 1600,
    symbol: "✦",
    desc: "Menu wording and portion mark need owner confirmation.",
  },
  {
    id: 8,
    name: "Shami Kabab (Beef) – 8*",
    category: "Barbeque",
    price: 1100,
    symbol: "✦",
    desc: "Menu wording and portion mark need owner confirmation.",
  },
  {
    id: 9,
    name: "Mattan Tikkah (Lamb)",
    category: "Barbeque",
    price: 1800,
    symbol: "♨",
    desc: "Spelling and serving details to be confirmed.",
  },
  {
    id: 10,
    name: "Kobidah Kabab",
    category: "Barbeque",
    price: 1200,
    symbol: "✦",
    desc: "A barbecue menu favourite.",
  },
  {
    id: 11,
    name: "Liver (Mattan)",
    category: "Barbeque",
    price: 1050,
    symbol: "♨",
    desc: "Menu wording to be confirmed.",
  },
  {
    id: 12,
    name: "Chicken Boti",
    category: "Barbeque",
    price: 1300,
    symbol: "✦",
    desc: "Chicken barbecue selection.",
  },
  {
    id: 13,
    name: "Chicken Malayi",
    category: "Barbeque",
    price: 1300,
    symbol: "❋",
    desc: "Chicken barbecue selection.",
  },
  {
    id: 14,
    name: "Chicken Piece",
    category: "Barbeque",
    price: 500,
    symbol: "✦",
    desc: "Chicken piece.",
  },

  {
    id: 15,
    name: "Do Piazah (Beef)",
    category: "Meat",
    price: 1100,
    symbol: "❋",
    desc: "A hearty meat dish.",
  },
  {
    id: 16,
    name: "Special Mattan Rosh",
    category: "Meat",
    price: 2000,
    symbol: "✦",
    desc: "Special meat selection.",
  },
  {
    id: 17,
    name: "Chicken Yakhni",
    category: "Meat",
    price: 600,
    symbol: "❋",
    desc: "A comforting chicken broth dish.",
  },

  {
    id: 18,
    name: "Lamb Dumplings (Manto)",
    category: "Dumplings",
    price: 1200,
    symbol: "❋",
    desc: "Traditional dumplings; description to be confirmed.",
  },
  {
    id: 19,
    name: "Vegetable Dumplings (Ashak)",
    category: "Dumplings",
    price: 1200,
    symbol: "✦",
    desc: "Vegetable dumplings; description to be confirmed.",
  },

  {
    id: 20,
    name: "Chicken Soup",
    category: "Vegetable",
    price: 300,
    symbol: "♨",
    desc: "Warm soup.",
  },
  {
    id: 21,
    name: "Salad",
    category: "Vegetable",
    price: 250,
    symbol: "❋",
    desc: "Fresh salad.",
  },
  {
    id: 22,
    name: "Chatni / Raita",
    category: "Vegetable",
    price: 100,
    symbol: "✦",
    desc: "A side to accompany your meal.",
  },
  {
    id: 23,
    name: "Achar",
    category: "Vegetable",
    price: 200,
    symbol: "❋",
    desc: "Pickle accompaniment.",
  },
  {
    id: 24,
    name: "Afghani Naan",
    category: "Vegetable",
    price: 50,
    symbol: "✦",
    desc: "Afghani naan.",
  },

  {
    id: 25,
    name: "Cold Drink (Can)",
    category: "Drinks",
    price: 150,
    symbol: "❋",
    desc: "Can size as shown on supplied menu.",
  },
  {
    id: 26,
    name: "Cold Drink (1 Litre)",
    category: "Drinks",
    price: 200,
    symbol: "❋",
    desc: "1 litre.",
  },
  {
    id: 27,
    name: "Cold Drink (1.5 Litre)",
    category: "Drinks",
    price: 250,
    symbol: "❋",
    desc: "1.5 litre.",
  },
  {
    id: 28,
    name: "Green Tea",
    category: "Drinks",
    price: 100,
    symbol: "✦",
    desc: "Green tea.",
  },
  {
    id: 29,
    name: "Mineral Water",
    category: "Drinks",
    price: 150,
    symbol: "❋",
    desc: "Regular size not specified.",
  },
  {
    id: 30,
    name: "Mineral Water (Small)",
    category: "Drinks",
    price: 70,
    symbol: "❋",
    desc: "Small bottle.",
  },
  {
    id: 31,
    name: "Dogh (Lassi)",
    category: "Drinks",
    price: 300,
    symbol: "✦",
    desc: "Menu spelling to be confirmed.",
  },

  {
    id: 32,
    name: "Ferni",
    category: "Sweet",
    price: 300,
    symbol: "❋",
    desc: "Traditional sweet; description to be confirmed.",
  },
  {
    id: 33,
    name: "Kahir",
    category: "Sweet",
    price: 300,
    symbol: "✦",
    desc: "Menu spelling to be confirmed.",
  },
];

const categories = ["All", ...new Set(menuItems.map((item) => item.category))];
const menuGrid = document.getElementById("menuGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("menuSearch");
const cart = new Map();
let activeCategory = "All";

const money = (value) =>
  `${window.RESTAURANT_CONFIG.currency} ${Number(value).toLocaleString("en-PK")}`;

function renderCategories() {
  categoryList.innerHTML = categories
    .map(
      (category) =>
        `<button class="category-chip ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`,
    )
    .join("");
}

const foodImages = {
  1: "images/qabili-pulao.webp",
  3: "images/chicken-pulao.webp",
  5: "images/afghani-tikkah.webp",
  7: "images/shami-kabab.webp",
  18: "images/manto.webp",
  19: "images/ashak.webp",
  24: "images/afghani-naan.webp",
  28: "images/green-tea.webp",
  32: "images/ferni.webp",
};

function renderMenu() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = menuItems.filter(
    (item) =>
      (activeCategory === "All" || item.category === activeCategory) &&
      `${item.name} ${item.category}`.toLowerCase().includes(query),
  );
  document.getElementById("menuStatus").textContent =
    `${filtered.length} menu ${filtered.length === 1 ? "item" : "items"}`;
  menuGrid.innerHTML = filtered.length
    ? filtered
        .map(
          (item, index) => `
    <article class="food-card" style="--card-index:${index % 8}">
      <div class="food-art ${foodImages[item.id] ? "has-photo" : ""}">
  ${
    foodImages[item.id]
      ? `<img
           src="${foodImages[item.id]}"
           alt="${item.name}"
           class="food-photo"
           loading="lazy"
         >`
      : `<span class="food-art-symbol">${item.symbol}</span>`
  }
  <span class="food-art-label">${item.category.toUpperCase()}</span>
  <span class="food-art-monogram">KD</span>
</div>
      <div class="food-info">
        <div class="food-category">${item.category}</div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="food-card-bottom"><strong>${money(item.price)}</strong><button class="add-button" data-add="${item.id}" aria-label="Add ${item.name} to order">+</button></div>
      </div>
    </article>`,
        )
        .join("")
    : `<div class="no-results">No dishes found. Try another search.</div>`;
}

function addToCart(id) {
  const item = menuItems.find((entry) => entry.id === id);
  const current = cart.get(id) || 0;
  cart.set(id, current + 1);
  updateCart();
  showToast(`${item.name} added to your order`);
}
function updateCart() {
  const count = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
  const total = [...cart.entries()].reduce(
    (sum, [id, qty]) => sum + menuItems.find((i) => i.id === id).price * qty,
    0,
  );
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  const container = document.getElementById("cartItems");
  if (!count) {
    container.innerHTML = `<div class="empty-cart">Your order list is empty.<br><small>Add a few favourites from the menu.</small></div>`;
  } else {
    container.innerHTML = [...cart.entries()]
      .map(([id, qty]) => {
        const item = menuItems.find((i) => i.id === id);
        return `<div class="cart-row"><div><b>${item.name}</b><small>${money(item.price)} each</small></div><div class="quantity-control"><button data-qty="${id}" data-change="-1" aria-label="Remove one">−</button><span>${qty}</span><button data-qty="${id}" data-change="1" aria-label="Add one">+</button></div><strong>${money(item.price * qty)}</strong></div>`;
      })
      .join("");
  }
}
function openDrawer() {
  document.getElementById("orderDrawer").classList.add("open");
  document.getElementById("drawerBackdrop").classList.add("show");
  document.getElementById("orderDrawer").setAttribute("aria-hidden", "false");
}
function closeDrawer() {
  document.getElementById("orderDrawer").classList.remove("open");
  document.getElementById("drawerBackdrop").classList.remove("show");
  document.getElementById("orderDrawer").setAttribute("aria-hidden", "true");
}
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderMenu();
});
searchInput.addEventListener("input", renderMenu);
menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
document.getElementById("cartItems").addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty]");
  if (!button) return;
  const id = Number(button.dataset.qty);
  const next = (cart.get(id) || 0) + Number(button.dataset.change);
  if (next <= 0) cart.delete(id);
  else cart.set(id, next);
  updateCart();
});
document.getElementById("cartFab").addEventListener("click", openDrawer);
document.getElementById("closeDrawer").addEventListener("click", closeDrawer);
document
  .getElementById("drawerBackdrop")
  .addEventListener("click", closeDrawer);
document.getElementById("sendWhatsApp").addEventListener("click", () => {
  if (!cart.size) {
    showToast("Please add at least one dish first.");
    return;
  }
  const number = window.RESTAURANT_CONFIG.whatsappNumber;
  if (!number || number === "WHATSAPP_NUMBER_HERE") {
    document.getElementById("whatsappHelp").textContent =
      "Demo mode: add the owner's real WhatsApp number in config.js to activate order sending.";
    showToast("Add the owner's WhatsApp number in config.js first.");
    return;
  }
  const lines = [...cart.entries()].map(([id, qty]) => {
    const item = menuItems.find((i) => i.id === id);
    return `• ${item.name} x${qty} — ${money(item.price * qty)}`;
  });
  const total = [...cart.entries()].reduce(
    (sum, [id, qty]) => sum + menuItems.find((i) => i.id === id).price * qty,
    0,
  );
  const message = [
    `Assalamu Alaikum ${window.RESTAURANT_CONFIG.name}!`,
    "I would like to enquire about this order:",
    ...lines,
    "",
    `People: ${document.getElementById("peopleCount").value}`,
    `Name: ${document.getElementById("customerName").value || "Not provided"}`,
    `Menu estimate: ${money(total)}`,
    `Note: ${document.getElementById("orderNotes").value || "None"}`,
    "",
    "Please confirm availability, serving size and final price. Thank you!",
  ].join("\n");
  window.open(
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener",
  );
});

document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  document
    .getElementById("menuToggle")
    .setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".main-nav a").forEach((link) =>
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
    document
      .getElementById("menuToggle")
      .setAttribute("aria-expanded", "false");
  }),
);
document.getElementById("year").textContent = new Date().getFullYear();

renderCategories();
renderMenu();
updateCart();

// Add a QR code to the page from the deployed URL via the browser console if needed:
// new QRCode(element, { text: window.location.href, width: 180, height: 180 });

document.getElementById("generateQr").addEventListener("click", () => {
  const target = document.getElementById("qrCode");
  if (typeof QRCode === "undefined") {
    document.getElementById("qrMessage").textContent =
      "QR library did not load. Check your internet connection.";
    return;
  }
  target.innerHTML = "";
  new QRCode(target, {
    text: window.location.href.split("#")[0],
    width: 180,
    height: 180,
    colorDark: "#321a17",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H,
  });
  document.getElementById("qrMessage").textContent =
    "Scan to open this website. Use the deployed Netlify URL when generating the code.";
});
