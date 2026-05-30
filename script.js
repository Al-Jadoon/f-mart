// ============================================
//   F-MART - Complete JavaScript Backend
//   Har button, product, modal, cart ka JS
// ============================================

// -----------------------------------------------
// 1. PRODUCT DATA - Tamam products ki info yahan
// -----------------------------------------------
const products = [
  {
    id: 1,
    name: "Watch",
    desc: "Stylish and reliable watch perfect for everyday wear. A clean design with a modern look.",
    price: 999,
    img: "watch.jpg",
    reviews: 128,
    category: "Electronic"
  },
  {
    id: 2,
    name: "Shirt",
    desc: "Comfortable and soft shirt made for daily style. Great for casual and formal wear.",
    price: 1200,
    img: "tshirt.jpg",
    reviews: 56,
    category: "Clothing"
  },
  {
    id: 3,
    name: "Head Phones",
    desc: "Enjoy clear sound and deep bass with these comfortable headphones. Perfect for music.",
    price: 750,
    img: "headphones.jpg",
    reviews: 203,
    category: "Headphones"
  },
  {
    id: 4,
    name: "Pond's",
    desc: "Gentle skincare product that helps keep your skin fresh, soft, and healthy every day.",
    price: 550,
    img: "ponds.jpg",
    reviews: 44,
    category: "Clothing"
  },
  {
    id: 5,
    name: "Samsung Galaxy A32",
    desc: "A stylish smartphone with a sharp display, smooth performance, and long battery life.",
    price: 52000,
    img: "phone.jpg",
    reviews: 92,
    category: "Phones"
  },
  {
    id: 6,
    name: "Shoes",
    desc: "Lightweight and comfortable shoes designed for daily walking and running style.",
    price: 3500,
    img: "shoes.jpg",
    reviews: 310,
    category: "Sports"
  },
  {
    id: 7,
    name: "Wireless Earbuds",
    desc: "Compact wireless earbuds with great sound quality and easy Bluetooth connection.",
    price: 1500,
    img: "earbuds.jpg",
    reviews: 115,
    category: "Headphones"
  },
  {
    id: 8,
    name: "Face Wash",
    desc: "Refreshing face wash that removes dirt and leaves your skin feeling clean and fresh.",
    price: 800,
    img: "facewash.jpg",
    reviews: 78,
    category: "Clothing"
  }
];

// -----------------------------------------------
// 2. CART - Shopping cart ka data
// -----------------------------------------------
let cart = [];

