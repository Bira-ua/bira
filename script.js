const seller = {
  phone: "+38 (000) 000-00-00",
  phoneHref: "+380000000000",
  instagram: "#",
  tiktok: "#",
};

const images = {
  equipment: "https://i.ibb.co/PsX3VKG0/Screenshot-2026-06-10-00-06-39-006-com-camerasideas-instashot-edit.jpg",
  eyeletMatrix: "https://i.ibb.co/jPDPNd4d/Screenshot-2026-06-09-16-12-11-980-com-camerasideas-instashot-edit.jpg",
  block24: "https://i.ibb.co/5hzcRdv4/Screenshot-2026-06-09-16-14-12-686-com-camerasideas-instashot-edit.jpg",
  bigEyelet: "https://i.ibb.co/pj0jk3MT/IMG-20260609-161632.jpg",
  oval: "https://i.ibb.co/Nd5BqQjM/Screenshot-2026-06-09-16-18-06-346-com-camerasideas-instashot-edit.jpg",
  mesh: "https://i.ibb.co/zhy63Th5/Screenshot-2026-06-09-16-20-24-418-com-camerasideas-instashot-edit.jpg",
  stone: "https://i.ibb.co/rRYj8kzh/Screenshot-2026-06-09-16-22-45-840-com-camerasideas-instashot-edit.jpg",
};

const sharedSpecs = [
  ["Країна виробник", "Туреччина"],
  ["Матеріал", "Метал"],
  ["Кількість в упаковці", "1 шт."],
  ["Застосування", "Для взуття"],
  ["Тип", "Блочки/Люверси"],
];

const categories = [
  {
    id: "equipment",
    title: "Обладнання для металевої фурнітури",
    image: images.equipment,
    text: "Матриці, преси та запчастини для роботи з металевою фурнітурою.",
    subcategories: [
      {
        id: "eyelet-matrices",
        title: "Матриці для люверсів",
        image: images.eyeletMatrix,
        text: "Матриці для турецького та китайського преса.",
      },
      {
        id: "press-parts",
        title: "Прес (станок) і запчастини для преса",
        image: images.equipment,
        text: "Товари цієї секції можна буде додати після отримання фото, ціни та характеристик.",
      },
    ],
  },
];

const products = [
  product("m-bliskavka-3", "eyelet-matrices", "Матриця для люверсів Блискавка №3 (5 мм) Туреччина, турецький прес", images.eyeletMatrix, "Матриця для Блискавки Люверсів\n\nДіаметр 5 мм\n\nТурецький прес", sharedSpecs, 276),
  product("m-bliskavka-1", "eyelet-matrices", "Матриця для люверсів Блискавка №1 (3.5 мм) Туреччина, турецький прес", images.eyeletMatrix, "Матриця для Блискавки Люверсів\n\nДіаметр 3.5 мм\n\nТурецький прес", sharedSpecs, 276),
  product("m-bliskavka-2", "eyelet-matrices", "Матриця для люверсів Блискавка №2 (4 мм) Туреччина, турецький прес", images.eyeletMatrix, "Матриця для Блискавки Люверсів\n\nДіаметр 4 мм\n\nТурецький прес", sharedSpecs, 276),
  product("m-bliskavka-4", "eyelet-matrices", "Матриця для люверсів Блискавка №4 (6 мм) Туреччина, турецький прес", images.eyeletMatrix, "Матриця для Блискавки Люверсів\n\nДіаметр 6 мм\n\nТурецький прес", sharedSpecs, 276),
  product("m-bliskavka-5", "eyelet-matrices", "Матриця для люверсів Блискавка №5 (8 мм) Туреччина, турецький прес", images.eyeletMatrix, "Матриця для Блискавки Люверсів\n\nДіаметр 8 мм\n\nТурецький прес", sharedSpecs, 276),
  product("m-block-24", "eyelet-matrices", "Матриця для люверсів Блочка №24 (10 мм) Туреччина, турецький прес", images.block24, "Матриця для Блочки Люверсів\n\nДіаметр 10 мм\n\nТурецький прес", sharedSpecs, 327),
  product("m-bliskavka-28", "eyelet-matrices", "Матриця для люверсів Блискавка №28 (14 мм) Туреччина, турецький прес", images.bigEyelet, "Матриця для Блискавки Люверсів\n\nДіаметр 14 мм\n\nТурецький прес", sharedSpecs, 327),
  product("m-bliskavka-31", "eyelet-matrices", "Матриця для люверсів Блискавка №31 (17 мм) Туреччина, турецький прес", images.bigEyelet, "Матриця для Блискавки Люверсів\n\nДіаметр 17 мм\n\nТурецький прес", sharedSpecs, 327),
  product("m-oval-15", "eyelet-matrices", "Матриця-блочка \"Овал\" 1,5 см для турецького преса", images.oval, "Матриця-блочка \"Овал\"\n\nДіаметр: 1,5 см\n\nМатеріал: Метал\n\nВиробництво: Туреччина", [], 819),
  product("m-oval-20", "eyelet-matrices", "Матриця-блочка \"Овал\" 2 см для турецького преса", images.oval, "Матриця-блочка \"Овал\"\n\nДіаметр: 2 см\n\nМатеріал: Метал\n\nВиробництво: Туреччина", [], 819),
  product("m-oval-25", "eyelet-matrices", "Матриця-блочка \"Овал\" 2,5 см для турецького преса", images.oval, "Матриця-блочка \"Овал\"\n\nДіаметр: 2,5 см\n\nМатеріал: Метал\n\nВиробництво: Туреччина", [], 819),
  product("m-oval-30", "eyelet-matrices", "Матриця-блочка \"Овал\" 3 см для турецького преса", images.oval, "Матриця-блочка \"Овал\"\n\nДіаметр: 3 см\n\nМатеріал: Метал\n\nВиробництво: Туреччина", [], 980),
  product("m-mesh-4", "eyelet-matrices", "Матриця-блочка \"Сітка\" №4 для турецького преса", images.mesh, "Матриця-блочка \"Сітка\"\n\nДіаметр: 6 мм\n\nМатеріал: Метал\n\nВиробництво: Туреччина", [], 437),
  product("m-stone-10", "eyelet-matrices", "Матриця-блочка \"З каменем\" 10 мм для турецького та китайського преса", images.stone, "Матриця-блочка \"З каменем\"\n\nДіаметр: 10 мм\n\nМатеріал: Метал\n\nВиробництво: Китай", [], 327),
  product("m-stone-15", "eyelet-matrices", "Матриця-блочка \"З каменем\" 15 мм для турецького та китайського преса", images.stone, "Матриця-блочка \"З каменем\"\n\nДіаметр: 15 мм\n\nМатеріал: Метал\n\nВиробництво: Китай", [], 437),
];

