const products = [
  {
    id: 1,
    name: "Heineken Long Neck",
    category: "cerveja",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=900&q=80",
    description: "Cerveja premium long neck com perfil refrescante e elegante.",
    badge: "Premium"
  },
  {
    id: 2,
    name: "Budweiser Lata",
    category: "cerveja",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&w=900&q=80",
    description: "Lata gelada ideal para festas, encontros e noites animadas.",
    badge: "Popular"
  },
  {
    id: 3,
    name: "Coca-Cola 2L",
    category: "refrigerante",
    price: 10.50,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=80",
    description: "Refrigerante clássico para acompanhar qualquer ocasião.",
    badge: "Clássico"
  },
  {
    id: 4,
    name: "Guaraná Antarctica 2L",
    category: "refrigerante",
    price: 8.90,
    image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=900&q=80",
    description: "Sabor leve e refrescante, perfeito para compartilhar.",
    badge: "Família"
  },
  {
    id: 5,
    name: "Red Bull 250ml",
    category: "energetico",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&w=900&q=80",
    description: "Energia na medida para noites intensas e cheias de ritmo.",
    badge: "Top"
  },
  {
    id: 6,
    name: "Monster Energy",
    category: "energetico",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1613214043920-8ffc115d757d?auto=format&fit=crop&w=900&q=80",
    description: "Presença forte e visual marcante para clientes exigentes.",
    badge: "Energia"
  },
  {
    id: 7,
    name: "Whisky Black Label",
    category: "destilado",
    price: 149.90,
    image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=900&q=80",
    description: "Whisky sofisticado para um público que valoriza alto padrão.",
    badge: "Luxo"
  },
  {
    id: 8,
    name: "Gin Premium",
    category: "destilado",
    price: 79.90,
    image: "https://images.unsplash.com/photo-1575650772417-e6b418b0d9bf?auto=format&fit=crop&w=900&q=80",
    description: "Gin elegante e aromático para drinks refinados.",
    badge: "Refinado"
  }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const cartSidebar = document.getElementById("cartSidebar");
const overlay = document.getElementById("overlay");
const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const themeToggle = document.getElementById("themeToggle");
const checkoutBtn = document.getElementById("checkoutBtn");
const tabButtons = document.querySelectorAll(".tab-btn");
const revealItems = document.querySelectorAll(".reveal");

let selectedCategory = "all";
let cart = [];

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function categoryLabel(category) {
  const labels = {
    cerveja: "Cerveja",
    refrigerante: "Refrigerante",
    energetico: "Energético",
    destilado: "Destilado"
  };
  return labels[category] || category;
}

function renderProducts() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (!filteredProducts.length) {
    productGrid.innerHTML = `<p>Nenhum produto encontrado.</p>`;
    return;
  }

  productGrid.innerHTML = filteredProducts.map((product, index) => `
    <article class="product-card" style="animation-delay: ${index * 0.06}s">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <span class="product-badge">${product.badge}</span>
      </div>

      <div class="product-content">
        <div class="product-category">${categoryLabel(product.category)}</div>
        <h4>${product.name}</h4>
        <p>${product.description}</p>

        <div class="product-bottom">
          <strong class="product-price">${formatBRL(product.price)}</strong>
          <button class="btn btn-primary" onclick="addToCart(${product.id})">Adicionar</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const product = products.find((item) => item.id === id);
    if (!product) return;

    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
  openCart();
}

function increaseQty(id) {
  const item = cart.find((product) => product.id === id);
  if (!item) return;

  item.quantity += 1;
  updateCart();
}

function decreaseQty(id) {
  const item = cart.find((product) => product.id === id);
  if (!item) return;

  item.quantity -= 1;

  if (item.quantity <= 0) {
    cart = cart.filter((product) => product.id !== id);
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = totalItems;
  cartSubtotal.textContent = formatBRL(totalValue);
  cartTotal.textContent = formatBRL(totalValue);

  if (!cart.length) {
    cartItems.innerHTML = `<p>Seu carrinho está vazio.</p>`;
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <div class="cart-item-price">${formatBRL(item.price)} cada</div>

        <div class="cart-item-controls">
          <button class="qty-btn" onclick="decreaseQty(${item.id})">-</button>
          <span class="qty-number">${item.quantity}</span>
          <button class="qty-btn" onclick="increaseQty(${item.id})">+</button>
        </div>
      </div>

      <button class="remove-btn" onclick="removeFromCart(${item.id})">Remover</button>
    </div>
  `).join("");
}

function openCart() {
  cartSidebar.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartSidebar.classList.remove("open");
  overlay.classList.remove("show");
}

searchInput.addEventListener("input", renderProducts);

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    renderProducts();
  });
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
});

checkoutBtn.addEventListener("click", () => {
  if (!cart.length) {
    alert("Adicione produtos ao carrinho antes de finalizar.");
    return;
  }

  const itemsText = cart
    .map((item) => `- ${item.name} x${item.quantity} (${formatBRL(item.price * item.quantity)})`)
    .join("\n");

  const message = encodeURIComponent(
    `Olá! Quero fazer um pedido na Royal Drinks:\n${itemsText}\nTotal: ${cartTotal.textContent}`
  );

  window.open(`https://wa.me/5585999999999?text=${message}`, "_blank");
});

function revealOnScroll() {
  const trigger = window.innerHeight * 0.88;

  revealItems.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < trigger) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

renderProducts();
updateCart();

window.addToCart = addToCart;
window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.removeFromCart = removeFromCart;