// -----------------------------------------------
// 3. TOAST NOTIFICATION - Choti pop-up message
// -----------------------------------------------
function showToast(message, color = "#0f172a") {
  const toast = document.getElementById("customToast");
  toast.textContent = message;
  toast.style.backgroundColor = color;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// -----------------------------------------------
// 4. MODAL - Product detail popup kholna/band karna
// -----------------------------------------------
const modal = document.getElementById("productModal");
const closeModalBtn = document.querySelector(".close-modal");

function openModal(product) {
  document.getElementById("modalProductImg").src = product.img;
  document.getElementById("modalProductImg").alt = product.name;
  document.getElementById("modalProductTitle").textContent = product.name;
  document.getElementById("modalProductDesc").textContent = product.desc;
  document.getElementById("modalProductPrice").textContent = "Rs " + product.price.toLocaleString();
  document.getElementById("modalProductReviews").textContent = "(" + product.reviews + ")";

  // Form reset karo pehle
  document.getElementById("orderForm").reset();

  // Current product modal ke sath store karo
  modal.dataset.productId = product.id;

  // Modal dikhao
  modal.style.display = "flex";
  document.body.style.overflow = "hidden"; // scroll rok do
}

function closeModal() {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

// Close button par click
closeModalBtn.addEventListener("click", closeModal);

// Modal ke bahar click karo to band ho
window.addEventListener("click", function (e) {
  if (e.target === modal) closeModal();
});

// -----------------------------------------------
// 5. PRODUCT CARDS - Click karein to modal khule
// -----------------------------------------------
function attachProductCardEvents() {
  const cards = document.querySelectorAll(".product-card");

  cards.forEach((card, index) => {
    const product = products[index];
    if (!product) return;

    // Poori card par click karo
    card.addEventListener("click", function (e) {
      // Agar "Add to Cart" button click hua to modal mat kholo
      if (e.target.classList.contains("add-cart-btn")) return;
      openModal(product);
    });

    // "Add to Cart" button
    const addBtn = card.querySelector(".add-cart-btn");
    if (addBtn) {
      addBtn.addEventListener("click", function (e) {
        e.stopPropagation(); // card click rok do
        addToCart(product);
      });
    }
  });
}

// -----------------------------------------------
// 6. CART FUNCTIONS - Cart mein add karna
// -----------------------------------------------
function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.qty += 1;
    showToast(`✅ ${product.name} - Quantity barh gayi! (${existing.qty})`, "#064e3b");
  } else {
    cart.push({ ...product, qty: 1 });
    showToast(`🛒 ${product.name} cart mein add ho gaya!`, "#064e3b");
  }

  updateCartCount();
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  // Agar cart icon/badge hai to update karo
  let badge = document.getElementById("cartBadge");
  if (!badge) {
    badge = document.createElement("span");
    badge.id = "cartBadge";
    badge.style.cssText = `
      background: #10b981;
      color: white;
      border-radius: 50%;
      padding: 2px 7px;
      font-size: 12px;
      font-weight: 700;
      margin-left: 5px;
    `;
    const nav = document.querySelector(".nav");
    if (nav) nav.appendChild(badge);
  }

  badge.textContent = totalItems > 0 ? `🛒 ${totalItems}` : "";
}

// -----------------------------------------------
// 7. ORDER FORM - Order confirm karna
// -----------------------------------------------
document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;
  const productId = parseInt(modal.dataset.productId);
  const product = products.find((p) => p.id === productId);

  // Basic validation
  if (!name || !phone || !address) {
    showToast("❌ Sab fields bharna zaroori hai!", "#ef4444");
    return;
  }

  if (phone.length < 10) {
    showToast("❌ Sahi phone number daalein!", "#ef4444");
    return;
  }

  // Order successful!
  console.log("=== NEW ORDER ===");
  console.log("Product:", product ? product.name : "Unknown");
  console.log("Customer:", name);
  console.log("Phone:", phone);
  console.log("Address:", address);
  console.log("Payment:", payment);
  console.log("Price:", product ? "Rs " + product.price.toLocaleString() : "N/A");

  // Cart mein bhi add karo
  if (product) addToCart(product);

  closeModal();
  showToast(`🎉 Order confirm! ${name} aapka order aa raha hai.`, "#064e3b");
});

// -----------------------------------------------
// 8. SEARCH - Products dhundhna
// -----------------------------------------------
const searchInput = document.querySelector(".search-content input");
const searchBtn = document.querySelector(".search-content button");

function searchProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const cards = document.querySelectorAll(".product-card");

  let found = 0;
  cards.forEach((card, index) => {
    const product = products[index];
    if (!product) return;

    const match =
      product.name.toLowerCase().includes(query) ||
      product.desc.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    card.style.display = match || query === "" ? "flex" : "none";
    if (match || query === "") found++;
  });

  if (query !== "" && found === 0) {
    showToast("😕 Koi product nahi mila: " + query, "#ef4444");
  } else if (query !== "") {
    showToast(`🔍 ${found} product(s) mile "${query}" ke liye`, "#064e3b");
  }
}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") searchProducts();
});

// Search clear hone par sab wapas dikhao
searchInput.addEventListener("input", function () {
  if (this.value.trim() === "") {
    document.querySelectorAll(".product-card").forEach((c) => (c.style.display = "flex"));
  }
});

