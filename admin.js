// =============================================
// admin.js – Panel Admin MandaSnackBites (versi database)
// =============================================

const ADMIN_PASSWORD = 'MandaImup123';

document.addEventListener('DOMContentLoaded', function () {

  if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    showDashboard();
  }

  const addProductForm = document.getElementById('addProductForm');
  if (addProductForm) {
    addProductForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const name     = document.getElementById('newName').value.trim();
      const category = document.getElementById('newCategory').value.trim();
      const image    = document.getElementById('newImage').value.trim();
      const badge    = document.getElementById('newBadge').value.trim();

      const flavorNames  = document.querySelectorAll('.flavorName');
      const flavorPrices = document.querySelectorAll('.flavorPrice');
      const flavorImgs   = document.querySelectorAll('.flavorImg');
      const flavorStocks = document.querySelectorAll('.flavorStock');

      const flavors = [];
      for (let i = 0; i < flavorNames.length; i++) {
        if (flavorNames[i].value && flavorPrices[i].value && flavorImgs[i].value) {
          flavors.push({
            name:  flavorNames[i].value,
            price: parseInt(flavorPrices[i].value),
            img:   flavorImgs[i].value,
            stock: flavorStocks[i] ? (parseInt(flavorStocks[i].value) || 0) : 0
          });
        }
      }

      if (flavors.length === 0) {
        alert('Minimal satu rasa harus diisi!');
        return;
      }

      try {
        const res = await fetch('api/products.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ category, name, badge: badge || '', img: image, flavors })
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Gagal menambah produk');
        }

        alert('Produk berhasil ditambahkan!');
        renderProductsList();
        this.reset();
        document.getElementById('flavorInputs').innerHTML = `
          <div class="flavor-row">
            <input type="text"   class="flavorName"  placeholder="Nama rasa"      required>
            <input type="number" class="flavorPrice" placeholder="Harga"           required>
            <input type="text"   class="flavorImg"   placeholder="URL gambar rasa" required>
            <input type="number" class="flavorStock" placeholder="Stok awal" min="0" value="0">
          </div>
        `;
      } catch (err) {
        console.error(err);
        alert('Gagal menambah produk: ' + err.message);
      }
    });
  }

});

// ==================== LOGIN ====================
function login() {
  const pass = document.getElementById('adminPassword').value;
  if (pass === ADMIN_PASSWORD) {
    sessionStorage.setItem('adminLoggedIn', 'true');
    showDashboard();
  } else {
    document.getElementById('loginError').style.display = 'block';
  }
}

function logout() {
  sessionStorage.removeItem('adminLoggedIn');
  location.reload();
}

function showDashboard() {
  document.getElementById('loginSection').style.display = 'none';
  document.getElementById('adminDashboard').style.display = 'block';
  renderOrders();
  renderProductsList();
  renderTestimoniList();
}

// ==================== PESANAN (ORDERS) ====================
async function fetchOrders() {
  const res = await fetch('api/orders.php');
  if (!res.ok) throw new Error('Gagal memuat pesanan');
  return await res.json();
}

