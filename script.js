// ZAFNIRA storefront settings — update these sample prices and email before publishing.
const ORDER_EMAIL = "your-email@example.com"; // Replace with the email address where you want to receive orders.
const WHATSAPP_NUMBER = "919795581169"; // ZAFNIRA order WhatsApp number, country code included.
const FREE_OFFER_GRAMS = 100; // Offer: one additional 100g free with each 1kg pack.

const products = [
  {id:"jeera",name:"Jeera",category:"whole",label:"WHOLE SPICE",desc:"Earthy, warm & wonderfully aromatic.",emoji:"🌾",color:"#f0ead2",gallery:["assets/jeera-01.jpg", "assets/jeera-02.jpg", "assets/jeera-03.jpg", "assets/jeera-04.jpg", "assets/jeera-05.jpg", "assets/jeera-06.jpg", "assets/jeera-07.jpg"],prices:{50:35,100:65,250:150,500:285,1000:550}},
  {id:"jeera-powder",name:"Jeera Powder",category:"powder",label:"GROUND SPICE",desc:"A deep, roasted flavour for every dish.",emoji:"🟤",color:"#eee3d0",gallery:["assets/jeera-powder-01.jpg", "assets/jeera-powder-02.jpg", "assets/jeera-powder-03.jpg", "assets/jeera-powder-04.jpg"],prices:{50:40,100:75,250:175,500:330,1000:640}},
  {id:"garam-masala",name:"Garam Masala",category:"blend",label:"SIGNATURE BLEND",desc:"A fragrant blend for rich Indian cooking.",emoji:"🌶️",color:"#f1e2d6",gallery:["assets/garam-masala-01.jpg", "assets/garam-masala-02.jpg", "assets/garam-masala-03.jpg", "assets/garam-masala-04.jpg", "assets/garam-masala-05.jpg"],prices:{50:45,100:85,250:200,500:385,1000:750}},
  {id:"haldi",name:"Haldi Powder",category:"powder",label:"GROUND SPICE",desc:"Golden colour and a familiar kitchen staple.",emoji:"🟡",color:"#f4edc9",gallery:["assets/haldi-01.jpg", "assets/haldi-02.jpg", "assets/haldi-03.jpg", "assets/haldi-04.jpg", "assets/haldi-05.jpg"],prices:{50:25,100:45,250:105,500:200,1000:390}},
  {id:"mirchi",name:"Red Mirchi Powder",category:"powder",label:"GROUND SPICE",desc:"A bold kick of colour and heat.",emoji:"🌶️",color:"#f1ddd4",gallery:["assets/mirchi-01.jpg", "assets/mirchi-02.jpg", "assets/mirchi-03.jpg", "assets/mirchi-04.jpg"],prices:{50:30,100:55,250:130,500:250,1000:490}},
  {id:"dhaniya",name:"Dhaniya",category:"whole",label:"WHOLE SPICE",desc:"Fresh, citrusy notes for everyday tadka.",emoji:"🌿",color:"#e5ead8",gallery:["assets/dhaniya-01.jpg", "assets/dhaniya-02.jpg", "assets/dhaniya-03.jpg", "assets/dhaniya-04.jpg", "assets/dhaniya-05.jpg"],prices:{50:20,100:38,250:90,500:170,1000:330}},
  {id:"dhaniya-powder",name:"Dhaniya Powder",category:"powder",label:"GROUND SPICE",desc:"A mellow, fragrant base for curries.",emoji:"🍃",color:"#e8ead9",gallery:["assets/dhaniya-powder-01.jpg", "assets/dhaniya-powder-02.jpg", "assets/dhaniya-powder-03.jpg", "assets/dhaniya-powder-04.jpg", "assets/dhaniya-powder-05.jpg"],prices:{50:25,100:45,250:105,500:200,1000:390}},
  {id:"mustard",name:"Rai / Mustard Seeds",category:"whole",label:"WHOLE SPICE",desc:"A punchy essential for tempering.",emoji:"🟡",color:"#eee8cf",gallery:["assets/mustard-01.jpg", "assets/mustard-02.jpg", "assets/mustard-03.jpg", "assets/mustard-04.jpg"],prices:{50:20,100:38,250:90,500:170,1000:330}}
];