// -----------------------------------------------
// 9. CATEGORY FILTER - Category ke hisab se filter
// -----------------------------------------------
const catButtons = document.querySelectorAll(".cat-btn");

catButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // Active class update karo
    catButtons.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");

    const selected = this.textContent.trim();
    const cards = document.querySelectorAll(".product-card");

    cards.forEach((card, index) => {
      const product = products[index];
      if (!product) return;

      if (selected === "All" || product.category === selected) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// -----------------------------------------------
// 10. MORE PRODUCTS BUTTON
// -----------------------------------------------
const moreBtn = document.querySelector(".more-btn");
if (moreBtn) {
  moreBtn.addEventListener("click", function () {
    showToast("🔄 Aur products jald aa rahe hain!", "#064e3b");
  });
}

// -----------------------------------------------
// 11. BANNER BUTTON - Purchase Product
// -----------------------------------------------
const bannerBtn = document.querySelector(".banner-btn");
if (bannerBtn) {
  bannerBtn.addEventListener("click", function () {
    document.querySelector(".carts-section").scrollIntoView({ behavior: "smooth" });
  });
}

// -----------------------------------------------
// 12. NEWSLETTER SUBSCRIBE
// -----------------------------------------------
const subscribeBtn = document.querySelector(".subscribe-form button");
const emailInput = document.querySelector(".subscribe-form input");

if (subscribeBtn) {
  subscribeBtn.addEventListener("click", function () {
    const email = emailInput.value.trim();

    if (!email || !email.includes("@")) {
      showToast("❌ Sahi email address daalein!", "#ef4444");
      return;
    }

    showToast(`✅ Subscribe ho gaye: ${email}`, "#064e3b");
    emailInput.value = "";
  });
}

// -----------------------------------------------
// 13. NAV LINKS - Active link highlight
// -----------------------------------------------
const navLinks = document.querySelectorAll(".nav a");
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
  });
});

// -----------------------------------------------
// 14. APP STORE BUTTONS
// -----------------------------------------------
const appImages = document.querySelectorAll(".launching-app");
appImages.forEach((img) => {
  img.addEventListener("click", function () {
    showToast("📱 App abhi launching phase mein hai. Jald aa raha hai!", "#064e3b");
  });
});

// -----------------------------------------------
// 15. PAGE LOAD - Sab kuch start karo
// -----------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  attachProductCardEvents();
  console.log("✅ F-Mart JavaScript loaded successfully!");
});

// Fallback agar DOMContentLoaded pehle chal gaya
if (document.readyState === "complete" || document.readyState === "interactive") {
  attachProductCardEvents();
}
/* ================================================
   F-MART FEATURES — JavaScript
   Favourites + Order History + Heart Buttons
   ================================================ */

