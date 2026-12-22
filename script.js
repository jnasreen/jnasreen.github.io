
// =====================================
// MY ONLINE STORE - JAVASCRIPT
// =====================================

// Replace with your WhatsApp number.
// Example: 919876543210 for India.
const WHATSAPP_NUMBER = "919876543210";

// Product catalogue
const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    category: "Fashion",
    price: 499,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: 2,
    name: "Stylish Sneakers",
    category: "Fashion",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Electronics",
    price: 1999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 4,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 5,
    name: "Modern Backpack",
    category: "Fashion",
    price: 899,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 6,
    name: "Home Decoration",
    category: "Home",
    price: 699,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
  },
  {
    id: 7,
    name: "Beauty Skincare",
    category: "Beauty",
    price: 599,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
  },
  {
    id: 8,
    name: "Table Lamp",
    category: "Home",
    price: 799,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
  }
];

// Shopping cart
let cart = JSON.parse(localStorage.getItem("myStoreCart") || "[]");

let currentCategory = "All";

// Currency formatting
function money(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

// Save cart
function saveCart() {
  localStorage.setItem("myStoreCart", JSON.stringify(cart));
}

// Display products
function displayProducts(list = products) {
  const grid = document.getElementById("productGrid");

  document.getElementById("productTotal").textContent =
    list.length + " products";

  if (list.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  grid.innerHTML = list.map(product => `
    <article class="product-card">
      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
        onerror="this.onerror=null;this.src='https://placehold.co/600x400?text=Product'"
      >
      <div class="product-info">
        <span class="product-category">
          ${product.category}
        </span>
        <h3>${product.name}</h3>
        <p class="price">${money(product.price)}</p>
        <button class="add-button"
          onclick="addToCart(${product.id})">
          Add to Cart +
        </button>
      </div>
    </article>
  `).join("");
}

// Search products
function searchProducts() {
  const query = document.getElementById("searchInput")
    .value.toLowerCase().trim();

  const results = products.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );

  displayProducts(results);
}

document.getElementById("searchInput")
  .addEventListener("input", searchProducts);

// Filter category
function filterCategory(category) {
  currentCategory = category;

  const results = category === "All"
    ? products
    : products.filter(product =>
        product.category === category
      );

  document.getElementById("searchInput").value = "";
  displayProducts(results);

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

// Add product to cart
function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  updateCart();

  alert(product.name + " added to cart!");
}

// Change quantity
function changeQuantity(id, change) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  saveCart();
  updateCart();
}

// Remove product
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCart();
}

// Calculate total
function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);

    return total + (product
      ? product.price * item.quantity
      : 0);
  }, 0);
}

// Update cart display
function updateCart() {
  const container = document.getElementById("cartItems");

  // Remove invalid cart entries
  cart = cart.filter(item =>
    products.some(p => p.id === item.id) &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent =
    money(getCartTotal());

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    container.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">
          <div class="cart-item-info">
            <strong>${product.name}</strong>
            <p>${money(product.price)}</p>
            <div class="quantity-controls">
              <button onclick="changeQuantity(${item.id},-1)">−</button>
              <span>${item.quantity}</span>
              <button onclick="changeQuantity(${item.id},1)">+</button>
            </div>
          </div>
          <button class="remove-button"
            onclick="removeItem(${item.id})">
            Remove
          </button>
        </div>
      `;
    }).join("");
  }

  document.getElementById("checkoutTotal").textContent =
    "Total: " + money(getCartTotal());

  saveCart();
}

// Open and close cart
function toggleCart() {
  document.getElementById("cartPanel")
    .classList.toggle("active");

  document.getElementById("cartOverlay").style.display =
    document.getElementById("cartPanel")
      .classList.contains("active") ? "block" : "none";
}

// Checkout
function openCheckout() {
  if (cart.length === 0) {
    alert("Please add products to your cart first.");
    return;
  }

  document.getElementById("cartPanel")
    .classList.remove("active");

  document.getElementById("cartOverlay").style.display = "none";

  document.getElementById("checkout")
    .classList.add("active");
}

function closeCheckout() {
  document.getElementById("checkout")
    .classList.remove("active");
}

// Place order through WhatsApp
document.getElementById("checkoutForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty.");
      closeCheckout();
      return;
    }

    if (!/^[1-9][0-9]{9}$/.test(WHATSAPP_NUMBER)) {
      alert("Please configure your store WhatsApp number in script.js.");
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const notes = document.getElementById("customerNotes").value.trim();

    if (!name || !/^[0-9]{10}$/.test(phone) || !address) {
      alert("Please enter valid customer details.");
      return;
    }

    let message = "🛍️ NEW ORDER - MY ONLINE STORE\n\n";

    message += "Customer: " + name + "\n";
    message += "Phone: " + phone + "\n";
    message += "Address: " + address + "\n\n";

    message += "ORDER DETAILS:\n";

    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);

      message +=
        product.name + " x " + item.quantity +
        " = " + money(product.price * item.quantity) + "\n";
    });

    message += "\nTOTAL: " + money(getCartTotal());

    if (notes) {
      message += "\n\nNotes: " + notes;
    }

    message += "\n\nPlease confirm my order.";

    const whatsappURL =
      "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

    // Cart is retained until the order is confirmed.
    closeCheckout();
  });

// Initialize store
displayProducts();
updateCart();
