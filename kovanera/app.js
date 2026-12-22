const products = [
  { id: "cicek-bali", name: "Organik Süzme Çiçek Balı · 850 g", category: "bal", categoryLabel: "Bal", tag: "Yumuşak içim", price: 899, description: "Çiçeklerin doğal aromasıyla yumuşak içimli süzme bal.", image: "./assets/cicek-bali.webp" },
  { id: "karakovan-suzme", name: "Karakovan Süzme Bal · 850 g", category: "bal", categoryLabel: "Bal", tag: "Yoğun aroma", price: 1299, description: "Karakovan peteklerinden süzülmüş, koyu renkli ve yoğun aromalı bal.", image: "./assets/karakovan-suzme.webp" },
  { id: "karakovan-petek", name: "Karakovan Petek Bal · 850 g", category: "bal", categoryLabel: "Petek bal", tag: "Petekli", price: 1599, description: "Doğal petek dokusuyla kavanozlanan karakovan balı.", image: "./assets/karakovan-petek.webp" },
  { id: "ogul-bali", name: "Oğul Balı · 850 g", category: "bal", categoryLabel: "Bal", tag: "Özel seri", price: 3490, description: "Oğul arılarının yeni kovandaki üretiminden elde edilen bal.", image: "./assets/ogul-bali.webp" },
  { id: "kekik-bali", name: "Süzme Kekik Balı · 850 g", category: "bal", categoryLabel: "Bal", tag: "Aromatik", price: 949, description: "Belirgin aromalı ve koyu renkli süzme kekik balı.", image: "./assets/kekik-bali.webp" },
  { id: "polen", name: "Kurutulmuş Arı Poleni · 100 g", category: "polen", categoryLabel: "Polen", tag: "100 g", price: 399, description: "Özenle kurutulmuş, doğal renk ve aromasını koruyan arı poleni.", image: "./assets/polen.webp" },
  { id: "ozel-karisim", name: "Organik Bal, Polen ve Arı Ekmeği Karışımı · 350 g", category: "karisim", categoryLabel: "Özel karışım", tag: "Kovanera karışımı", price: 799, description: "Bal, polen ve arı ekmeğinin Kovanera’ya özel kavanoz karışımı.", image: "./assets/ozel-karisim.webp" }
];

const SHOP_WHATSAPP = "905352182715";
const SHIPPING_FEE = 149;
const FREE_SHIPPING_THRESHOLD = 1499;
const money = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 });

let cart = JSON.parse(localStorage.getItem("kovanera-cart") || "{}");
for (const id of Object.keys(cart)) {
  if (!products.some((product) => product.id === id)) delete cart[id];
}
localStorage.setItem("kovanera-cart", JSON.stringify(cart));
let activeFilter = "all";
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("productSearch");
const emptyMessage = document.getElementById("emptyMessage");
const cartDialog = document.getElementById("cartDialog");
const orderDialog = document.getElementById("orderDialog");
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  primaryNav.classList.toggle("is-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

function visibleProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("tr-TR");
  return products.filter((product) => {
    const categoryMatch = activeFilter === "all" || product.category === activeFilter;
    const searchMatch = !query || `${product.name} ${product.categoryLabel} ${product.description}`.toLocaleLowerCase("tr-TR").includes(query);
    return categoryMatch && searchMatch;
  });
}

function renderProducts() {
  const list = visibleProducts();
  productGrid.innerHTML = list.map((product) => `
    <article class="product-card" data-kind="${product.category}">
      <div class="product-visual">
        <img src="${product.image}" alt="${product.name} cam kavanoz" width="900" height="900" loading="lazy">
        <span>${product.categoryLabel}</span>
        <b>${product.tag}</b>
      </div>
      <div class="product-body">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom"><span class="price-status">${money.format(product.price)}</span><button class="add-button" type="button" data-add="${product.id}">Sepete ekle</button></div>
      </div>
    </article>`).join("");
  emptyMessage.hidden = list.length !== 0;
  document.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => addToCart(button.dataset.add)));
}