(function () {

    // ── STATE ──
    let fmFavourites = JSON.parse(localStorage.getItem('fm_favourites') || '[]');
    let fmOrders     = JSON.parse(localStorage.getItem('fm_orders')     || '[]');
    let fmOrderProduct = null;
    let fmCurrentTab   = 'favourites';

    // ── SAVE TO LOCALSTORAGE ──
    function fmSave() {
        localStorage.setItem('fm_favourites', JSON.stringify(fmFavourites));
        localStorage.setItem('fm_orders',     JSON.stringify(fmOrders));
    }

    // ── TOAST ──
    window.fmToast = function (msg) {
        const t = document.getElementById('fm-toast');
        t.textContent = msg;
        t.classList.add('fm-show');
        clearTimeout(t._timer);
        t._timer = setTimeout(() => t.classList.remove('fm-show'), 3000);
    };

    // ── BADGE UPDATE ──
    function fmUpdateBadges() {
        const favBadge  = document.getElementById('fm-fav-count');
        const ordBadge  = document.getElementById('fm-orders-count');
        if (favBadge)  favBadge.textContent  = fmFavourites.length;
        if (ordBadge)  ordBadge.textContent  = fmOrders.length;

        // Pop animation
        [favBadge, ordBadge].forEach(b => {
            if (!b) return;
            b.classList.add('fm-pop');
            setTimeout(() => b.classList.remove('fm-pop'), 300);
        });
    }

    // ── OPEN/CLOSE PANEL ──
    window.fmOpenPanel = function (tab) {
        fmCurrentTab = tab || 'favourites';
        document.getElementById('fm-panel').classList.add('fm-open');
        document.getElementById('fm-overlay').classList.add('fm-open');
        document.body.style.overflow = 'hidden';
        fmSwitchTab(fmCurrentTab);
    };

    window.fmClosePanel = function () {
        document.getElementById('fm-panel').classList.remove('fm-open');
        document.getElementById('fm-overlay').classList.remove('fm-open');
        document.body.style.overflow = '';
    };

    // ── SWITCH TABS ──
    window.fmSwitchTab = function (tab) {
        fmCurrentTab = tab;

        const tabFav    = document.getElementById('fm-tab-fav');
        const tabOrders = document.getElementById('fm-tab-orders');
        const bodyFav   = document.getElementById('fm-body-favourites');
        const bodyOrders= document.getElementById('fm-body-orders');

        if (tab === 'favourites') {
            tabFav.classList.add('active');
            tabOrders.classList.remove('active');
            bodyFav.classList.remove('fm-hidden');
            bodyOrders.classList.add('fm-hidden');
            fmRenderFavourites();
        } else {
            tabOrders.classList.add('active');
            tabFav.classList.remove('active');
            bodyOrders.classList.remove('fm-hidden');
            bodyFav.classList.add('fm-hidden');
            fmRenderOrders();
        }
    };

    // ── TOGGLE FAVOURITE ──
    window.fmToggleFav = function (productId) {
        const idx = fmFavourites.findIndex(p => p.id === productId);
        
        if (idx === -1) {
            // Product ka data product cards se uthao
            const card    = document.querySelector(`.product-card[data-fm-id="${productId}"]`);
            const name    = card ? card.querySelector('h2')?.textContent : 'Product';
            const price   = card ? card.querySelector('.price')?.textContent : '';
            const img     = card ? card.querySelector('img')?.src : '';

            fmFavourites.push({ id: productId, name, price, img });
            fmToast('❤️ ' + name + ' favourites mein add ho gaya!');
        } else {
            const name = fmFavourites[idx].name;
            fmFavourites.splice(idx, 1);
            fmToast('🗑 ' + name + ' favourites se hata diya');
        }

        fmSave();
        fmUpdateBadges();
        fmUpdateHeartButtons();

        if (fmCurrentTab === 'favourites') fmRenderFavourites();
    };

    // ── RENDER FAVOURITES ──
    function fmRenderFavourites() {
        const list  = document.getElementById('fm-fav-list');
        const empty = document.getElementById('fm-fav-empty');
        if (!list) return;

        if (!fmFavourites.length) {
            empty.style.display = 'flex';
            list.innerHTML = '';
            return;
        }

        empty.style.display = 'none';
        list.innerHTML = fmFavourites.map(p => `
            <div class="fm-fav-card">
                <img class="fm-fav-card__img" src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/64x64?text=?'">
                <div class="fm-fav-card__info">
                    <div class="fm-fav-card__name">${p.name}</div>
                    <div class="fm-fav-card__price">${p.price}</div>
                    <div class="fm-fav-card__actions">
                        <button class="fm-btn-order" onclick="fmOpenOrderModal('${p.id}')">Order Karein</button>
                        <button class="fm-btn-remove" onclick="fmToggleFav('${p.id}')" title="Remove">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // ── OPEN ORDER MODAL ──
    window.fmOpenOrderModal = function (productId) {
        // Pehle panel band karo
        fmClosePanel();

        // Product card se data uthao
        let name  = '';
        let price = '';
        let img   = '';

        const card = document.querySelector(`.product-card[data-fm-id="${productId}"]`);
        if (card) {
            name  = card.querySelector('h2')?.textContent  || '';
            price = card.querySelector('.price')?.textContent || '';
            img   = card.querySelector('img')?.src || '';
        } else {
            // Favourites se dhoondo
            const fav = fmFavourites.find(p => p.id == productId);
            if (fav) { name = fav.name; price = fav.price; img = fav.img; }
        }

        fmOrderProduct = { id: productId, name, price, img };

        // Modal fill karo
        document.getElementById('fm-modal-product').innerHTML = `
            <img src="${img}" alt="${name}" onerror="this.src='https://via.placeholder.com/70x70?text=?'">
            <div>
                <div class="fm-modal__product-name">${name}</div>
                <div class="fm-modal__product-price">${price}</div>
            </div>
        `;

        document.getElementById('fm-order-form').reset();
        document.getElementById('fm-modal').classList.add('fm-open');
        document.body.style.overflow = 'hidden';
    };

    // ── CLOSE ORDER MODAL ──
    window.fmCloseModal = function () {
        document.getElementById('fm-modal').classList.remove('fm-open');
        document.body.style.overflow = '';
    };

    // ── SUBMIT ORDER ──
    window.fmSubmitOrder = function (e) {
        e.preventDefault();

        const name    = document.getElementById('fm-fname').value.trim();
        const phone   = document.getElementById('fm-fphone').value.trim();
        const address = document.getElementById('fm-faddress').value.trim();
        const payment = document.querySelector('input[name="fm-payment"]:checked')?.value || 'Cash on Delivery';

        if (!name || !phone || !address) {
            fmToast('⚠️ Tamam fields bharna zaroori hai!');
            return;
        }

        if (phone.length < 10) {
            fmToast('⚠️ Sahi phone number daalein (10 digits)');
            return;
        }

        // Order ID generate karo
        const orderId = 'FM-' + Date.now().toString().slice(-6);
        const now = new Date();
        const dateStr = now.toLocaleDateString('en-PK', { day:'2-digit', month:'short', year:'numeric' });
        const timeStr = now.toLocaleTimeString('en-PK', { hour:'2-digit', minute:'2-digit' });

        const order = {
            id:       orderId,
            product:  fmOrderProduct,
            customer: name,
            phone:    phone,
            address:  address,
            payment:  payment,
            date:     dateStr + ', ' + timeStr,
            status:   'placed'   // placed → packed → shipped → delivered
        };

        fmOrders.unshift(order);
        fmSave();
        fmUpdateBadges();
        fmCloseModal();

        fmToast('🎉 Order ho gaya! ' + orderId + ' — jald milega ' + name + ' ko');
        
        // Thodi der baad orders panel kholo
        setTimeout(() => {
            fmOpenPanel('orders');
        }, 800);
    };

    // ── RENDER ORDERS ──
    function fmRenderOrders() {
        const list  = document.getElementById('fm-orders-list');
        const empty = document.getElementById('fm-orders-empty');
        if (!list) return;

        if (!fmOrders.length) {
            empty.style.display = 'flex';
            list.innerHTML = '';
            return;
        }

        empty.style.display = 'none';

        const statusConfig = {
            placed:    { label: 'Order Placed',  cls: 'fm-status--placed',    step: 0 },
            packed:    { label: 'Packed',         cls: 'fm-status--packed',    step: 1 },
            shipped:   { label: 'Shipped',        cls: 'fm-status--shipped',   step: 2 },
            delivered: { label: 'Delivered ✓',   cls: 'fm-status--delivered', step: 3 },
            cancelled: { label: 'Cancelled',      cls: 'fm-status--cancelled', step: -1 }
        };

        const steps = ['Placed', 'Packed', 'Shipped', 'Delivered'];

        list.innerHTML = fmOrders.map(order => {
            const sc       = statusConfig[order.status] || statusConfig.placed;
            const stepIdx  = sc.step;
            const p        = order.product;
            const imgErr   = `onerror="this.src='https://via.placeholder.com/56x56?text=?'"`;

            const trackerHtml = steps.map((s, i) => {
                let cls = '';
                if (i < stepIdx)  cls = 'fm-done';
                if (i === stepIdx) cls = 'fm-active';
                const checkIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" width="12" height="12"><polyline points="20 6 9 17 4 12"/></svg>`;
                return `
                    <div class="fm-tracker__step ${cls}">
                        <div class="fm-tracker__dot">${i < stepIdx ? checkIcon : ''}</div>
                        <span class="fm-tracker__label">${s}</span>
                    </div>`;
            }).join('');

            return `
                <div class="fm-order-card">
                    <div class="fm-order-card__top">
                        <img class="fm-order-card__img" src="${p.img}" alt="${p.name}" ${imgErr}>
                        <div class="fm-order-card__info">
                            <div class="fm-order-card__name">${p.name}</div>
                            <div class="fm-order-card__meta">${order.payment} • ${order.customer}</div>
                            <span class="fm-status ${sc.cls}">${sc.label}</span>
                        </div>
                        <div class="fm-order-card__price">${p.price}</div>
                    </div>

                    ${order.status !== 'cancelled' ? `<div class="fm-tracker">${trackerHtml}</div>` : ''}

                    <div class="fm-order-card__footer">
                        <span class="fm-order-id">#${order.id}</span>
                        <span style="font-size:11px;color:#94a3b8">${order.date}</span>
                    </div>
                </div>`;
        }).join('');
    }

    // ── HEART BUTTONS - Product cards par add karo ──
    function fmInjectHeartButtons() {
        const cards = document.querySelectorAll('.product-card');
        cards.forEach((card, idx) => {
            // Unique ID assign karo agar nahi hai
            if (!card.dataset.fmId) {
                card.dataset.fmId = 'p' + (idx + 1);
            }
            const pid = card.dataset.fmId;

            // Agar already heart button hai skip karo
            if (card.querySelector('.fm-heart-btn')) return;

            // Card position relative chahiye
            card.style.position = 'relative';

            const btn = document.createElement('button');
            btn.className = 'fm-heart-btn';
            btn.dataset.pid = pid;
            btn.setAttribute('aria-label', 'Favourite mein add karo');
            btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                fmToggleFav(pid);
            });

            // Image container ke andar ya card ke start mein
            const imgContainer = card.querySelector('.img-container') || card;
            imgContainer.style.position = 'relative';
            imgContainer.appendChild(btn);
        });

        fmUpdateHeartButtons();
    }

    // Heart buttons ka state update karo
    function fmUpdateHeartButtons() {
        document.querySelectorAll('.fm-heart-btn').forEach(btn => {
            const pid = btn.dataset.pid;
            const isFav = fmFavourites.some(p => p.id === pid);
            btn.classList.toggle('fm-liked', isFav);
            btn.setAttribute('aria-label', isFav ? 'Favourites se hatao' : 'Favourite mein add karo');
        });
    }

    // ── "Add to Cart" button se bhi order open ho ──
    function fmHookAddToCartButtons() {
        document.querySelectorAll('.add-cart-btn').forEach(btn => {
            // Existing listeners hataane ke liye clone
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);

            newBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                const card = newBtn.closest('.product-card');
                if (!card) return;
                const pid = card.dataset.fmId;
                fmOpenOrderModal(pid);
            });
        });
    }

    // ── KEYBOARD ESCAPE ──
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            fmCloseModal();
            fmClosePanel();
        }
    });

    // ── INIT ──
    function fmInit() {
        fmInjectHeartButtons();
        fmHookAddToCartButtons();
        fmUpdateBadges();
        console.log('✅ F-Mart Features loaded —', fmFavourites.length, 'favourites,', fmOrders.length, 'orders');
    }

    // DOM ready check
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fmInit);
    } else {
        fmInit();
    }

})();