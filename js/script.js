/* ═══════════════════════════════════════
   PRODUCT DATA
═══════════════════════════════════════ */
const PRODUCTS = [
  {
    id: 1,
    name: 'FC. Barcelona 25-26',
    price: 29.99,
    img: 'assets/barcelona shirt.png',
    stars: '★★★★★',
    tags: ['barcelona', 'club', 'La Liga'],
    desc: 'FC Barcelona, one of the most iconic clubs in the world, plays in the heart of Catalonia. With legendary players like Messi, Xavi and Cruyff, Barça is known for its tiki-taka style and breathtaking football that has captivated the world.'
  },
  {
    id: 2,
    name: 'Real Madrid 25-26',
    price: 29.99,
    img: 'assets/real madrid shirt.png',
    stars: '★★★★☆',
    tags: ['real madrid', 'club', 'La Liga'],
    desc: 'Real Madrid – the most decorated club in football history with 15 UEFA Champions League titles. Los Blancos play at the Santiago Bernabéu and have produced legends like Zidane, Ronaldo and Ramos.'
  },
  {
    id: 3,
    name: 'Arsenal 25-26',
    price: 29.99,
    img: 'assets/arsenal shirt.png',
    stars: '★★★★☆',
    tags: ['arsenal', 'club', 'Premier League'],
    desc: 'Arsenal FC, the Gunners from North London, are known for their attacking football and iconic red kits. With a rich history and a passionate fanbase, Arsenal are one of the most recognisable clubs on the planet.'
  },
  {
    id: 4,
    name: 'Bayern Munich 25-26',
    price: 29.99,
    img: 'assets/bayern shirt.png',
    stars: '★★★★★',
    tags: ['bayern', 'club', 'Bundesliga'],
    desc: 'FC Bayern München – Germany\'s most successful club and a European powerhouse. With their distinctive red kit and relentless playing style, Bayern have dominated the Bundesliga for decades.'
  },
  {
    id: 5,
    name: 'Juventus 25-26',
    price: 29.99,
    img: 'assets/Juventus shirt.png',
    stars: '★★★★★',
    tags: ['juventus', 'club', 'Serie A'],
    desc: 'Juventus FC – the Old Lady of Italian football. With their iconic black-and-white stripes, La Vecchia Signora have dominated Serie A across generations with a star-studded squad and European pedigree.'
  },
  {
    id: 6,
    name: 'CJ X FC BARCELONA',
    price: 39.99,
    img: 'assets/CJ x FC barcelona.png',
    stars: '★★★★★',
    tags: ['barcelona', 'club', 'special'],
    desc: 'A spectacular collaboration between CJ and FC Barcelona, merging bold street style with the iconic Barça identity. This limited-edition jersey features striking artistic elements and premium craftsmanship.'
  },
  {
    id: 7,
    name: 'Barcelona SUPERCOPA',
    price: 39.99,
    img: 'assets/barcelona supercopa.png',
    stars: '★★★★★',
    tags: ['barcelona', 'club', 'special'],
    desc: 'The exclusive FC Barcelona Supercopa edition – worn during one of Spanish football\'s most prestigious cup competitions. A collector\'s item with vibrant colourways and the classic Barça crest.'
  },
  {
    id: 8,
    name: 'Brazil Special 26',
    price: 49.99,
    img: 'assets/brazil shirt.png',
    stars: '★★★★★',
    tags: ['brazil', 'nation', 'special'],
    desc: 'Brazil, known as the Seleção, is the most successful national team in history with 5 World Cup titles. They are world-famous for their Joga Bonito style, emphasizing creativity, flair, and incredible technical skill. With a legacy of legends like Pelé and Ronaldo, Brazil remains the only team to have played in every single World Cup, serving as the ultimate symbol of football excellence.'
  }
];

/* ═══════════════════════════════════════
   CART HELPERS (localStorage)
═══════════════════════════════════════ */
function getCart() {
  return JSON.parse(localStorage.getItem('vc_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('vc_cart', JSON.stringify(cart));
}

function addItemToCart(product, qty, size, customName) {
  const cart = getCart();
  const idx = cart.findIndex(c => c.id === product.id && c.size === size && c.customName === customName);
  if (idx > -1) {
    cart[idx].qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty, size, customName });
  }
  saveCart(cart);
  updateCartBadge();
}

function removeCartItem(idx) {
  const cart = getCart();
  cart.splice(idx, 1);
  saveCart(cart);
  updateCartBadge();
}

function updateCartItemQty(idx, delta) {
  const cart = getCart();
  cart[idx].qty = Math.max(1, (cart[idx].qty || 1) + delta);
  saveCart(cart);
  updateCartBadge();
}

function getCartTotal() {
  return getCart().reduce((s, c) => s + c.price * c.qty, 0);
}

function getCartCount() {
  return getCart().reduce((s, c) => s + c.qty, 0);
}

function clearCart() {
  localStorage.removeItem('vc_cart');
  updateCartBadge();
}

/* ═══════════════════════════════════════
   CART BADGE
═══════════════════════════════════════ */
function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (badge) badge.textContent = getCartCount();
}

/* ═══════════════════════════════════════
   SEARCH OVERLAY
═══════════════════════════════════════ */
function openSearch() {
  document.getElementById('searchOverlay').classList.add('open');
  document.getElementById('searchInput').focus();
}

