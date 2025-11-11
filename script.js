const products = [
  {
    name: "Sony WH-1000XM4 Headphones",
    price: "₹5,499",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzcDujPahr6CKX16ckpadQFsW668f8N0ll6g&s",
  },
  {
    name: "JBL Flip 5 Speaker",
    price: "₹9,799",
    image:
      "https://www.bigsmall.in/cdn/shop/files/Untitled-22.jpg?v=1738825967&width=2048",
  },
  {
    name: "Epson Printer",
    price: "₹2,599",
    image:
      "https://mobiletrans.wondershare.com/images/images2022/cool-gadgets-for-teens-1.jpg"
  },
  {
    name: "Boat Airdopes Earbuds",
    price: "₹1,799",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2023/8/337686978/TA/CN/WK/14357089/mdr-ex150ap-sony-microphone-earbuds-500x500.jpg"
  },
  {
    name: "iPhone 13 Pro Max",
    price: "₹1,75,899",
    image:
      "https://storage.googleapis.com/impact-news-photo/news-photo/11790-ip.jpg"
  },
  {
    name: "Apple Watch",
    price: "₹4,499",
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=60&w=600",
  },
  {
    name: "Canon Camera",
    price: "₹11,999",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwzrCIREblaLiHPmNGH6ecCvqcBWiwdQXM0Q&s"
  },
  {
    name: "MacBook Pro",
    price: "₹89,999",
    image:
      "https://i.ytimg.com/vi/rHBOG5HDr9I/hqdefault.jpg"
  },
];

let cart = [];
let wishlist = [];
let orders = [];

function showPage(pageId) {
  document
    .querySelectorAll(".page")
    .forEach((page) => page.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  products.forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price}</p>
      <button onclick="addToCart('${p.name}')">Add to Cart</button>
      <button onclick="addToWishlist('${p.name}')">Wishlist</button>
      <button onclick="buyNow('${p.name}')">Buy Now</button>
    `;
    grid.appendChild(div);
  });
}

function addToCart(name) {
  const item = products.find((p) => p.name === name);
  cart.push(item);
  alert(`${name} added to cart!`);
  renderCart();
}

function addToWishlist(name) {
  const item = products.find((p) => p.name === name);
  wishlist.push(item);
  alert(`${name} added to wishlist!`);
  renderWishlist();
}

function buyNow(name) {
  const item = products.find((p) => p.name === name);
  orders.push(item);
  alert(`Order placed for ${name}!`);
  renderOrders();
}

function renderCart() {
  const list = document.getElementById("cartList");
  list.innerHTML = "";
  cart.forEach((p) => {
    const li = document.createElement("li");
    li.innerHTML = `<img src="${p.image}" alt=""> <span>${p.name} - ${p.price}</span>
      <button onclick="buyNow('${p.name}')">Buy Now</button>`;
    list.appendChild(li);
  });
}

function renderWishlist() {
  const list = document.getElementById("wishlistList");
  list.innerHTML = "";
  wishlist.forEach((p) => {
    const li = document.createElement("li");
    li.innerHTML = `<img src="${p.image}" alt=""> <span>${p.name} - ${p.price}</span>`;
    list.appendChild(li);
  });
}

function renderOrders() {
  const list = document.getElementById("ordersList");
  list.innerHTML = "";
  orders.forEach((p) => {
    const li = document.createElement("li");
    li.innerHTML = `<img src="${p.image}" alt=""> <span>${p.name} - ${p.price}</span>`;
    list.appendChild(li);
  });
}

function addReview() {
  const input = document.getElementById("reviewInput");
  const list = document.getElementById("reviewList");
  if (input.value.trim() !== "") {
    const li = document.createElement("li");
    li.innerHTML = `<strong>You:</strong> ${input.value}`;
    list.appendChild(li);
    input.value = "";
  }
}

function toggleAuthForm() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const title = document.getElementById("formTitle");

  if (loginForm.classList.contains("hidden")) {
    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    title.textContent = "Login";
  } else {
    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
    title.textContent = "Sign Up";
  }
}

window.onload = () => {
  renderProducts();
};