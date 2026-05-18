// =============================================
// script.js – MandaSnackBites (versi database)
// =============================================

// --- Data produk akan diambil dari server ---
let products = [];
let cart = [];
let selectedPayMethod = 'DANA';

// --- Ambil produk dari database ---
async function fetchProducts() {
  try {
    const res = await fetch('api/products.php');
    if (!res.ok) throw new Error('Gagal memuat produk');
    products = await res.json();
    renderProducts();
    renderCategoryTabs();
  } catch (err) {
    console.error(err);
    alert('Gagal memuat data produk. Pastikan server berjalan.');
  }
}

// ==================== DATA TESTIMONI ====================
const testimonials = [
  { stars:'⭐⭐⭐⭐⭐', text:'"Snacknya enak banget! Cookies nya lumer di mulut, bakal order lagi!"', name:'Alya R.' },
  { stars:'⭐⭐⭐⭐⭐', text:'"Dessert box juara! Tiramisu-nya creamy banget, rasanya premium tapi harganya oke."', name:'Dinda M.' },
  { stars:'⭐⭐⭐⭐⭐', text:'"Murah tapi premium! Mochi-nya lembut banget, isian coklat-nya melimpah."', name:'Reza F.' },
  { stars:'⭐⭐⭐⭐⭐', text:'"Packaging rapih, pesanan cepat sampai. Brownies lumernya bikin nagih banget!"', name:'Siti N.' },
  { stars:'⭐⭐⭐⭐⭐', text:'"Cupcake red velvet-nya cantik dan enak! Cocok banget buat hampers."', name:'Maya K.' },
  { stars:'⭐⭐⭐⭐⭐', text:'"Pancake matcha-nya enak banget! Sudah order 3x dan selalu puas."', name:'Farid H.' },
   // ===== MENU TERBARU =====
  { stars:'⭐⭐⭐⭐⭐',text:'"Bomboloni Lotus Biscoff-nya super lembut dan isiannya banyak banget 😍"', name:'Caca A.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Cinnamon Roll Cream Cheese favorit aku! Manisnya pas dan fluffy banget."', name:'Nabila S.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Croffle Choco Crunch crispy di luar tapi buttery di dalam. Nagih parah!"', name:'Kevin P.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Belgian Waffle Oreo Crunch enak banget dimakan pas masih hangat 🤍"', name:'Tasya L.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Churros Chocolate Dip-nya cocok banget buat ngemil malam 😋"', name:'Raka D.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Bomboloni Matcha Cream creamy banget dan ga bikin enek."', name:'Nayla F.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Croffle Lotus Biscoff sama kopi itu combo terbaik sih!"', name:'Dewi M.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Sweet Lover Pack worth it banget buat sharing bareng teman."', name:'Salsa K.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Churros Oreo Crumble favorit aku! Toppingnya melimpah banget."', name:'Rizky A.'},
  { stars:'⭐⭐⭐⭐⭐',text:'"Premium Box lengkap banget isinya, cocok buat hadiah ulang tahun 🎁"',name:'Tiara P.'}
];

