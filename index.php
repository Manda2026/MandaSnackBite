<?php
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SnackBites – Camilan Lezat, Bikin Nagih!</title>

    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">

    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- ==================== NAVIGASI ==================== -->
    <nav>
        <div class="nav-logo">🍪 SnackBites</div>
        <ul class="nav-links">
            <li><a href="#hero">Beranda</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#bundle">Paket</a></li>
            <li><a href="#pembayaran">Pembayaran</a></li>
            <li><a href="#kontak">Kontak</a></li>
        </ul>
        <div class="nav-right">
    <!-- TOMBOL DARK/LIGHT MODE -->
    <button class="theme-toggle" onclick="toggleTheme()" aria-label="Ganti Mode" title="Ganti Mode Gelap/Terang">
        <span class="theme-icon" id="themeIcon">🌙</span>
    </button>
    <button class="cart-btn" onclick="openCart()">
        🛒 Keranjang
        <span class="cart-count" id="cartCount">0</span>
    </button>
</div>
        <div class="hamburger" onclick="toggleMenu()">
            <span></span><span></span><span></span>
        </div>
    </nav>

    <!-- ==================== HERO ==================== -->
    <section id="hero">
        <div class="hero-left">
            <div class="hero-tag">✨ Premium Snack Brand</div>
            <h1 class="hero-title">SnackBites <span>Camilan Lezat,</span> Bikin Nagih!</h1>
            <p class="hero-desc">Nikmati berbagai pilihan camilan manis dengan rasa premium dari bahan berkualitas. Lembut, manis, dan cocok untuk menemani waktu santai, belajar, hingga momen bersama orang tersayang.</p>
            <div class="hero-btns">
                <a href="#menu" class="btn-primary">🛍️ Order Sekarang</a>
                <a href="#menu" class="btn-outline">Lihat Menu</a>
            </div>
            <div class="hero-stats">
                <div class="stat-item"><div class="stat-num">8+</div><div class="stat-label">Produk</div></div>
                <div class="stat-item"><div class="stat-num">50+</div><div class="stat-label">Varian Rasa</div></div>
                <div class="stat-item"><div class="stat-num">500+</div><div class="stat-label">Pelanggan</div></div>
            </div>
        </div>
       
    </section>

    <!-- PROMO BANNER -->
    <div class="promo-banner reveal">
        <div class="promo-tag">🔥 Promo Terbatas</div>
        <div class="promo-title">Diskon <span>50%</span> untuk Pembelian Pertama!</div>
        <div class="promo-desc">Gunakan kode promo di bawah ini saat checkout</div>
        <div class="promo-code">SNACK50</div>
    </div>

    <!-- MENU PRODUK -->
    <section id="menu">
        <div class="section-header reveal">
            <div class="section-tag">Menu Pilihan</div>
            <h2 class="section-title">Produk Kami</h2>
            <div class="section-line"></div>
        </div>
        <div class="category-tabs reveal" id="categoryTabs"></div>
        <div class="products-grid" id="productsGrid"></div>
    </section>

    <!-- KEUNGGULAN -->
    <section id="keunggulan">
        <div class="section-header reveal">
            <div class="section-tag">Mengapa Kami</div>
            <h2 class="section-title">Keunggulan Kami</h2>
            <div class="section-line"></div>
        </div>
        <div class="features-grid">
            <div class="feature-card reveal"><span class="feature-icon">🍪</span><div class="feature-title">Rasa Enak</div><div class="feature-desc">Dibuat dengan resep spesial yang teruji dan disukai banyak pelanggan</div></div>
            <div class="feature-card reveal"><span class="feature-icon">💰</span><div class="feature-title">Harga Terjangkau</div><div class="feature-desc">Kualitas premium dengan harga yang ramah di kantong</div></div>
            <div class="feature-card reveal"><span class="feature-icon">🧁</span><div class="feature-title">Bahan Fresh</div><div class="feature-desc">Menggunakan bahan-bahan segar berkualitas tinggi setiap hari</div></div>
            <div class="feature-card reveal"><span class="feature-icon">⚡</span><div class="feature-title">Pelayanan Cepat</div><div class="feature-desc">Proses order cepat dan pengiriman tepat waktu</div></div>
            <div class="feature-card reveal"><span class="feature-icon">📱</span><div class="feature-title">Mudah Dipesan</div><div class="feature-desc">Order online kapan saja dan di mana saja dengan mudah</div></div>
        </div>
    </section>

    <!-- TESTIMONI -->
    <section id="testimoni">
        <div class="section-header reveal">
            <div class="section-tag">Review Pelanggan</div>
            <h2 class="section-title">Apa Kata Mereka?</h2>
            <div class="section-line"></div>
        </div>
        <div class="testi-track-wrap">
            <div class="testi-track" id="testiTrack"></div>
        </div>
        <div style="text-align:center; margin-top:32px;">
            <button class="btn-primary" onclick="openTestimoniForm()" style="display:inline-flex; align-items:center; gap:8px; padding:12px 28px; font-size:1em;">
                ⭐ Tulis Testimoni Kamu
            </button>
        </div>
    </section>

    <!-- BUNDLE -->
    <section id="bundle">
        <div class="section-header reveal">
            <div class="section-tag">Hemat Lebih Banyak</div>
            <h2 class="section-title">Paket Bundle</h2>
            <div class="section-line"></div>
        </div>
        <div class="bundle-grid">
            <div class="bundle-card reveal">
                <span class="bundle-emoji">🌸</span>
                <div class="bundle-name">Starter Pack</div>
                <div class="bundle-items">3 Cookies + 2 Cupcake<br>+ 2 Mochi + 2 Churros </div>
                <div class="bundle-price-old">Rp 125.000</div>
                <div class="bundle-price">Rp 95.000</div>
                <div class="bundle-disc">Hemat 25%</div>
                <button class="btn-primary" onclick="addBundle('Starter Pack', 95000)">Pilih Paket</button>
            </div>
            <div class="bundle-card featured reveal">
                <span class="bundle-emoji">🎁</span>
                <div class="bundle-name">Sweet Lover Pack</div>
                <div class="bundle-items">1 Dessert Box + 3 Donat<br>+ 2 Brownies + 2 Pancake + 4 Churros</div>
                <div class="bundle-price-old">Rp 199.000</div>
                <div class="bundle-price">Rp 149.000</div>
                <div class="bundle-disc">Hemat 27%</div>
                <button class="btn-primary" onclick="addBundle('Sweet Lover Pack', 149000)">Pilih Paket</button>
            </div>
            <div class="bundle-card reveal">
                <span class="bundle-emoji">👑</span>
                <div class="bundle-name">Premium Box</div>
                <div class="bundle-items">2 Dessert Box + 5 Cookies<br>+ 3 Cupcake + 3 Mochi + 2 Pudding<br>+ 5 Cookies + 4 Bomboloni + 2 Croffle + 3 Churros</div>
                <div class="bundle-price-old">Rp 315.000</div>
                <div class="bundle-price">Rp 239.000</div>
                <div class="bundle-disc">Hemat 29%</div>
                <button class="btn-primary" onclick="addBundle('Premium Box', 239000)">Pilih Paket</button>
            </div>
        </div>
    </section>

    <!-- PEMBAYARAN -->
    <section id="pembayaran">
        <div class="section-header reveal">
            <div class="section-tag">Metode Pembayaran</div>
            <h2 class="section-title">Cara Bayar</h2>
            <div class="section-line"></div>
        </div>
        <div class="payment-grid">
            <div class="payment-card reveal">
                <span class="payment-icon">💚</span>
                <div class="payment-name">DANA</div>
                <div class="payment-info">085747142284<br>a/n SnackBites</div>
                <button class="show-qr-btn" onclick="alert('Transfer ke DANA: 085747142284\na/n SnackBites')">Lihat Info</button>
            </div>
            <div class="payment-card reveal">
                <span class="payment-icon">📱</span>
                <div class="payment-name">QRIS</div>
                <div class="payment-info">Scan & Bayar<br>Semua Aplikasi</div>
                <button class="show-qr-btn" onclick="openQRIS()">Tampilkan QRIS</button>
            </div>
        </div>
    </section>

    <!-- KONTAK -->
    <section id="kontak">
        <div class="kontak-inner">
            <div class="section-header reveal">
                <div class="section-tag">Hubungi Kami</div>
                <h2 class="section-title">Ada Pertanyaan?</h2>
                <div class="section-line"></div>
            </div>
            <p>Kami siap membantu kamu! Hubungi kami via WhatsApp untuk pertanyaan, custom order, atau info lebih lanjut.</p>
            <a href="https://wa.me/6285747142284" class="wa-btn" target="_blank">
                <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Chat WhatsApp
            </a>
        </div>
    </section>

    <!-- FOOTER -->
    <footer>
        <div class="footer-top">
            <div class="footer-brand">
                <span class="nav-logo">🍪 SnackBites</span>
                <p>Camilan manis premium untuk menemani setiap momen spesialmu. Dibuat dengan bahan berkualitas dan penuh cinta.</p>
            </div>
            <div class="footer-col">
                <h4>Menu</h4>
                <ul>
                    <li><a href="#hero">Beranda</a></li>
                    <li><a href="#menu">Produk</a></li>
                    <li><a href="#bundle">Paket</a></li>
                    <li><a href="#kontak">Kontak</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Info</h4>
                <ul>
                    <li><a href="#">Cara Order</a></li>
                    <li><a href="#pembayaran">Pembayaran</a></li>
                    <li><a href="#">Pengiriman</a></li>
                    <li><a href="admin.html">🔑 Admin Panel</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2026 SnackBites. All rights reserved. Serving happiness in every bite 🍪💫</p>
        </div>
    </footer>

    <!-- Keranjang Sidebar -->
    <div class="cart-overlay" id="cartOverlay" onclick="closeCart()"></div>
    <div class="cart-sidebar" id="cartSidebar">
        <div class="cart-header">
            <h3>🛒 Keranjang Belanja</h3>
            <button class="close-cart" onclick="closeCart()">✕</button>
        </div>
        <div class="cart-items" id="cartItems">
            <div class="cart-empty"><span>🛒</span>Keranjang kamu masih kosong</div>
        </div>
        <div class="cart-footer">
            <div class="cart-total-row">
                <span class="cart-total-label">Total</span>
                <span class="cart-total-val" id="cartTotal">Rp 0</span>
            </div>
            <button class="checkout-btn" onclick="openCheckout()">Lanjut Checkout →</button>
        </div>
    </div>

    <!-- Checkout Modal -->
    <div class="modal-overlay" id="checkoutModal">
        <div class="modal-box">
            <h2 class="modal-title">Checkout</h2>
            <p class="modal-subtitle">Isi data pengiriman kamu</p>
            <div class="order-summary-mini" id="orderSummaryMini"></div>
            <div class="form-group">
                <label>KODE PROMO (opsional)</label>
                <input type="text" id="promoInput" placeholder="Masukkan kode promo (contoh: SNACK50)">
            </div>
            <div class="form-group">
                <label>NAMA LENGKAP *</label>
                <input type="text" id="checkoutName" placeholder="Nama penerima">
            </div>
            <div class="form-group">
                <label>NOMOR HP / WHATSAPP *</label>
                <input type="tel" id="checkoutPhone" placeholder="08xxxxxxxxxx">
            </div>
            <div class="form-group">
                <label>ALAMAT PENGIRIMAN *</label>
                <textarea id="checkoutAddress" placeholder="Tulis alamat lengkap"></textarea>
            </div>
            <div class="form-group">
                <label>METODE PEMBAYARAN *</label>
                <div class="payment-method-select" id="payMethodSelect">
                    <button class="pay-method-btn active" onclick="selectPay(this,'DANA')">💚 DANA<br><small>085747142284</small></button>
                    <button class="pay-method-btn" onclick="selectPay(this,'QRIS')">📱 QRIS<br><small>Semua Aplikasi</small></button>
                </div>
            </div>
            <div class="form-group" id="buktiBayarGroup" style="display:none;">
                <label>BUKTI PEMBAYARAN <span style="color:#c8883a;">*</span></label>
                <div style="border:2px dashed #c8883a; border-radius:10px; padding:14px; text-align:center; background:#fdf6ee; cursor:pointer;" onclick="document.getElementById('buktiBayarInput').click()">
                    <div id="buktiPreview" style="display:none; margin-bottom:8px;">
                        <img id="buktiImg" src="" style="max-width:100%; max-height:180px; border-radius:8px; object-fit:contain;">
                    </div>
                    <div id="buktiPlaceholder">
                        <div style="font-size:2em;">📸</div>
                        <div style="font-size:0.85em; color:#888; margin-top:4px;">Tap untuk upload foto bukti transfer/pembayaran</div>
                    </div>
                    <input type="file" id="buktiBayarInput" accept="image/*" style="display:none;" onchange="previewBukti(this)">
                </div>
                <small style="color:#888; font-size:0.8em;">Format: JPG/PNG, maks 2MB</small>
            </div>
            <div class="form-group">
                <label>CATATAN (opsional)</label>
                <textarea id="checkoutNote" placeholder="Misal: tanpa gula, tolong dikemas rapi..."></textarea>
            </div>
            <div class="modal-btns">
                <button class="btn-cancel-modal" onclick="closeCheckout()">Kembali</button>
                <button class="btn-submit-order" onclick="submitOrder()">🎉 Pesan Sekarang</button>
                 
            </div>
        </div>
    </div>

    

    <!-- QRIS Modal -->
    <div class="qris-modal" id="qrisModal">
        <div class="qris-box">
            <h3>Scan QRIS</h3>
            <p>Scan menggunakan aplikasi e-wallet / mobile banking manapun</p>
            <img src="QRIS SNACKBITES.jpeg" alt="QRIS SnackBites" onerror="this.src='https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=SnackBites-QRIS-ID1026471213276&bgcolor=ffffff'">
            <br><br>
            <p style="font-size:.75rem;color:#888">NMID: ID1026471213276 | A01</p>
            <br>
            <button class="close-qris" onclick="closeQRIS()">Tutup</button>
        </div>
    </div>

   <!-- SUCCESS MODAL -->