function saveCart() {
  localStorage.setItem("kovanera-cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  const button = document.querySelector(`[data-add="${id}"]`);
  if (button) {
    const original = button.textContent;
    button.textContent = "Eklendi ✓";
    setTimeout(() => { button.textContent = original; }, 900);
  }
}

function updateCartCount() {
  document.getElementById("cartCount").textContent = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

function renderCart() {
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  const cartItems = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartSummary = document.getElementById("cartSummary");
  if (!entries.length) {
    cartItems.innerHTML = "";
    cartEmpty.hidden = false;
    cartSummary.hidden = true;
    return;
  }
  cartEmpty.hidden = true;
  cartSummary.hidden = false;
  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return `<div class="cart-item"><strong>${product.name}</strong><span>${money.format(product.price * quantity)}</span><div class="quantity-controls"><button type="button" data-qty="${id}" data-change="-1" aria-label="${product.name} azalt">−</button><span>${quantity}</span><button type="button" data-qty="${id}" data-change="1" aria-label="${product.name} artır">+</button></div><button class="remove-item" type="button" data-remove="${id}">Kaldır</button></div>`;
  }).join("");
  const totals = calculateTotals();
  document.getElementById("cartSubtotal").textContent = money.format(totals.subtotal);
  document.getElementById("cartShipping").textContent = totals.shipping === 0 ? "Ücretsiz" : money.format(totals.shipping);
  document.getElementById("cartTotal").textContent = money.format(totals.total);
  const progress = Math.min(totals.subtotal, FREE_SHIPPING_THRESHOLD);
  const progressBar = document.querySelector(".shipping-progress");
  document.getElementById("shippingProgress").style.width = `${(progress / FREE_SHIPPING_THRESHOLD) * 100}%`;
  progressBar.setAttribute("aria-valuenow", String(progress));
  progressBar.setAttribute("aria-valuetext", totals.shipping === 0
    ? "Ücretsiz kargo kazandın."
    : `Ücretsiz kargo için ${money.format(FREE_SHIPPING_THRESHOLD - totals.subtotal)} daha ekle.`);
  document.getElementById("shippingMessage").textContent = totals.shipping === 0
    ? "Ücretsiz kargo kazandın."
    : `${money.format(FREE_SHIPPING_THRESHOLD - totals.subtotal)} daha ekle, kargon ücretsiz olsun.`;
  document.querySelectorAll("[data-qty]").forEach((button) => button.addEventListener("click", () => changeQuantity(button.dataset.qty, Number(button.dataset.change))));
  document.querySelectorAll("[data-remove]").forEach((button) => button.addEventListener("click", () => removeFromCart(button.dataset.remove)));
}

function calculateTotals() {
  const subtotal = Object.entries(cart).reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + (product ? product.price * quantity : 0);
  }, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}

function changeQuantity(id, change) {
  cart[id] = Math.max(0, (cart[id] || 0) + change);
  if (cart[id] === 0) delete cart[id];
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  delete cart[id];
  saveCart();
  renderCart();
}

function makeOrderSummary() {
  const lines = ["Merhaba Kovanera, aşağıdaki ürünler için sipariş vermek istiyorum:", ""];
  Object.entries(cart).forEach(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    lines.push(`• ${product.name} × ${quantity} — ${money.format(product.price * quantity)}`);
  });
  const totals = calculateTotals();
  lines.push("", `Ürünler: ${money.format(totals.subtotal)}`, `Kargo: ${totals.shipping === 0 ? "Ücretsiz" : money.format(totals.shipping)}`, `Toplam: ${money.format(totals.total)}`, "", "Ad Soyad:", "Teslimat şehri:");
  return lines.join("\n");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
  });
});

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.category;
    document.querySelectorAll(".filter").forEach((item) => {
      const selected = item.dataset.filter === activeFilter;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", renderProducts);
document.getElementById("openCart").addEventListener("click", () => { renderCart(); cartDialog.showModal(); });
document.getElementById("closeCart").addEventListener("click", () => cartDialog.close());
cartDialog.addEventListener("click", (event) => { if (event.target === cartDialog) cartDialog.close(); });
document.getElementById("prepareOrder").addEventListener("click", () => {
  const summary = makeOrderSummary();
  document.getElementById("orderSummary").value = summary;
  document.getElementById("whatsappOrder").href = `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(summary)}`;
  cartDialog.close();
  orderDialog.showModal();
});
document.getElementById("closeOrder").addEventListener("click", () => orderDialog.close());
orderDialog.addEventListener("click", (event) => { if (event.target === orderDialog) orderDialog.close(); });
document.getElementById("copyOrder").addEventListener("click", async () => {
  const text = document.getElementById("orderSummary").value;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("copyStatus").textContent = "Sipariş özeti kopyalandı.";
  } catch {
    document.getElementById("orderSummary").select();
    document.getElementById("copyStatus").textContent = "Metin seçildi; kopyalayabilirsin.";
  }
});

renderProducts();
updateCartCount();
