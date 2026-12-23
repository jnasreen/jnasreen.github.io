// Replace this with your WhatsApp number in international format, without + or spaces.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const products = [
  {id:1,name:"The Celebration Saree",category:"Sarees",price:2499,tag:"NEW ARRIVAL",description:"A graceful pick for special moments.",image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"The Everyday Kurti",category:"Kurtis",price:899,tag:"EVERYDAY FAVOURITE",description:"Easy comfort with a lovely finish.",image:"https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"The Evening Dress",category:"Dresses",price:1799,tag:"JUST IN",description:"A little statement, a lot of charm.",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"The Classic Drape",category:"Sarees",price:2199,tag:"TIMELESS PICK",description:"Traditional elegance for your wardrobe.",image:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"The Printed Kurti",category:"Kurtis",price:1099,tag:"CUSTOMER LOVE",description:"A fresh look for everyday plans.",image:"https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"The Weekend Dress",category:"Dresses",price:1599,tag:"EASY DOES IT",description:"Made for days that turn into memories.",image:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"The Festive Edit",category:"Sarees",price:2899,tag:"OCCASION WEAR",description:"A beautiful choice for celebrations.",image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"The Soft Cotton Kurti",category:"Kurtis",price:799,tag:"COMFORT FIRST",description:"A breathable favourite for every day.",image:"https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=700&q=85"}
];

let cart = [];
const rupees = value => "₹" + value.toLocaleString("en-IN");

function renderProducts(category="All") {
  const grid = document.getElementById("productGrid");
  const shown = category === "All" ? products : products.filter(p => p.category === category);
  grid.innerHTML = shown.map(p => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.tag}</span>
        <button class="add-button" data-add="${p.id}">ADD TO BAG +</button>
      </div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><span class="product-price">${rupees(p.price)}</span></div>
    </article>`).join("");
  grid.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => addToCart(Number(button.dataset.add))));
}
function addToCart(id) {
  const found = cart.find(item => item.id === id);
  if (found) found.qty += 1; else cart.push({id,qty:1});
  updateCart();
}
function updateCart() {
  const count = cart.reduce((sum,item) => sum + item.qty,0);
  const total = cart.reduce((sum,item) => sum + products.find(p=>p.id===item.id).price*item.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = count;
  document.getElementById("cartTotal").textContent = rupees(total);
  const area = document.getElementById("cartItems");
  area.innerHTML = cart.length ? cart.map(item => {
    const p = products.find(product=>product.id===item.id);
    return `<div class="cart-row"><div><strong>${p.name}</strong><small>${item.qty} × ${rupees(p.price)}</small></div><div><strong>${rupees(p.price*item.qty)}</strong><br><button class="remove-item" data-remove="${p.id}">Remove</button></div></div>`;
  }).join("") : '<p class="empty-cart">Your bag is waiting for something lovely.</p>';
  area.querySelectorAll("[data-remove]").forEach(btn=>btn.addEventListener("click",()=>{cart=cart.filter(item=>item.id!==Number(btn.dataset.remove));updateCart();}));
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");}
function whatsappUrl(message){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;}

document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");renderProducts(btn.dataset.filter);
}));
document.querySelectorAll("[data-category-link]").forEach(link=>link.addEventListener("click",()=>{
  const category=link.dataset.categoryLink;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===category));
  renderProducts(category);
}));
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("cartDrawer").addEventListener("click",e=>{if(e.target.id==="cartDrawer")closeCart();});
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){alert("Your bag is empty. Add a product first.");return;}
  if(WHATSAPP_NUMBER.includes("X")){alert("Please add your WhatsApp number in script.js before taking orders.");return;}
  const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `${p.name} × ${item.qty} — ${rupees(p.price*item.qty)}`;});
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  window.open(whatsappUrl(`Hello Fashion World! I would like to enquire about this order:\n${lines.join("\n")}\nSubtotal: ${rupees(total)}\nPlease confirm availability.`),"_blank");
});
const contactLink=document.getElementById("contactWhatsApp");
if(!WHATSAPP_NUMBER.includes("X")) contactLink.href=whatsappUrl("Hello Fashion World! I would like to know more about your collection.");
else contactLink.addEventListener("click",e=>{e.preventDefault();alert("Please add your WhatsApp number in script.js before publishing.");});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("show"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();