function closeSearch() {
  document.getElementById('searchOverlay').classList.remove('open');
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';
}

function doSearch(query) {
  const res = document.getElementById('searchResults');
  if (!query.trim()) { res.innerHTML = ''; return; }
  const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  if (!matches.length) {
    res.innerHTML = '<div style="padding:16px;font-family:var(--barlow);color:#888;font-size:15px">No results found</div>';
    return;
  }
  res.innerHTML = matches.map(p => `
    <div class="search-result-item" onclick="goToProduct(${p.id})">
      <img src="${p.img}" alt="${p.name}" onerror="this.style.display='none'" />
      <span>${p.name} – ${p.price.toFixed(2)}$</span>
    </div>
  `).join('');
}

function goToProduct(id) {
  localStorage.setItem('vc_selected_product', id);
  window.location.href = 'product.html';
}

/* ═══════════════════════════════════════
   TOAST
═══════════════════════════════════════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ═══════════════════════════════════════
   CARD INPUT FORMATTING
═══════════════════════════════════════ */
function formatCard(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 16);
  el.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2);
  el.value = v;
}

/* ═══════════════════════════════════════
   PRODUCT CARD HTML
═══════════════════════════════════════ */
function productCardHTML(p) {
  return `
    <div class="product-card" onclick="goToProduct(${p.id})">
      <img src="${p.img}" alt="${p.name}" onerror="this.style.opacity=0.2" />
      <div class="stars">${p.stars}</div>
      <h3>${p.name}</h3>
      <p class="price">from ${p.price.toFixed(2)}$</p>
    </div>`;
}

/* ═══════════════════════════════════════
   NAVBAR HTML (injected in each page)
═══════════════════════════════════════ */
function injectNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.innerHTML = `
    <a class="nav-logo" href="Main.html">
      <img src="assets/logo.png" alt="VC" onerror="this.outerHTML='<span style=&quot;font-family:var(--pixel);font-size:16px;color:#fff&quot;>VC</span>'" />
    </a>
    <ul class="nav-links">
      <li><a href="shop.html">CLUBS</a></li>
      <li><a href="shop.html">NATIONS</a></li>
      <li><a href="shop.html">LEAGUES</a></li>
      <li><a href="shop.html">NEW ARRIVALS</a></li>
      <li><a href="shop.html">CUSTOMIZATION</a></li>
      <li><span class="nav-search" onclick="openSearch()">SEARCH <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span></li>
      <li><a class="nav-cart" href="cart.html">CART <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg><span class="cart-badge" id="cart-badge">0</span></a></li>
    </ul>
  `;
  updateCartBadge();
}

/* ═══════════════════════════════════════
   FOOTER HTML (injected in each page)
═══════════════════════════════════════ */
function injectFooter() {
  const el = document.getElementById('footer');
  if (!el) return;
  el.innerHTML = `
    <div class="footer-col">
      <h4>HELP</h4>
      <a href="#">FAQS</a>
      <a href="#">Customer Service</a>
      <a href="#">Size Chart</a>
      <a href="#">Shipping</a>
    </div>
    <div class="footer-col">
      <h4>POLICIES</h4>
      <a href="#">Shipping Policy</a>
      <a href="#">Return Policy</a>
      <a href="#">Privacy Policy</a>
    </div>
    <div class="footer-col">
      <h4>HELP</h4>
      <a href="#">About Us</a>
      <a href="#">Contact Us</a>
    </div>
    <div class="footer-col">
      <h4>PAYMENT METHODS</h4>
      <div class="footer-payment-icons">
        <img src="assets/mastercard.png" alt="Mastercard" onerror="this.outerHTML='<span>Mastercard</span>'" />
        <img src="assets/paypal.png" alt="PayPal" onerror="this.outerHTML='<span>PayPal</span>'" />
        <img src="assets/bitcoin.png" alt="Bitcoin" onerror="this.outerHTML='<span>Bitcoin</span>'" />
      </div>
    </div>
    <div class="footer-col">
      <h4>FOLLOW US</h4>
      <div class="footer-social">
        <img src="assets/tiktok.png" alt="TikTok" onerror="this.outerHTML='<span>TikTok</span>'" />
        <img src="assets/instagram.png" alt="Instagram" onerror="this.outerHTML='<span>Instagram</span>'" />
      </div>
    </div>
    <div class="footer-col">
      <h4>TIPS&INFO</h4>
      <a href="#">Fan Version</a>
      <a href="#">Player Version</a>
      <a href="#">Fan&amp;Player Version</a>
    </div>
  `;
}

/* ═══════════════════════════════════════
   SEARCH OVERLAY HTML (injected)
═══════════════════════════════════════ */
function injectSearch() {
  const el = document.getElementById('searchOverlay');
  if (!el) return;
  el.innerHTML = `
    <span class="search-close" onclick="closeSearch()">✕</span>
    <input type="text" id="searchInput" placeholder="Search jerseys..." oninput="doSearch(this.value)" />
    <div class="search-results" id="searchResults"></div>
  `;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });
}

/* ═══════════════════════════════════════
   INIT COMMON ELEMENTS
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  injectNavbar();
  injectFooter();
  injectSearch();
});