async function renderOrders() {
  try {
    const orders = await fetchOrders();
    const container = document.getElementById('orderList');

    if (!orders || orders.length === 0) {
      container.innerHTML = '<p>Belum ada pesanan.</p>';
      return;
    }

    let html = `
      <div style="display:flex; justify-content:flex-end; margin-bottom:8px;">
        <button onclick="clearAllOrders()" style="background:#ff6b6b; color:white; border:none; padding:6px 16px; border-radius:20px; cursor:pointer;">
          🗑 Hapus Semua
        </button>
      </div>
    `;

    orders.forEach(order => {
      let items = order.items;
      if (typeof items === 'string') {
        try { items = JSON.parse(items); } catch { items = []; }
      }
      if (!Array.isArray(items)) items = [];

      const discFormatted = (Number(order.disc) || 0).toLocaleString('id-ID');

      // ── Logika paid: semua metode pembayaran dikonfirmasi manual oleh admin ──
      const isPaid = order.paid == 1 || order.paid === true;

      // Label & warna status
      const statusLabel = isPaid ? '✅ Sudah Bayar' : '⏳ Menunggu Konfirmasi';
      const statusColor = isPaid ? '#28a745' : '#e67e00';
      const statusBg    = isPaid ? '#d4edda'  : '#fff3cd';

      const toggleLabel = isPaid ? 'Tandai Belum Bayar' : 'Tandai Sudah Bayar';

      html += `
        <div class="order-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <h4>${order.id} – ${order.name} (${order.date})</h4>
              <p>📞 ${order.phone} | 🏠 ${order.address}</p>
              <p>💳 ${order.payment}</p>
              <ul>
                ${items.map(item => `
                  <li>${item.name} ${item.flavor ? '(' + item.flavor + ')' : ''} x${item.qty} – Rp ${(item.price * item.qty).toLocaleString('id-ID')}</li>
                `).join('')}
              </ul>
              <strong>Total: Rp ${Number(order.total).toLocaleString('id-ID')} (Diskon: Rp ${discFormatted})</strong>
              ${order.note ? `<p>📝 Catatan: ${order.note}</p>` : ''}
              ${order.bukti_bayar ? `
                <div style="margin-top:8px;">
                  <div style="font-size:0.85em; color:#aaa; margin-bottom:4px;">📸 Bukti Pembayaran:</div>
                  <img src="${order.bukti_bayar}" 
                    style="max-width:220px; max-height:160px; border-radius:8px; border:2px solid #c8883a; object-fit:contain; cursor:pointer;"
                    onclick="window.open('${order.bukti_bayar}', '_blank')"
                    title="Klik untuk lihat full size">
                </div>
              ` : `<div style="font-size:0.82em; color:#888; margin-top:6px;">📸 Belum ada bukti bayar</div>`}
              <div style="margin-top:8px; display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <span style="background:${statusBg}; color:${statusColor}; border:1px solid ${statusColor}; padding:3px 12px; border-radius:20px; font-size:0.85em; font-weight:bold;">${statusLabel}</span>
                <button
                  onclick="togglePayment('${order.id}', ${isPaid ? 1 : 0})"
                  style="background:${isPaid ? '#ffc107' : '#28a745'}; color:white; border:none; padding:4px 12px; border-radius:8px; cursor:pointer; font-size:0.82em;">
                  ${toggleLabel}
                </button>
              </div>
            </div>
            <button onclick="deleteOrder('${order.id}')" style="background:#ff6b6b; color:white; border:none; padding:6px 12px; border-radius:8px; cursor:pointer;">
              🗑 Hapus
            </button>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  } catch (err) {
    console.error(err);
    document.getElementById('orderList').innerHTML =
      '<p style="color:red;">⚠️ Gagal memuat pesanan. Pastikan server/API berjalan dan path <code>api/orders.php</code> benar.</p>';
  }
}

async function deleteOrder(id) {
  if (!confirm(`Hapus pesanan ${id}?`)) return;
  try {
    const res = await fetch(`api/orders.php?id=${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Gagal menghapus');
    renderOrders();
  } catch (err) {
    alert('Gagal menghapus pesanan.');
  }
}

async function clearAllOrders() {
  if (!confirm('Hapus SEMUA pesanan? Tindakan ini tidak dapat dibatalkan.')) return;
  try {
    const res = await fetch('api/orders.php?all=1', { method: 'DELETE' });
    if (!res.ok) throw new Error('Gagal menghapus');
    renderOrders();
  } catch (err) {
    alert('Gagal menghapus semua pesanan.');
  }
}

async function togglePayment(id, currentPaid) {
  const newPaid = currentPaid == 1 ? 0 : 1;
  const label   = newPaid === 1 ? 'Sudah Bayar' : 'Belum Bayar';
  if (!confirm(`Ubah status pesanan ${id} menjadi "${label}"?`)) return;
  try {
    // ✅ id dikirim lewat query string, paid lewat body
    const res = await fetch(`api/orders.php?id=${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paid: newPaid })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Gagal mengubah status');
    }
    renderOrders();
  } catch (err) {
    alert('Gagal mengubah status pembayaran: ' + err.message);
  }
}

// ==================== PRODUK ====================
async function fetchProducts() {
  const res = await fetch('api/products.php');
  if (!res.ok) throw new Error('Gagal memuat produk');
  return await res.json();
}

async function renderProductsList() {
  try {
    const products = await fetchProducts();
    const container = document.getElementById('productList');
    if (!products || products.length === 0) {
      container.innerHTML = '<p>Belum ada produk.</p>';
      return;
    }

    container.innerHTML = products.map(p => {
      const flavors = Array.isArray(p.flavors) ? p.flavors : [];

      // ✅ Pakai index (i) sebagai flavor_id — sesuai dengan products.php PATCH
      const flavorRows = flavors.map((f, i) => {
        const stock      = f.stock || 0;
        const stockColor = stock > 0 ? '#28a745' : '#dc3545';
        const stockBg    = stock > 0 ? '#d4edda'  : '#f8d7da';
        return `
          <div style="display:flex; align-items:center; gap:6px; margin:5px 0; flex-wrap:wrap; font-size:0.88em;">
            <span style="min-width:110px;">• ${f.name}</span>
            <span style="background:${stockBg}; color:${stockColor}; border-radius:12px; padding:1px 10px; font-weight:bold; min-width:70px; text-align:center;">
              📦 ${stock}
            </span>
            <button
              onclick="adjustStock(${p.id}, ${i}, -1)"
              style="background:#ff6b6b; color:white; border:none; width:28px; height:28px; border-radius:50%; font-size:1.1em; cursor:pointer; line-height:1;">
              −
            </button>
            <input
              type="number" min="0" value="${stock}"
              id="stock_${p.id}_${i}"
              style="width:60px; padding:3px 6px; border:1px solid #ccc; border-radius:6px; text-align:center;">
            <button
              onclick="adjustStock(${p.id}, ${i}, 1)"
              style="background:#28a745; color:white; border:none; width:28px; height:28px; border-radius:50%; font-size:1.1em; cursor:pointer; line-height:1;">
              +
            </button>
            <button
              onclick="saveStock(${p.id}, ${i}, 'stock_${p.id}_${i}')"
              style="background:#007bff; color:white; border:none; padding:3px 10px; border-radius:6px; cursor:pointer; font-size:0.82em;">
              💾 Simpan
            </button>
          </div>
        `;
      }).join('');

      return `
        <div class="product-row" style="flex-direction:column; align-items:flex-start; gap:6px; padding:10px; margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
            <strong>${p.name} <span style="font-weight:normal; color:#888;">(${p.category})</span></strong>
            <button onclick="deleteProduct(${p.id})" style="background:#ff6b6b; color:white; border:none; padding:4px 10px; border-radius:6px; cursor:pointer;">Hapus</button>
          </div>
          <div style="padding-left:8px; width:100%;">
            ${flavorRows || '<em style="font-size:0.85em; color:#999;">Tidak ada rasa</em>'}
          </div>
        </div>
      `;
    }).join('');

  } catch (err) {
    console.error(err);
  }
}

// ✅ Tombol +/- pakai flavor index
async function adjustStock(productId, flavorIndex, delta) {
  const input = document.getElementById(`stock_${productId}_${flavorIndex}`);
  const currentStock = input ? parseInt(input.value) || 0 : 0;
  const newStock = Math.max(0, currentStock + delta);

  // Update input dulu supaya responsif
  if (input) input.value = newStock;

  try {
    const res = await fetch(`api/products.php?id=${productId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ flavor_id: flavorIndex, stock: newStock })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Gagal update stok');
    }
    // Tidak perlu renderProductsList() supaya tidak flicker — input sudah diupdate
  } catch (err) {
    alert('Gagal mengubah stok: ' + err.message);
    renderProductsList(); // rollback tampilan
  }
}

// ✅ Simpan manual pakai flavor index
async function saveStock(productId, flavorIndex, inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const newStock = parseInt(input.value);
  if (isNaN(newStock) || newStock < 0) {
    alert('Stok tidak valid.');
    return;
  }
  try {
    const res = await fetch(`api/products.php?id=${productId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ flavor_id: flavorIndex, stock: newStock })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Gagal update stok');
    }
    alert('Stok berhasil disimpan!');
    renderProductsList();
  } catch (err) {
    alert('Gagal menyimpan stok: ' + err.message);
  }
}

async function deleteProduct(id) {
  if (!confirm(`Hapus produk ID ${id}?`)) return;
  try {
    const res = await fetch(`api/products.php?id=${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Gagal menghapus');
    renderProductsList();
  } catch (err) {
    alert('Gagal menghapus produk.');
  }
}

function addFlavorInput() {
  const container = document.getElementById('flavorInputs');
  const div = document.createElement('div');
  div.className = 'flavor-row';
  div.innerHTML = `
    <input type="text"   class="flavorName"  placeholder="Nama rasa"      required>
    <input type="number" class="flavorPrice" placeholder="Harga"           required>
    <input type="text"   class="flavorImg"   placeholder="URL gambar rasa" required>
    <input type="number" class="flavorStock" placeholder="Stok awal" min="0" value="0">
  `;
  container.appendChild(div);
}
// ==================== TESTIMONI ====================
async function renderTestimoniList() {
  const container = document.getElementById('testimoniList');
  if (!container) return;

  try {
    const res = await fetch('api/testimonials.php?all=1');
    const list = await res.json();

    if (!list || list.length === 0) {
      container.innerHTML = '<p style="color:#aaa;">Belum ada testimoni masuk.</p>';
      return;
    }

    container.innerHTML = list.map(t => {
      const stars = '⭐'.repeat(t.stars);
      const isApproved = t.approved == 1;
      return `
        <div style="background:#1e1e1e; border:1px solid ${isApproved ? '#28a745' : '#555'}; border-radius:12px; padding:14px; margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
            <div>
              <div style="font-weight:bold; color:#fff;">${t.name} <span style="font-size:0.9em;">${stars}</span></div>
              <div style="color:#ccc; font-size:0.9em; margin:6px 0;">"${t.comment}"</div>
              <div style="font-size:0.75em; color:#777;">${t.created_at}</div>
              <span style="display:inline-block; margin-top:6px; padding:2px 10px; border-radius:20px; font-size:0.8em; font-weight:bold;
                background:${isApproved ? '#d4edda' : '#fff3cd'}; color:${isApproved ? '#28a745' : '#e67e00'};">
                ${isApproved ? '✅ Ditampilkan' : '⏳ Menunggu Persetujuan'}
              </span>
            </div>
            <div style="display:flex; flex-direction:column; gap:6px; min-width:130px;">
              <button onclick="approveTestimoni(${t.id}, ${isApproved ? 0 : 1})"
                style="background:${isApproved ? '#ffc107' : '#28a745'}; color:white; border:none; padding:5px 12px; border-radius:8px; cursor:pointer; font-size:0.82em;">
                ${isApproved ? '🙈 Sembunyikan' : '✅ Setujui & Tampilkan'}
              </button>
              <button onclick="deleteTestimoni(${t.id})"
                style="background:#ff6b6b; color:white; border:none; padding:5px 12px; border-radius:8px; cursor:pointer; font-size:0.82em;">
                🗑 Hapus
              </button>
            </div>
          </div>
        </div>`;
    }).join('');
  } catch (err) {
    container.innerHTML = '<p style="color:red;">Gagal memuat testimoni.</p>';
  }
}

async function approveTestimoni(id, approved) {
  try {
    const res = await fetch(`api/testimonials.php?id=${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approved })
    });
    if (!res.ok) throw new Error();
    renderTestimoniList();
  } catch {
    alert('Gagal mengubah status testimoni.');
  }
}

async function deleteTestimoni(id) {
  if (!confirm('Hapus testimoni ini?')) return;
  try {
    const res = await fetch(`api/testimonials.php?id=${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error();
    renderTestimoniList();
  } catch {
    alert('Gagal menghapus testimoni.');
  }
}