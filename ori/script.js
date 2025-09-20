// Fake Login
function login(){
  if(document.getElementById("username").value && document.getElementById("password").value){
    document.getElementById("login-page").style.display="none";
    document.getElementById("app").style.display="block";
    renderProducts();
    loadOrders();
  } else {alert("Enter username & password");}
}
function logout(){
  document.getElementById("app").style.display="none";
  document.getElementById("login-page").style.display="flex";
}

// Products (25 items)
const products = [
  {id:1, name:"Men T-Shirt", price:499, category:"clothing", img:"products/t-shirt.jpg"},
  {id:2, name:"Women Dress", price:899, category:"clothing", img:"products/dress.jpg"},
  {id:3, name:"Jeans", price:1199, category:"clothing", img:"products/jeans.jpg"},
  {id:4, name:"Sneakers", price:1499, category:"clothing", img:"products/sneakers.jpg"},
  {id:5, name:"Jacket", price:1999, category:"clothing", img:"products/jacket.jpg"},
  {id:6, name:"Shirt", price:799, category:"clothing", img:"products/shirt.jpg"},
  {id:7, name:"Laptop", price:45999, category:"electronics", img:"products/laptop.jpg"},
  {id:8, name:"Smartphone", price:15999, category:"electronics", img:"products/smartphone.jpg"},
  {id:9, name:"Smartwatch", price:2999, category:"electronics", img:"products/smartwatch.jpg"},
  {id:10, name:"Headphones", price:1999, category:"electronics", img:"products/headphones.jpg"},
  {id:11, name:"Bluetooth Speaker", price:2499, category:"electronics", img:"products/speaker.jpg"},
  {id:12, name:"Tablet", price:22999, category:"electronics", img:"products/tablet.jpg"},
  {id:13, name:"Camera", price:32999, category:"electronics", img:"products/camera.jpg"},
  {id:14, name:"Power Bank", price:1499, category:"electronics", img:"products/powerbank.jpg"},
  {id:15, name:"Sunglasses", price:999, category:"accessories", img:"products/sunglass.jpg"},
  {id:16, name:"Leather Wallet", price:1299, category:"accessories", img:"products/wallet.jpg"},
  {id:17, name:"Wrist Watch", price:2499, category:"accessories", img:"products/watch.jpg"},
  {id:18, name:"Handbag", price:1799, category:"accessories", img:"products/bag.jpg"},
  {id:19, name:"Cap", price:499, category:"accessories", img:"products/cap.jpg"},
  {id:20, name:"Belt", price:699, category:"accessories", img:"products/belt.jpg"},
  {id:21, name:"Hoodie", price:1299, category:"clothing", img:"products/hoodie.jpg"},
  {id:22, name:"Formal Shoes", price:2499, category:"clothing", img:"products/formal.jpg"},
  {id:23, name:"Bluetooth Earbuds", price:3499, category:"electronics", img:"products/earbuds.jpg"},
  {id:24, name:"Travel Bag", price:2299, category:"accessories", img:"products/travel.jpg"},
  {id:25, name:"Kurta", price:1499, category:"clothing", img:"products/kurta.jpg"}
];

let cart = [];
let orders = [];

// Render Products
function renderProducts(category="all"){
  const gallery=document.getElementById("gallery");
  gallery.innerHTML="";
  products.filter(p=>category==="all" || p.category===category).forEach(p=>{
    gallery.innerHTML+=`
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
  });
}
function filterProducts(cat){renderProducts(cat); showSection('gallery');}

// Cart
function addToCart(id){
  let item=cart.find(c=>c.id===id);
  if(item){item.qty++;}
  else{let p=products.find(x=>x.id===id); cart.push({...p, qty:1});}
  updateCart();
}
function updateCart(){
  document.getElementById("cart-count").textContent=cart.reduce((a,b)=>a+b.qty,0);
  let tbody=document.querySelector("#cart-table tbody");
  tbody.innerHTML="";
  let total=0;
  cart.forEach((item,i)=>{
    let t=item.price*item.qty;
    total+=t;
    tbody.innerHTML+=`
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td><input type="number" min="1" value="${item.qty}" onchange="changeQty(${i},this.value)"></td>
        <td>₹${t}</td>
        <td><button onclick="removeItem(${i})">❌</button></td>
      </tr>`;
  });
  document.getElementById("cart-total").textContent="Total: ₹"+total;
}
function changeQty(i,qty){cart[i].qty=parseInt(qty); updateCart();}
function removeItem(i){cart.splice(i,1); updateCart();}

// Checkout
document.getElementById("checkout-form").addEventListener("submit",e=>{
  e.preventDefault();
  if(cart.length===0){alert("Cart is empty!"); return;}
  let order={name:document.getElementById("cust-name").value, address:document.getElementById("cust-address").value, items:[...cart], date:new Date().toLocaleString()};
  orders.push(order);
  localStorage.setItem("orders",JSON.stringify(orders));
  cart=[]; updateCart(); e.target.reset(); showSection("orders");
});

// Orders
function loadOrders(){orders=JSON.parse(localStorage.getItem("orders"))||[]; showOrders();}
function showOrders(){
  let div=document.getElementById("orders-list"); div.innerHTML="";
  if(orders.length===0){div.innerHTML="<p>No orders yet.</p>"; return;}
  orders.forEach(o=>{
    let items=o.items.map(it=>`${it.name} (x${it.qty})`).join(", ");
    div.innerHTML+=`<div class="order-card"><h3>${o.name}</h3><p>${o.address}</p><p><b>Items:</b> ${items}</p><small>${o.date}</small></div>`;
  });
}

// Navigation
function showSection(sec){
  document.getElementById("gallery").style.display="none";
  document.getElementById("cart-page").style.display="none";
  document.getElementById("orders-page").style.display="none";
  if(sec==="gallery") document.getElementById("gallery").style.display="grid";
  if(sec==="cart") document.getElementById("cart-page").style.display="block";
  if(sec==="orders"){document.getElementById("orders-page").style.display="block"; showOrders();}
}