let cart = JSON.parse(localStorage.getItem("biraCart") || "[]");

function product(id, subcategory, title, image, description, specs, wholesalePrice) {
  return {
    id,
    subcategory,
    title,
    image,
    description,
    specs,
    wholesalePrice,
    retailPrice: null,
  };
}

function money(value) {
  return `${value.toLocaleString("uk-UA")} грн`;
}

function renderCategories() {
  const categoryGrid = document.querySelector("#categoryGrid");
  const catalogList = document.querySelector("#catalogList");
  const productIndex = document.querySelector("#productIndex");

  productIndex.innerHTML = products.map((item) => `<a href="#${item.id}">${item.title}</a>`).join("");
  categoryGrid.innerHTML = categories.map((category) => categoryCard(category, category.id)).join("");

  catalogList.innerHTML = categories
    .map((category) => {
      const subcategoryCards = category.subcategories.map((subcategory) => categoryCard(subcategory, subcategory.id)).join("");
      const productGroups = category.subcategories
        .map((subcategory) => {
          const items = products.filter((item) => item.subcategory === subcategory.id);

          if (!items.length) {
            return `
              <section class="catalog-group" id="${subcategory.id}">
                <h3>${subcategory.title}</h3>
                <p class="wide-text">Секція підготовлена. Товари можна буде додати після отримання фото, ціни та характеристик.</p>
              </section>
            `;
          }

          return `
            <section class="catalog-group" id="${subcategory.id}">
              <h3>${subcategory.title}</h3>
              <div class="product-grid">
                ${items.map(productCard).join("")}
              </div>
            </section>
          `;
        })
        .join("");

      return `
        <section class="catalog-group" id="${category.id}">
          <h3>${category.title}</h3>
          <div class="subcategory-grid">${subcategoryCards}</div>
        </section>
        ${productGroups}
      `;
    })
    .join("");
}

function categoryCard(item, targetId) {
  return `
    <a class="category-card" href="#${targetId}">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="category-card-body">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    </a>
  `;
}

function productCard(item) {
  const specs = item.specs.length
    ? `<dl class="spec-list">${item.specs.map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`).join("")}</dl>`
    : "";

  const retailLine = item.retailPrice
    ? `<span>Роздрібна ціна</span><strong>${money(item.retailPrice)} / комплект</strong>`
    : `<span class="retail-empty">Роздрібна ціна буде додана пізніше</span>`;

  return `
    <article class="product-card" id="${item.id}">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="product-card-body">
        <h4>${item.title}</h4>
        <p class="product-description">${item.description}</p>
        ${specs}
        <div class="price-box">
          <span>Оптова ціна</span>
          <strong>${money(item.wholesalePrice)} / комплект</strong>
          ${retailLine}
        </div>
        <div class="product-actions">
          <button class="secondary-button" type="button" data-add-to-cart="${item.id}">Додати в кошик</button>
          <a class="phone-pill" href="tel:${seller.phoneHref}">${seller.phone}</a>
        </div>
      </div>
    </article>
  `;
}

function updateCart() {
  localStorage.setItem("biraCart", JSON.stringify(cart));

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = count;
  });

  const cartItems = document.querySelector("[data-cart-items]");
  const cartEmpty = document.querySelector("[data-cart-empty]");
  const total = cart.reduce((sum, cartItem) => {
    const item = products.find((productItem) => productItem.id === cartItem.id);
    return sum + (item ? item.wholesalePrice * cartItem.quantity : 0);
  }, 0);

  cartEmpty.hidden = cart.length > 0;
  document.querySelector("[data-cart-total]").textContent = money(total);

  cartItems.innerHTML = cart
    .map((cartItem) => {
      const item = products.find((productItem) => productItem.id === cartItem.id);
      if (!item) return "";

      return `
        <article class="cart-item">
          <img src="${item.image}" alt="${item.title}">
          <div>
            <h4>${item.title}</h4>
            <div class="quantity-row">
              <strong>${money(item.wholesalePrice * cartItem.quantity)}</strong>
              <div class="quantity-controls">
                <button type="button" data-decrease="${item.id}" aria-label="Зменшити кількість">−</button>
                <span>${cartItem.quantity}</span>
                <button type="button" data-increase="${item.id}" aria-label="Збільшити кількість">+</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function addToCart(id) {
  const current = cart.find((item) => item.id === id);

  if (current) {
    current.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }

  updateCart();
  openCart();
}

