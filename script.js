const cart = [];
const cartCount = document.querySelector("#cartCount");
const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const searchInput = document.querySelector("#searchInput");
const productCards = [...document.querySelectorAll(".product-card")];
const sectionButtons = [...document.querySelectorAll("[data-section]")];
const miniGroups = [...document.querySelectorAll("[data-mini-group]")];

let activeSection = sectionButtons.find(button => button.classList.contains("active"))?.dataset.section || "all";
let activeMini = "all";

function renderCart() {
  cartCount.textContent = cart.length;

  if (!cart.length) {
    cartItems.innerHTML = "<p>Кошик порожній. Додайте товар і напишіть у Telegram для оформлення.</p>";
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <strong>${item.name}</strong>
      <span>${item.price}</span>
      <button class="remove-cart-item" type="button" data-cart-index="${index}">Видалити</button>
    </div>
  `).join("");
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();

  productCards.forEach(card => {
    const bySection = query || activeSection === "all" || card.dataset.section === activeSection;
    const byMini = query || activeMini === "all" || card.dataset.mini === activeMini;
    const searchableText = [
      card.dataset.name,
      card.dataset.section,
      card.dataset.mini,
      card.textContent
    ].join(" ").toLowerCase();
    const bySearch = !query || searchableText.includes(query);

    card.style.display = bySection && byMini && bySearch ? "" : "none";
  });
}

sectionButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeSection = button.dataset.section;
    activeMini = "all";

    sectionButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    miniGroups.forEach(group => {
      group.classList.toggle("active", group.dataset.miniGroup === activeSection);
      group.querySelectorAll("button").forEach(mini => mini.classList.remove("active"));
    });

    applyFilters();
  });
});

document.querySelectorAll("[data-mini]").forEach(button => {
  button.addEventListener("click", () => {
    activeMini = button.dataset.mini;

    document.querySelectorAll("[data-mini]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    cart.push({
      name: button.dataset.product,
      price: button.dataset.price
    });

    renderCart();
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  });
});

cartItems.addEventListener("click", event => {
  const removeButton = event.target.closest(".remove-cart-item");
  if (!removeButton) return;

  const index = Number(removeButton.dataset.cartIndex);
  cart.splice(index, 1);
  renderCart();
});

document.querySelector(".cart-button").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
});

document.querySelector(".cart-close").addEventListener("click", () => {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
});

cartDrawer.addEventListener("click", event => {
  if (event.target === cartDrawer) {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }
});

document.querySelectorAll("[data-gallery]").forEach(gallery => {
  const images = [...gallery.querySelectorAll("img")];
  if (images.length < 2) return;

  let index = 0;

  const show = nextIndex => {
    images[index].classList.remove("active");
    index = (nextIndex + images.length) % images.length;
    images[index].classList.add("active");
  };

  gallery.querySelector(".prev").addEventListener("click", () => show(index - 1));
  gallery.querySelector(".next").addEventListener("click", () => show(index + 1));
});

miniGroups[0]?.classList.add("active");
renderCart();
applyFilters();
