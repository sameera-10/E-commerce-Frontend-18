// YOUR ORIGINAL PRODUCT LINKS USED

const products = [

    { id:1,name:"Leather Jacket",price:120,category:"fashion",
      image:"https://images.unsplash.com/photo-1727515546577-f7d82a47b51d?w=600" },

    { id:2,name:"Sneakers",price:90,category:"fashion",
      image:"https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600" },

    { id:3,name:"Casual Hoodie",price:70,category:"fashion",
      image:"https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=600" },

    { id:4,name:"Smart Watch",price:180,category:"electronics",
      image:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600" },

    { id:5,name:"Headphones",price:150,category:"electronics",
      image:"https://images.unsplash.com/photo-1545127398-14699f92334b?w=600" },

    { id:6,name:"Bluetooth Speaker",price:130,category:"electronics",
      image:"https://plus.unsplash.com/premium_photo-1677093905921-617951e10e90?w=600" },

    { id:7,name:"Lipstick Kit",price:45,category:"beauty",
      image:"https://media.istockphoto.com/id/1266200821/photo/various-shades-of-red-lipstick.webp?a=1&b=1&s=612x612&w=0&k=20&c=amkAibvAilINafGhe9uBSo1R_O1HGrBv6HUAHszEmWs=" },

    { id:8,name:"Luxury Perfume",price:70,category:"beauty",
      image:"https://media.istockphoto.com/id/1326570912/photo/glass-bottle-of-perfume-on-golden-silk-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=WFKlF-alEtjsJkkMlgQ5HhlsO1deSBQYgUvyZ0Y4FTc=" },

    { id:9,name:"Face Serum",price:55,category:"beauty",
      image:"https://media.istockphoto.com/id/1466731511/photo/dropper-glass-bottle-mock-up-osmetic-serum-pipette-with-gold-balls-3d-illustration-render.webp?a=1&b=1&s=612x612&w=0&k=20&c=CcFPaLxK_HReC6gUhxBE4BwnJvlS1B4qlMJEuODAt0E=" }

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

function renderProducts(items){
    productList.innerHTML="";
    if(items.length===0){
        productList.innerHTML="<h2>No products found</h2>";
        return;
    }
    items.forEach(p=>{
        productList.innerHTML+=`
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <p class="price">$${p.price}</p>
                <div class="product-actions">
                    <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
                    <button class="wish-btn" onclick="addToWishlist(${p.id})">Wishlist</button>
                </div>
            </div>
        </div>`;
    });
}

function filterProducts(){
    let filtered=[...products];
    const searchValue=searchInput.value.toLowerCase();
    const categoryValue=categoryFilter.value;
    const sortValue=sortFilter.value;

    if(searchValue){
        filtered=filtered.filter(p=>p.name.toLowerCase().includes(searchValue));
    }
    if(categoryValue!=="all"){
        filtered=filtered.filter(p=>p.category===categoryValue);
    }
    if(sortValue==="low"){
        filtered.sort((a,b)=>a.price-b.price);
    }
    if(sortValue==="high"){
        filtered.sort((a,b)=>b.price-a.price);
    }

    renderProducts(filtered);
}

searchInput.addEventListener("keyup",(e)=>{
    if(e.key==="Enter") filterProducts();
});
searchInput.addEventListener("input",filterProducts);
categoryFilter.addEventListener("change",filterProducts);
sortFilter.addEventListener("change",filterProducts);

function addToCart(id){
    const existing=cart.find(i=>i.id===id);
    if(existing){ existing.qty++; }
    else{
        const item=products.find(p=>p.id===id);
        cart.push({...item,qty:1});
    }
    localStorage.setItem("cart",JSON.stringify(cart));
    updateCart();
}

function updateCart(){
    document.getElementById("cartCount").innerText=
        cart.reduce((a,b)=>a+b.qty,0);

    const container=document.getElementById("cartItems");
    container.innerHTML="";
    let total=0;

    cart.forEach(item=>{
        total+=item.price*item.qty;
        container.innerHTML+=`
        <div class="cart-item">
            <div>
                ${item.name}<br>
                <button class="qty-btn" onclick="changeQty(${item.id},-1)">-</button>
                ${item.qty}
                <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
            </div>
            <div>$${item.price*item.qty}</div>
        </div>`;
    });

    document.getElementById("totalPrice").innerText=total;
}

function changeQty(id,change){
    const item=cart.find(p=>p.id===id);
    item.qty+=change;
    if(item.qty<=0){
        cart=cart.filter(p=>p.id!==id);
    }
    localStorage.setItem("cart",JSON.stringify(cart));
    updateCart();
}

function addToWishlist(id){
    if(!wishlist.find(p=>p.id===id)){
        wishlist.push(products.find(p=>p.id===id));
        localStorage.setItem("wishlist",JSON.stringify(wishlist));
        updateWishlist();
    }
}

function updateWishlist(){
    document.getElementById("wishCount").innerText=wishlist.length;
    const container=document.getElementById("wishlistItems");
    container.innerHTML="";
    wishlist.forEach(item=>{
        container.innerHTML+=`
        <div class="cart-item">
            <div>${item.name}</div>
            <button onclick="removeWishlist(${item.id})">Remove</button>
        </div>`;
    });
}

function removeWishlist(id){
    wishlist=wishlist.filter(p=>p.id!==id);
    localStorage.setItem("wishlist",JSON.stringify(wishlist));
    updateWishlist();
}

function toggleCart(){
    document.getElementById("cartDrawer").classList.toggle("active");
}

function toggleWishlist(){
    document.getElementById("wishlistDrawer").classList.toggle("active");
}

function scrollToProducts(){
    productList.scrollIntoView({behavior:"smooth"});
}

updateCart();
updateWishlist();
renderProducts(products);