<div class="success-modal" id="successModal">

    <div class="success-box">

        <!-- ICON -->
        <div class="success-icon">🎉</div>

        <!-- TITLE -->
        <h2>Pesanan Berhasil!</h2>

        <!-- DESKRIPSI -->
        <p class="success-text">
            Terima kasih telah memesan di <b>SnackBites</b>.
            Pesanan dan pembayaran kamu sudah berhasil diproses.
        </p>

        <!-- STATUS PEMBAYARAN -->
        <div class="payment-success">
            ✅ Pembayaran Berhasil
        </div>

        <!-- ORDER ID -->
        <div class="success-order-id" id="successOrderId">
            Order ID: SB-XXXX
        </div>

        <!-- INFO -->
        <p class="save-text">
            Simpan Order ID ini untuk konfirmasi kepada admin.
        </p>

        <!-- BUTTON -->
        <div class="success-buttons">

            <button class="btn-finish" onclick="closeSuccess()">
                Selesai
            </button>

            <button class="btn-admin" onclick="goToAdminPanel()">
                Admin Panel
            </button>

            <button class="btn-testi" onclick="openTestimoniForm()" style="background:#c8883a; color:white; border:none; padding:10px 20px; border-radius:20px; cursor:pointer; font-weight:600; font-size:0.9em;">
                ⭐ Beri Testimoni
            </button>

        </div>

    </div>
