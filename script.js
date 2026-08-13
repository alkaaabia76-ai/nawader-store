const products=[
{id:1,name:"سيريزون - جون ويك 3",price:180,icon:"✦",image:"product-1.png",
desc:"منتج رقمي مميز. بعد إتمام الطلب يتم التواصل معك لتسليم المنتج حسب التفاصيل المتفق عليها، مع توضيح كل المعلومات قبل التسليم."},
{id:2,name:"حساب عشوائي كل المنصات",price:45,icon:"◆",image:"",desc:"وصف المنتج الثاني. يمكنك تعديل هذا النص وإضافة كل تفاصيل المنتج."},
{id:3,name:"منتج رقمي 03",price:99,icon:"◈",image:"",desc:"وصف المنتج الثالث. يمكنك تعديل هذا النص وإضافة كل تفاصيل المنتج."}
];
let cart=JSON.parse(localStorage.getItem("nawaderCart")||"[]");

function renderProducts(){
 const q=(document.getElementById("search")?.value||"").toLowerCase();
 const list=products.filter(p=>p.name.toLowerCase().includes(q));
 document.getElementById("productsGrid").innerHTML=list.map(p=>`
 <article class="product" onclick="openProduct(${p.id})">
  <div class="product-art">${p.image?`<img src="${p.image}" alt="${p.name}">`:p.icon}</div>
  <div class="product-body">
   <h3>${p.name}</h3><p>${p.desc}</p>
   <div class="price">${p.price} د.إ</div>
   <button class="primary add" onclick="event.stopPropagation();addToCart(${p.id})">أضف إلى السلة</button>
   <button class="view" onclick="event.stopPropagation();openProduct(${p.id})">عرض المنتج والتفاصيل</button>
  </div>
 </article>`).join("");
}
function openProduct(id){
 const p=products.find(x=>x.id===id);
 document.getElementById("productDetail").innerHTML=`
  <div class="detail-card">
   <button class="close" onclick="closeProduct()">×</button>
   <div class="detail-image">${p.image?`<img src="${p.image}" alt="${p.name}">`:p.icon}</div>
   <div class="detail-info">
    <small>تفاصيل المنتج</small>
    <h2>${p.name}</h2>
    <div class="detail-price">${p.price} د.إ</div>
    <p>${p.desc}</p>
    <h3>الوصف</h3>
    <p>هذا المنتج متاح للطلب. يمكنك تعديل الوصف من ملف <b>script.js</b> وإضافة المعلومات التي تريدها، مثل المحتويات وطريقة التسليم والشروط.</p>
    <button class="primary full" onclick="addToCart(${p.id});closeProduct()">أضف إلى السلة</button>
   </div>
  </div>`;
 document.getElementById("productModal").classList.remove("hidden");
}
function closeProduct(){document.getElementById("productModal").classList.add("hidden")}
function addToCart(id){cart.push(id);save();alert("تمت إضافة المنتج إلى السلة");}
function save(){localStorage.setItem("nawaderCart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.length}
function openCart(){renderCart();document.getElementById("cartModal").style.display="grid"}
function closeCart(){document.getElementById("cartModal").style.display="none"}
function renderCart(){
 const box=document.getElementById("cartItems");
 if(!cart.length){box.innerHTML="<p>السلة فارغة.</p>";document.getElementById("cartTotal").textContent="0 د.إ";return}
 let total=0;
 box.innerHTML=cart.map((id,i)=>{const p=products.find(x=>x.id===id);total+=p.price;return `<div class="cart-row"><span>${p.name}</span><strong>${p.price} د.إ</strong><button onclick="removeItem(${i})">حذف</button></div>`}).join("");
 document.getElementById("cartTotal").textContent=total+" د.إ";
}
function removeItem(i){cart.splice(i,1);save();renderCart()}
function goCheckout(){if(!cart.length){alert("السلة فارغة");return}closeCart();document.getElementById("checkout").classList.remove("hidden")}
function closeCheckout(){document.getElementById("checkout").classList.add("hidden")}
function submitOrder(e){e.preventDefault();document.getElementById("orderMessage").innerHTML="<p class='notice'>تم تسجيل الطلب تجريبيًا. لإتمام الدفع الحقيقي، اربط بوابة دفع مناسبة.</p>";cart=[];save()}
renderProducts();save();
