// Cart array
let cart = [];

// Products data with optional discount
const products = [
  { name: "Cheeseburger", price: 80, location: "Guntur", img: "https://png.pngtree.com/png-clipart/20250418/original/pngtree-close-up-of-burger-png-image_20796497.png", discount: "10% OFF" },
  { name: "Veggie Burger", price: 90, location: "Guntur", img: "https://png.pngtree.com/png-vector/20250331/ourmid/pngtree-delicious-burger-image-burgur-fast-food-junk-png-image_15916947.png", discount: "" },
  { name: "KFC", price: 150, location: "Vijayawada", img: "https://i.pinimg.com/736x/84/9a/2d/849a2d6561194b8c9675371cac8bac4e.jpg", discount: "5% OFF" },
  { name: "Pepperoni Pizza", price: 200, location: "Guntur", img: "https://img.freepik.com/free-psd/delicious-pepperoni-pizza-culinary-delight_632498-24206.jpg", discount: "" },
  { name: "Gyoza Dumplings", price: 70, location: "Guntur", img: "https://media.istockphoto.com/id/1133151212/photo/japanese-dumplings-gyoza-with-pork-meat-and-vegetables.jpg", discount: "15% OFF" },
  { name: "Club Sandwich", price: 60, location: "Guntur", img: "https://img.freepik.com/free-photo/side-view-club-sandwich.jpg", discount: "" },
  { name: "Hot Dog", price: 50, location: "Guntur", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtGxJQNLQ_tpfDqgGfFpEARarc7qNGTDVEYg&s", discount: "" }

];
let userLocation = "Guntur";
let maxBudget = 100;


// Modal elements
const modal = document.getElementById("product-modal");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalPrice = document.getElementById("modal-price");
const modalDiscount = document.getElementById("modal-discount");
const modalAddCart = document.getElementById("modal-addcart");
const modalOrder = document.getElementById("modal-order");
const closeBtn = document.querySelector(".close");

// Cart container elements
const cartBtn = document.getElementById("cart-btn");
const cartContainer = document.createElement("div");
cartContainer.id = "cart-container";
cartContainer.style.cssText = "display:none; position:fixed; top:50px; right:20px; background:white; padding:20px; border-radius:15px; box-shadow:0 5px 20px rgba(0,0,0,0.3); z-index:10; max-width:300px;";
cartContainer.innerHTML = `
  <h3>Your Cart 🛒</h3>
  <ul id="cart-items" style="list-style:none; padding:0; margin:10px 0;"></ul>
  <button id="close-cart" style="padding:8px 12px; border:none; border-radius:10px; background:#ff4b5c; color:white; cursor:pointer;">Close</button>
`;
document.body.appendChild(cartContainer);
const cartItemsList = document.getElementById("cart-items");
const closeCartBtn = document.getElementById("close-cart");

let selectedProduct = null;
function openModal(product) {
  if (!product) return;

  selectedProduct = product;

  modalImg.src = product.img;
  modalImg.alt = product.name;

  modalName.textContent = product.name;
  modalPrice.textContent = `₹${product.price}`;

  if (product.discount) {
    modalDiscount.textContent = product.discount;
    modalDiscount.style.display = "block";
  } else {
    modalDiscount.style.display = "none";
  }

  modal.style.display = "block";
}

// Show modal when clicking a product
function renderProducts() {
  const container = document.querySelector(".food-container");
  container.innerHTML = "";

  const filtered = products
    .filter(p => p.location === userLocation)
    .filter(p => p.price <= maxBudget);

  if (filtered.length === 0) {
    container.innerHTML = "<h3>No budget-friendly local food 😢</h3>";
    return;
  }

  filtered.forEach((p, index) => {
    const card = document.createElement("div");
    card.className = "food-card";

    card.innerHTML = `
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
    `;

    card.addEventListener("click", () => openModal(p));

    container.appendChild(card);
  });
}

// Close modal
closeBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => { if (e.target == modal) modal.style.display = "none"; });

// Add to cart inside modal
modalAddCart.addEventListener("click", () => {
  if (selectedProduct) {
    cart.push({ name: selectedProduct.name, price: selectedProduct.price, discount: selectedProduct.discount });
    alert(`${selectedProduct.name} added to cart`);
    modal.style.display = "none";
    updateCartCount();
  }
});

// Order now inside modal
modalOrder.addEventListener("click", () => {
  if (selectedProduct) {
    alert(`Ordering ${selectedProduct.name} for ${selectedProduct.price}`);
    modal.style.display = "none";
  }
});

// Show cart on footer button click
cartBtn.addEventListener("click", () => {
  renderCart();
  cartContainer.style.display = "block";
});

// Close cart
closeCartBtn.addEventListener("click", () => cartContainer.style.display = "none");

// Update cart button count
function updateCartCount() {
  cartBtn.innerText = `🛒 Cart (${cart.length})`;
}

// Render cart items inside cart container
function renderCart() {
  cartItemsList.innerHTML = "";
  if (cart.length === 0) {
    cartItemsList.innerHTML = "<li>Your cart is empty!</li>";
    return;
  }
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.style.marginBottom = "10px";
    li.innerHTML = `<strong>${item.name}</strong> - ${item.price} ${item.discount ? `(${item.discount})` : ""} 
    <button style="margin-left:5px; background:#ff4b5c; color:white; border:none; border-radius:8px; cursor:pointer;" onclick="removeItem(${index})">Remove</button>`;
    cartItemsList.appendChild(li);
  });
}


// Remove item from cart
function removeItem(index) {
  cart.splice(index, 1);
  updateCartCount();
  renderCart();
}
window.onload = () => {
  renderProducts();
  updateCartCount(); // optional but good
};
function setBudget(value) {
  maxBudget = Number(value);
  renderProducts();
}