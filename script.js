const products = [
 {id:1,name:"The Sunday Shirt",category:"Clothing",price:1299,tag:"BESTSELLER",rating:"4.9",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"},
 {id:2,name:"Everyday Tote",category:"Accessories",price:899,tag:"JUST IN",rating:"4.8",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85"},
 {id:3,name:"Soft Form Jacket",category:"Clothing",price:2499,tag:"LIMITED",rating:"4.9",image:"https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=700&q=85"},
 {id:4,name:"Sculpted Hoops",category:"Accessories",price:649,tag:"",rating:"4.7",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85"},
 {id:5,name:"The Weekend Sneaker",category:"Clothing",price:1899,tag:"POPULAR",rating:"4.8",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"},
 {id:6,name:"Calm Days Candle",category:"Home",price:549,tag:"",rating:"4.9",image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"},
 {id:7,name:"Daily Carry Watch",category:"Accessories",price:2199,tag:"NEW",rating:"4.8",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"},
 {id:8,name:"The Lounge Set",category:"Clothing",price:1699,tag:"COMFY PICK",rating:"4.9",image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85"}
];
let activeFilter="All", cart=[], wishlist=new Set();
const $=s=>document.querySelector(s);
const money=n=>"₹"+n.toLocaleString("en-IN");
const grid=$("#productGrid"),toast=$("#toast");
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2200)}
function renderProducts(){
 let list=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&p.name.toLowerCase().includes($("#searchInput").value.toLowerCase()));
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80'">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="wish-btn ${wishlist.has(p.id)?"active":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.has(p.id)?"♥":"♡"}</button><button class="quick-add" data-add="${p.id}">ADD TO BAG +</button></div><div class="product-info"><div class="product-category">${p.category==="Home"?"Home & living":p.category}</div><h3 class="product-name">${p.name}</h3><div class="product-bottom"><span class="product-price">${money(p.price)}</span><span class="product-rating">★ ${p.rating}</span></div></div></article>`).join(""):'<p class="no-results">No pieces found. Try another search.</p>';
}
function updateCart(){
 $("#cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);$("#drawerCount").textContent=`(${cart.reduce((n,x)=>n+x.qty,0)})`;
 $("#cartSubtotal").textContent=money(cart.reduce((n,x)=>n+x.price*x.qty,0));
 $("#cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><img src="${x.image}" alt="${x.name}"><div><h4>${x.name}</h4><p>${money(x.price)} · Qty ${x.qty}</p><button class="remove-item" data-remove="${x.id}">Remove</button></div><strong>${money(x.price*x.qty)}</strong></div>`).join(""):'<div class="empty-cart">Your bag is taking a little break.<br><a href="#shop" id="continueShopping">Find something lovely ↗</a></div>';
}
function addToCart(id){const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...p,qty:1});updateCart();showToast(`${p.name} added to your bag`)}
function openCart(open){$("#cartDrawer").classList.toggle("open",open);$("#drawerBackdrop").classList.toggle("open",open);document.body.style.overflow=open?"hidden":""}
grid.addEventListener("click",e=>{const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]");if(add)addToCart(Number(add.dataset.add));if(wish){const id=Number(wish.dataset.wish);wishlist.has(id)?wishlist.delete(id):wishlist.add(id);renderProducts();showToast(wishlist.has(id)?"Saved to your wishlist":"Removed from wishlist")}});
$("#filterList").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.category;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));$("#shop").scrollIntoView({behavior:"smooth"});renderProducts()}));
document.querySelectorAll("[data-filter-link]").forEach(a=>a.addEventListener("click",()=>{activeFilter=a.dataset.filterLink;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts()}));
$("#showAll").addEventListener("click",()=>{activeFilter="All";document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));renderProducts()});
$("#sortSelect").addEventListener("change",renderProducts);
$("#searchToggle").addEventListener("click",()=>{$("#searchPanel").classList.toggle("open");$("#searchInput").focus()});
$("#searchClose").addEventListener("click",()=>$("#searchPanel").classList.remove("open"));
$("#searchInput").addEventListener("input",()=>{renderProducts();if($("#searchInput").value)$("#shop").scrollIntoView({behavior:"smooth"})});
$("#cartToggle").addEventListener("click",()=>openCart(true));$("#cartClose").addEventListener("click",()=>openCart(false));$("#drawerBackdrop").addEventListener("click",()=>openCart(false));
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){cart=cart.filter(x=>x.id!==Number(b.dataset.remove));updateCart()}});
$("#continueShopping").addEventListener("click",()=>openCart(false));
$("#checkoutBtn").addEventListener("click",()=>showToast(cart.length?"Demo checkout — connect a payment gateway to accept orders.":"Your bag is empty"));
$("#accountBtn").addEventListener("click",()=>showToast("Account sign-in can be connected in the next phase."));
$("#menuToggle").addEventListener("click",()=>{const nav=$("#desktopNav");const opened=nav.classList.toggle("mobile-open");nav.style.display=opened?"flex":""});
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("#newsletterMessage").textContent="You're on the list — thanks for joining!";e.target.reset()});
renderProducts();updateCart();