// ==================== RENDER PRODUK ====================
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = products.map(p => {
    const flavorsArray = Array.isArray(p.flavors) ? p.flavors : [];
    if (flavorsArray.length === 0) return '';
    const minPrice = Math.min(...flavorsArray.map(f => f.price));
    const options = flavorsArray.map((f, i) => `<option value="${i}">${f.name} — Rp ${f.price.toLocaleString('id-ID')}</option>`).join('');
    return `
    <div class="product-card visible reveal" data-cat="${p.category}" id="card${p.id}">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name}" id="img${p.id}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x220/1a1a1a/c9a84c?text=${encodeURIComponent(p.name)}'">
        ${p.badge ? `<div class="badge-bestseller">${p.badge}</div>` : ''}
      </div>
      <div class="card-body">
        <div class="card-category">${p.category.toUpperCase()}</div>
        <div class="card-name">${p.name}</div>
        <div class="flavor-select">
          <label>PILIH RASA</label>
          <select id="sel${p.id}" onchange="updateCard(${p.id})">
            ${options}
          </select>
        </div>
        <div class="card-price-row">
          <div class="card-price" id="price${p.id}">Rp ${minPrice.toLocaleString('id-ID')}</div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})">+ Keranjang</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function updateCard(pid) {
  const p = products.find(x => x.id == pid);
  if (!p) return;
  const sel = document.getElementById('sel' + pid);
  const fi = parseInt(sel.value);
  const flavor = p.flavors[fi];
  document.getElementById('price' + pid).textContent = 'Rp ' + flavor.price.toLocaleString('id-ID');
  const img = document.getElementById('img' + pid);
  img.style.opacity = '0';
  setTimeout(() => {
    img.src = flavor.img;
    img.style.transition = 'opacity .4s';
    img.style.opacity = '1';
  }, 200);
}

// ==================== FILTER KATEGORI ====================
function filterCategory(cat, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.product-card').forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.classList.add('visible');
    } else {
      card.classList.remove('visible');
    }
  });
}

// ==================== KERANJANG ====================
function addToCart(pid) {
  const p = products.find(x => x.id == pid);
  if (!p) return;
  const sel = document.getElementById('sel' + pid);
  const fi = parseInt(sel.value);
  const flavor = p.flavors[fi];
  const key = pid + '-' + fi;
  const ex = cart.find(c => c.key === key);
  if (ex) { ex.qty++; }
  else {
    cart.push({
      key,
      pid,
      name: p.name,
      flavor: flavor.name,
      price: flavor.price,
      img: flavor.img,
      qty: 1
    });
  }
  updateCartUI();
  const btn = document.querySelector(`#card${pid} .add-cart-btn`);
  if (btn) {
    btn.textContent = '✓ Ditambahkan!';
    btn.style.background = '#4CAF50';
    setTimeout(() => { btn.textContent = '+ Keranjang'; btn.style.background = ''; }, 1200);
  }
}

function addBundle(name, price) {
  const key = 'bundle-' + name.replace(/\s/g, '');
  const ex = cart.find(c => c.key === key);
  if (ex) ex.qty++;
  else cart.push({ key, pid: 0, name: 'Bundle: ' + name, flavor: '', price, img: 'https://via.placeholder.com/64x64/1a1a1a/c9a84c?text=📦', qty: 1 });
  updateCartUI();
  openCart();
}

function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const countSpan = document.getElementById('cartCount');
  const totalSpan = document.getElementById('cartTotal');
  if (countSpan) countSpan.textContent = cart.reduce((s, c) => s + c.qty, 0);
  if (totalSpan) totalSpan.textContent = 'Rp ' + total.toLocaleString('id-ID');

  const ci = document.getElementById('cartItems');
  if (!ci) return;
  if (cart.length === 0) {
    ci.innerHTML = '<div class="cart-empty"><span>🛒</span>Keranjang kamu masih kosong</div>';
    return;
  }
  ci.innerHTML = cart.map((c, i) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${c.img}" alt="${c.name}" onerror="this.src='https://via.placeholder.com/64/1a1a1a/c9a84c?text=🍪'">
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        ${c.flavor ? `<div class="cart-item-flavor">Rasa: ${c.flavor}</div>` : ''}
        <div class="cart-item-bottom">
          <div class="cart-item-price">Rp ${(c.price * c.qty).toLocaleString('id-ID')}</div>
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="changeQty(${i},-1)">−</button>
            <span class="qty-num">${c.qty}</span>
            <button class="qty-btn" onclick="changeQty(${i},1)">+</button>
            <button class="remove-item" onclick="removeItem(${i})">🗑</button>
          </div>
        </div>
      </div>
    </div>`).join('');
}

function changeQty(i, d) {
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  updateCartUI();
}

function removeItem(i) { cart.splice(i, 1); updateCartUI(); }

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

// ==================== CHECKOUT ====================
function openCheckout() {
  if (cart.length === 0) { alert('Keranjang kamu kosong!'); return; }
  closeCart();
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const items = cart.map(c => `<div class="order-mini-item"><span>${c.name}${c.flavor ? ' (' + c.flavor + ')' : ''} x${c.qty}</span><span>Rp ${(c.price * c.qty).toLocaleString('id-ID')}</span></div>`).join('');
  const summary = document.getElementById('orderSummaryMini');
  if (summary) {
    summary.innerHTML = `
      <h4>Ringkasan Pesanan</h4>
      ${items}
      <div class="order-mini-total"><span>TOTAL</span><span>Rp ${total.toLocaleString('id-ID')}</span></div>`;
  }
  document.getElementById('checkoutModal').classList.add('open');
}

function closeCheckout() { document.getElementById('checkoutModal').classList.remove('open'); }

function selectPay(btn, method) {
  document.querySelectorAll('.pay-method-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedPayMethod = method;

  // Tampilkan input bukti bayar
  const buktiGroup = document.getElementById('buktiBayarGroup');
  if (buktiGroup) buktiGroup.style.display = 'block';
}

function previewBukti(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    alert('Ukuran foto terlalu besar. Maksimal 2MB.');
    input.value = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('buktiImg').src = e.target.result;
    document.getElementById('buktiPreview').style.display = 'block';
    document.getElementById('buktiPlaceholder').style.display = 'none';
  };
  reader.readAsDataURL(file);
}

// --- SUBMIT PESANAN KE DATABASE ---
async function submitOrder() {
  const nameEl = document.getElementById('checkoutName');
  const phoneEl = document.getElementById('checkoutPhone');
  const addressEl = document.getElementById('checkoutAddress');
  const promoEl = document.getElementById('promoInput');
  const noteEl = document.getElementById('checkoutNote');
  if (!nameEl || !phoneEl || !addressEl) return;

  const name = nameEl.value.trim();
  const phone = phoneEl.value.trim();
  const address = addressEl.value.trim();
  const promo = promoEl ? promoEl.value.trim().toUpperCase() : '';

  if (!name || !phone || !address) {
    alert('Harap lengkapi semua data yang bertanda *');
    return;
  }

  // Ambil bukti bayar jika ada
  const buktiBayarInput = document.getElementById('buktiBayarInput');
  let buktiBayarBase64 = '';
  if (buktiBayarInput && buktiBayarInput.files[0]) {
    buktiBayarBase64 = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result);
      reader.readAsDataURL(buktiBayarInput.files[0]);
    });
  }

  let total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  let disc = 0;
  if (promo === 'SNACK50') {
    disc = Math.floor(total * 0.5);
    total -= disc;
  }

  const orderId = 'SB-' + Date.now().toString().slice(-6);
  const order = {
    id: orderId,
    name,
    phone,
    address,
    payment: selectedPayMethod,
    items: cart.map(c => ({ name: c.name, flavor: c.flavor, qty: c.qty, price: c.price })),
    total,
    disc,
    note: noteEl ? noteEl.value : '',
    date: new Date().toLocaleString('id-ID'),
    bukti_bayar: buktiBayarBase64
  };

  try {
    const res = await fetch('api/orders.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    if (!res.ok) throw new Error('Gagal menyimpan');
    document.getElementById('successOrderId').textContent = `Order ID: ${orderId}`;
    closeCheckout();
    document.getElementById('successModal').classList.add('open');
    cart = [];
    updateCartUI();
  } catch (err) {
    console.error(err);
    alert('Gagal mengirim pesanan. Cek koneksi server.');
  }
}

function closeSuccess() { document.getElementById('successModal').classList.remove('open'); }

// ==================== QRIS ====================
function openQRIS() { document.getElementById('qrisModal').classList.add('open'); }
function closeQRIS() { document.getElementById('qrisModal').classList.remove('open'); }

// ==================== TESTIMONI ====================
let selectedRating = 5;

async function renderTestimonials() {
  const track = document.getElementById('testiTrack');
  if (!track) return;

  try {
    const res = await fetch('api/testimonials.php');
    const dbTestis = await res.json();

    // Gabung testimoni dari DB dengan yang hardcoded, DB duluan
    const all = [...dbTestis.map(t => ({
      stars: '⭐'.repeat(t.stars),
      text: `"${t.comment}"`,
      name: t.name
    })), ...testimonials];

    if (all.length === 0) {
      track.innerHTML = '<p style="color:#aaa; text-align:center;">Belum ada testimoni.</p>';
      return;
    }

    const doubled = [...all, ...all];
    track.innerHTML = doubled.map(t => `
      <div class="testi-card">
        <div class="testi-stars">${t.stars}</div>
        <div class="testi-text">${t.text}</div>
        <div class="testi-name">— ${t.name}</div>
      </div>`).join('');
  } catch {
    // Fallback ke hardcoded jika API gagal
    const doubled = [...testimonials, ...testimonials];
    track.innerHTML = doubled.map(t => `
      <div class="testi-card">
        <div class="testi-stars">${t.stars}</div>
        <div class="testi-text">${t.text}</div>
        <div class="testi-name">— ${t.name}</div>
      </div>`).join('');
  }
}

function openTestimoniForm() {
  // Tutup success modal dulu
  document.getElementById('successModal').classList.remove('open');
  selectedRating = 5;
  setRating(5);
  document.getElementById('testiName').value = '';
  document.getElementById('testiComment').value = '';
  const modal = document.getElementById('testimoniModal');
  modal.style.display = 'flex';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
}

function closeTestimoniForm() {
  document.getElementById('testimoniModal').style.display = 'none';
}

function setRating(val) {
  selectedRating = val;
  document.querySelectorAll('#starRating .star').forEach((el, i) => {
    el.textContent = i < val ? '⭐' : '☆';
  });
}

async function submitTestimoni() {
  const name    = document.getElementById('testiName').value.trim();
  const comment = document.getElementById('testiComment').value.trim();

  if (!name || !comment) {
    alert('Nama dan komentar wajib diisi!');
    return;
  }

  try {
    const res = await fetch('api/testimonials.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, stars: selectedRating, comment })
    });

    if (!res.ok) throw new Error('Gagal');
    closeTestimoniForm();
    alert('Terima kasih! Testimoni kamu sedang menunggu persetujuan admin 🎉');
  } catch {
    alert('Gagal mengirim testimoni. Coba lagi ya!');
  }
}

// ==================== SCROLL REVEAL ====================
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

function setupReveal() {
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ==================== NAV MOBILE ====================
function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  if (!nav) return;
  if (nav.style.display === 'flex' && nav.style.position === 'fixed') {
    nav.style.display = 'none';
  } else {
    nav.style.display = 'flex';
    nav.style.position = 'fixed';
    nav.style.top = '70px'; nav.style.left = '0'; nav.style.right = '0';
    nav.style.background = 'var(--dark2)';
    nav.style.padding = '20px';
    nav.style.zIndex = '999';
  }
}

// ==================== THEME TOGGLE ====================
function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const icon = document.getElementById('themeIcon');
  if (document.body.classList.contains('light-mode')) {
    icon.textContent = '☀️';
    localStorage.setItem('snackbites_theme', 'light');
  } else {
    icon.textContent = '🌙';
    localStorage.setItem('snackbites_theme', 'dark');
  }
}

function initTheme() {
  const saved = localStorage.getItem('snackbites_theme');
  const icon = document.getElementById('themeIcon');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
    if (icon) icon.textContent = '☀️';
  } else {
    if (icon) icon.textContent = '🌙';
  }
}

// ==================== TAB KATEGORI ====================
function renderCategoryTabs() {
  const categories = [...new Set(products.map(p => p.category))];
  const tabsContainer = document.getElementById('categoryTabs');
  if (!tabsContainer) return;
  tabsContainer.innerHTML = `
    <button class="tab-btn active" onclick="filterCategory('all',this)">Semua</button>
    ${categories.map(cat => `<button class="tab-btn" onclick="filterCategory('${cat}',this)">${cat.charAt(0).toUpperCase() + cat.slice(1)}</button>`).join('')}
  `;
}

// ==================== INISIALISASI ====================
fetchProducts();          // Ambil produk dari database
renderTestimonials();
setTimeout(setupReveal, 100);
document.addEventListener('DOMContentLoaded', initTheme);