// Shared prices are published through prices.json in the GitHub repository.
// The storefront fetches this file, so every visitor receives the same published prices.
let PRICE_NOTE = "Inclusive of listed price";
async function loadPublishedPrices(){
  try {
    const response = await fetch(`prices.json?v=${Date.now()}`, {cache:"no-store"});
    if (!response.ok) throw new Error(`Could not load prices.json (${response.status})`);
    const settings = await response.json();
    if (settings.products && typeof settings.products === "object") {
      products.forEach(p => {
        const saved = settings.products[p.id];
        if (saved && typeof saved === "object") [50,100,250,500,1000].forEach(size => {
          const value = Number(saved[size]);
          if (Number.isFinite(value) && value >= 0) p.prices[size] = value;
        });
      });
    }
    if (typeof settings.priceNote === "string" && settings.priceNote.trim()) PRICE_NOTE = settings.priceNote.trim();
  } catch (error) {
    console.warn("Using built-in ZAFNIRA default prices:", error);
  }
}
const sizes=[50,100,250,500,1000];
const cart=[];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
const grid=document.getElementById("productGrid");
const toastEl=document.getElementById("toast");
let toastTimer;
function toast(msg){toastEl.textContent=msg;toastEl.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove("show"),2200)}
function renderProducts(filter="all"){
  grid.innerHTML="";
  products.filter(p=>filter==="all"||p.category===filter).forEach(p=>{
    const card=document.createElement("article");card.className="product-card";
    card.innerHTML=`<div class="product-visual product-gallery" style="--visual:${p.color}">
      <img class="gallery-main" src="${p.gallery[0]}" alt="${p.name} spice photo 1" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
      <span class="visual-emoji gallery-fallback" style="display:none">${p.emoji}</span>
      <span class="product-tag">${p.label}</span>
      <button class="gallery-arrow gallery-prev" type="button" aria-label="Previous ${p.name} image" data-gallery-prev="${p.id}">‹</button>
      <button class="gallery-arrow gallery-next" type="button" aria-label="Next ${p.name} image" data-gallery-next="${p.id}">›</button>
      <div class="gallery-dots">${p.gallery.map((_,i)=>`<button type="button" class="gallery-dot ${i===0?'active':''}" aria-label="Show image ${i+1}" data-gallery="${p.id}" data-index="${i}"></button>`).join("")}</div>
      </div>
      <div class="product-info"><span class="product-category">${p.category.toUpperCase()}</span><h3>${p.name}</h3><p>${p.desc}</p>
      <div class="product-buy"><select aria-label="Choose ${p.name} pack size" id="size-${p.id}">${sizes.map(s=>`<option value="${s}">${s===1000?"1 kg":s+" g"} — ${money(p.prices[s])}</option>`).join("")}</select><button class="add-btn" data-add="${p.id}">ADD +</button></div>
      <div class="price-line"><strong>${money(p.prices[50])} <small>/ 50g onwards</small></strong><small>${PRICE_NOTE}</small></div></div>`;
    grid.appendChild(card);
  });
}
function addToCart(id){
  const p=products.find(x=>x.id===id),size=Number(document.getElementById("size-"+id).value);
  const found=cart.find(x=>x.id===id&&x.size===size);
  if(found)found.qty++;else cart.push({id,size,qty:1});
  renderCart();toast(p.name+" added to your bag");
}
function itemTotal(item){const p=products.find(x=>x.id===item.id);return p.prices[item.size]*item.qty}
function renderCart(){
  const count=cart.reduce((n,x)=>n+x.qty,0),total=cart.reduce((n,x)=>n+itemTotal(x),0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartSummary").textContent=count+" item"+(count===1?"":"s");
  document.getElementById("cartTotal").textContent=money(total);
  const target=document.getElementById("cartItems");
  if(!cart.length){target.innerHTML='<div class="empty-cart">Your basket is waiting for some flavour.<br><a href="#products">Explore our spices ↗</a></div>'}
  else target.innerHTML=cart.map((x,i)=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><div><strong>${p.name}</strong><small>${x.size===1000?"1 kg":x.size+" g"} pack · ${money(p.prices[x.size])} each ${x.size===1000?"· + 100g FREE":""}</small></div><div class="cart-row-right"><b>${money(itemTotal(x))}</b><div class="cart-controls"><button data-minus="${i}" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-plus="${i}" aria-label="Increase quantity">+</button><button class="remove" data-remove="${i}">Remove</button></div></div></div>`}).join("");
  const eligible=cart.filter(x=>x.size===1000).reduce((n,x)=>n+x.qty,0);
  document.getElementById("offerNote").textContent=eligible?`${eligible*FREE_OFFER_GRAMS}g FREE added with your 1kg pack${eligible>1?"s":""} (same spice).`:"Add a 1kg pack to unlock 100g FREE.";
}
let activeGalleryProduct=null, activeGalleryIndex=0, touchStartX=0;
const lightbox=document.getElementById("imageLightbox");
const lightboxImage=document.getElementById("lightboxImage");
const lightboxProduct=document.getElementById("lightboxProduct");
const lightboxCounter=document.getElementById("lightboxCounter");
const lightboxThumbs=document.getElementById("lightboxThumbs");

function showLightboxImage(){
  if(!activeGalleryProduct)return;
  const p=activeGalleryProduct;
  lightboxImage.src=p.gallery[activeGalleryIndex];
  lightboxImage.alt=`${p.name} product image ${activeGalleryIndex+1}`;
  lightboxProduct.textContent=p.name;
  lightboxCounter.textContent=`${activeGalleryIndex+1} / ${p.gallery.length}`;
  lightboxThumbs.innerHTML=p.gallery.map((url,i)=>`<button type="button" class="lightbox-thumb ${i===activeGalleryIndex?'active':''}" data-lightbox-index="${i}" aria-label="Show image ${i+1}"><img src="${url}" alt=""></button>`).join("");
}
function openLightbox(id,index=0){
  activeGalleryProduct=products.find(p=>p.id===id);
  if(!activeGalleryProduct)return;
  activeGalleryIndex=index;
  showLightboxImage();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeLightbox(){
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
function moveLightbox(step){
  if(!activeGalleryProduct)return;
  activeGalleryIndex=(activeGalleryIndex+step+activeGalleryProduct.gallery.length)%activeGalleryProduct.gallery.length;
  showLightboxImage();
}
grid.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add){addToCart(add.dataset.add);return}
  const dot=e.target.closest("[data-gallery]");
  const next=e.target.closest("[data-gallery-next]");
  const prev=e.target.closest("[data-gallery-prev]");
  const img=e.target.closest(".gallery-main");
  if(img){
    const card=img.closest(".product-card");
    openLightbox(card.querySelector("[data-gallery-next]").dataset.galleryNext,Number(card.dataset.galleryIndex||0));
    return;
  }
  const control=dot||next||prev;if(!control)return;
  const id=control.dataset.gallery||control.dataset.galleryNext||control.dataset.galleryPrev;
  const p=products.find(x=>x.id===id);if(!p)return;
  const card=control.closest(".product-card"),main=card.querySelector(".gallery-main");
  let index=Number(card.dataset.galleryIndex||0);
  if(dot)index=Number(dot.dataset.index);
  else if(next)index=(index+1)%p.gallery.length;
  else index=(index-1+p.gallery.length)%p.gallery.length;
  card.dataset.galleryIndex=index;main.src=p.gallery[index];main.alt=`${p.name} spice photo ${index+1}`;main.style.display="block";
  card.querySelector(".gallery-fallback").style.display="none";
  card.querySelectorAll(".gallery-dot").forEach((d,i)=>d.classList.toggle("active",i===index));
});
lightbox.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>moveLightbox(-1));
lightbox.querySelector(".lightbox-next").addEventListener("click",()=>moveLightbox(1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
lightboxThumbs.addEventListener("click",e=>{
  const b=e.target.closest("[data-lightbox-index]");if(!b)return;
  activeGalleryIndex=Number(b.dataset.lightboxIndex);showLightboxImage();
});
lightbox.addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].screenX},{passive:true});
lightbox.addEventListener("touchend",e=>{
  const delta=e.changedTouches[0].screenX-touchStartX;
  if(Math.abs(delta)>45)moveLightbox(delta<0?1:-1);
},{passive:true});
document.addEventListener("keydown",e=>{
  if(!lightbox.classList.contains("open"))return;
  if(e.key==="Escape")closeLightbox();
  if(e.key==="ArrowRight")moveLightbox(1);
  if(e.key==="ArrowLeft")moveLightbox(-1);
});
document.getElementById("cartItems").addEventListener("click",e=>{
  const el=e.target.closest("button");if(!el)return;
  if(el.dataset.plus!==undefined)cart[el.dataset.plus].qty++;
  if(el.dataset.minus!==undefined){const x=cart[el.dataset.minus];x.qty--;if(x.qty<=0)cart.splice(Number(el.dataset.minus),1)}
  if(el.dataset.remove!==undefined)cart.splice(Number(el.dataset.remove),1);
  renderCart();
});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)});
document.getElementById("cartJump").addEventListener("click",()=>document.getElementById("checkout").scrollIntoView({behavior:"smooth"}));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const error=document.getElementById("formError");error.textContent="";
  if(!cart.length){error.textContent="Please add at least one product to your bag.";document.getElementById("products").scrollIntoView({behavior:"smooth"});return}
  const f=new FormData(e.currentTarget),v=Object.fromEntries(f.entries());
  const method=e.submitter?.value||"email";
  const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `• ${p.name} — ${x.size===1000?"1kg":x.size+"g"} × ${x.qty} = ${money(itemTotal(x))}${x.size===1000?` (+ ${FREE_OFFER_GRAMS}g FREE each)`:""}`});
  const total=cart.reduce((n,x)=>n+itemTotal(x),0);
  const subject=`ZAFNIRA Order - ${v.name}`;
  const body=[
    "NEW ZAFNIRA ORDER","==============================",
    "", "CUSTOMER DETAILS",
    `Name: ${v.name}`,`Contact: ${v.phone}`,`Email: ${v.email||"Not provided"}`,
    `Address: ${v.address}`,`PIN Code: ${v.pincode}`,`State: ${v.state||"Not provided"}`,
    "", "ORDER DETAILS","==============================",...lines,
    "",`Estimated total: ${money(total)}`,"",`Order note: ${v.note||"None"}`,
    "","Please contact the customer to confirm availability, delivery charges and final payment."
  ].join("\n");
  if(method==="whatsapp"){
    const whatsappText=`${subject}\n\n${body}`;
    const whatsappUrl=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappUrl,"_blank","noopener,noreferrer");
  }else{
    const mailto=`mailto:${encodeURIComponent(ORDER_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href=mailto;
    if(ORDER_EMAIL==="your-email@example.com")toast("Add your actual email in script.js to receive email orders.");
  }
});
document.getElementById("year").textContent=new Date().getFullYear();
loadPublishedPrices().finally(()=>{renderProducts();renderCart();});