</div>

<!-- MODAL FORM TESTIMONI -->
<div id="testimoniModal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.7); z-index:9999; align-items:center; justify-content:center;">
    <div class="modal-box" style="max-width:420px; width:90%; background:#1a1a1a; border-radius:16px; padding:28px; color:#fff;">
        <h2 style="color:#c8883a; margin-bottom:4px;">⭐ Tulis Testimoni</h2>
        <p style="color:#aaa; font-size:0.85em; margin-bottom:20px;">Ceritakan pengalamanmu belanja di SnackBites!</p>

        <div class="form-group" style="margin-bottom:14px;">
            <label style="font-size:0.8em; color:#aaa; display:block; margin-bottom:6px;">NAMA *</label>
            <input type="text" id="testiName" placeholder="Nama kamu" 
                style="width:100%; padding:10px 14px; border-radius:8px; border:1px solid #333; background:#111; color:#fff; box-sizing:border-box;">
        </div>

        <div class="form-group" style="margin-bottom:14px;">
            <label style="font-size:0.8em; color:#aaa; display:block; margin-bottom:6px;">RATING *</label>
            <div id="starRating" style="display:flex; gap:8px; font-size:2em; cursor:pointer;">
                <span class="star" data-val="1" onclick="setRating(1)">☆</span>
                <span class="star" data-val="2" onclick="setRating(2)">☆</span>
                <span class="star" data-val="3" onclick="setRating(3)">☆</span>
                <span class="star" data-val="4" onclick="setRating(4)">☆</span>
                <span class="star" data-val="5" onclick="setRating(5)">☆</span>
            </div>
        </div>

        <div class="form-group" style="margin-bottom:20px;">
            <label style="font-size:0.8em; color:#aaa; display:block; margin-bottom:6px;">KOMENTAR *</label>
            <textarea id="testiComment" placeholder="Ceritakan pengalamanmu..." rows="3"
                style="width:100%; padding:10px 14px; border-radius:8px; border:1px solid #333; background:#111; color:#fff; box-sizing:border-box; resize:vertical;"></textarea>
        </div>

        <div style="display:flex; gap:10px;">
            <button onclick="closeTestimoniForm()" 
                style="flex:1; padding:10px; border-radius:10px; border:1px solid #444; background:transparent; color:#aaa; cursor:pointer;">
                Batal
            </button>
            <button onclick="submitTestimoni()"
                style="flex:2; padding:10px; border-radius:10px; border:none; background:#c8883a; color:white; font-weight:700; cursor:pointer;">
                Kirim Testimoni
            </button>
        </div>
    </div>
</div>
    <script src="script.js"></script>
</body>
</html>