function changeQuantity(id, delta) {
  const current = cart.find((item) => item.id === id);
  if (!current) return;

  current.quantity += delta;

  if (current.quantity <= 0) {
    cart = cart.filter((item) => item.id !== id);
  }

  updateCart();
}

function openCart() {
  document.querySelector("[data-cart-drawer]").classList.add("open");
  document.querySelector("[data-cart-drawer]").setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.querySelector("[data-cart-drawer]").classList.remove("open");
  document.querySelector("[data-cart-drawer]").setAttribute("aria-hidden", "true");
}

function openSuccess() {
  document.querySelector("[data-success-modal]").classList.add("open");
  document.querySelector("[data-success-modal]").setAttribute("aria-hidden", "false");
}

function closeSuccess() {
  document.querySelector("[data-success-modal]").classList.remove("open");
  document.querySelector("[data-success-modal]").setAttribute("aria-hidden", "true");
}

function orderText() {
  return cart
    .map((cartItem) => {
      const item = products.find((productItem) => productItem.id === cartItem.id);
      if (!item) return "";
      return `${item.title} — ${cartItem.quantity} шт., ${money(item.wholesalePrice * cartItem.quantity)}`;
    })
    .filter(Boolean)
    .join("\n");
}

function setupOrderForm() {
  const form = document.querySelector("#orderForm");
  const branchLabel = document.querySelector("[data-branch-label]");

  form.delivery.forEach((radio) => {
    radio.addEventListener("change", () => {
      branchLabel.textContent = radio.value === "Нова пошта" ? "Номер відділення" : "Поштовий індекс";
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());
    const order = {
      ...data,
      items: orderText(),
      total: document.querySelector("[data-cart-total]").textContent,
      seller_phone: seller.phone,
    };

    try {
      const serviceId = "YOUR_SERVICE_ID";
      const templateId = "YOUR_TEMPLATE_ID";
      const publicKey = "YOUR_PUBLIC_KEY";

      if (window.emailjs && !serviceId.includes("YOUR_")) {
        emailjs.init({ publicKey });
        await emailjs.send(serviceId, templateId, order);
      }
    } catch (error) {
      console.warn("EmailJS не відправив заявку:", error);
    }

    cart = [];
    updateCart();
    closeCart();
    openSuccess();
    form.reset();
    branchLabel.textContent = "Номер відділення";
  });
}

function setupNavigation() {
  const sidebar = document.querySelector(".sidebar");
  const toggle = document.querySelector(".menu-toggle");

  toggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll("[data-nav-link]").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      sidebar.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupSellerLinks() {
  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    link.href = `tel:${seller.phoneHref}`;
    link.textContent = seller.phone;
  });

  document.querySelectorAll("[data-instagram-link]").forEach((link) => {
    link.href = seller.instagram;
  });

  document.querySelectorAll("[data-tiktok-link]").forEach((link) => {
    link.href = seller.tiktok;
  });
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-to-cart]");
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");

  if (addButton) addToCart(addButton.dataset.addToCart);
  if (increaseButton) changeQuantity(increaseButton.dataset.increase, 1);
  if (decreaseButton) changeQuantity(decreaseButton.dataset.decrease, -1);
});

document.querySelector("[data-open-cart]").addEventListener("click", openCart);
document.querySelector("[data-close-cart]").addEventListener("click", closeCart);
document.querySelector("[data-close-success]").addEventListener("click", closeSuccess);

document.querySelector("[data-cart-drawer]").addEventListener("click", (event) => {
  if (event.target.matches("[data-cart-drawer]")) closeCart();
});

document.querySelector("[data-success-modal]").addEventListener("click", (event) => {
  if (event.target.matches("[data-success-modal]")) closeSuccess();
});

renderCategories();
setupSellerLinks();
setupNavigation();
setupOrderForm();
updateCart();