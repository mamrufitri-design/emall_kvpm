(() => {
  const THEME_KEY = 'kvpm_theme';
  const LANG_KEY = 'kvpm_lang';
  const DEFAULT_THEME = 'light';
  const DEFAULT_LANG = 'ms';

  const I18N_EN = {
    'Akaun admin tidak boleh didaftar. Sila log masuk sahaja.': 'Admin account cannot be registered. Please log in only.',
    'Akaun admin tidak boleh dipadam.': 'Admin account cannot be deleted.',
    'Akaun tidak dijumpai.': 'Account not found.',
    'Akaun {email} telah dipadam.': 'Account {email} deleted.',
    'Add-on': 'Add-on',
    'Add-on Pilihan': 'Selected Add-ons',
    'Add-on Popular': 'Popular Add-ons',
    'Add-on pilihan': 'Selected add-ons',
    'Admin': 'Admin',
    'Admin - KVPM Mall': 'Admin - KVPM Mall',
    'Amaran: {message}': 'Warning: {message}',
    'Anda telah log keluar.': 'You have logged out.',
    'Approve': 'Approve',
    'Atau muat naik QR (pilihan)': 'Or upload QR (optional)',
    'Atau muat naik QR penjual': 'Or upload seller QR',
    'Auto sembunyi produk habis stok': 'Auto-hide out-of-stock products',
    'Bayaran diterima': 'Payment received',
    'Bayaran tanpa input jumlah': 'Payment without entering amount',
    'Belum ada bukti bayaran.': 'No payment proof yet.',
    'Belum ada jualan untuk dipaparkan.': 'No sales to display yet.',
    'Buka Bukti': 'Open Proof',
    'Buka QR': 'Open QR',
    'Bukti Bayaran': 'Payment Proof',
    'Bukti bayaran': 'Payment proof',
    'Bukti bayaran dihantar. Menunggu semakan penjual.': 'Payment proof submitted. Waiting for seller review.',
    'Bukti Dihantar': 'Proof Submitted',
    'Bundle Jimat': 'Savings Bundle',
    'Butiran Pesanan': 'Order Details',
    'Cari produk...': 'Search products...',
    'Cetak Graf': 'Print Chart',
    'Cetak Resit': 'Print Receipt',
    'Checkout': 'Checkout',
    'Checkout & Resit': 'Checkout & Receipt',
    'Checkout gagal. Cuba lagi.': 'Checkout failed. Try again.',
    'Daftar': 'Register',
    'Daftar & Log Masuk': 'Register & Login',
    'Dashboard Admin': 'Admin Dashboard',
    'Dashboard Penjual': 'Seller Dashboard',
    'Diluluskan': 'Approved',
    'Ditolak': 'Rejected',
    'Diskaun pelajar, hadiah percuma, dan add-on ringkas untuk lengkapkan pesanan anda.': 'Student discounts, free gifts, and simple add-ons to complete your order.',
    'Emel': 'Email',
    'Emel sudah wujud untuk peranan ini. Sila log masuk.': 'Email already exists for this role. Please log in.',
    'Emel sudah wujud untuk peranan Pembeli. Sila log masuk.': 'Email already exists for Buyer role. Please log in.',
    'Emel sudah wujud untuk peranan Penjual. Sila log masuk.': 'Email already exists for Seller role. Please log in.',
    'Emel/kata laluan tidak sah atau bukan pembeli.': 'Invalid email/password or not a buyer.',
    'Emel/kata laluan tidak sah atau bukan penjual.': 'Invalid email/password or not a seller.',
    'Emel/kata laluan salah atau peranan tidak sepadan.': 'Email/password incorrect or role mismatch.',
    'Gagal hantar bukti bayaran. Cuba lagi.': 'Failed to submit payment proof. Try again.',
    'Gagal kemaskini status bayaran. Cuba lagi.': 'Failed to update payment status. Try again.',
    'Gagal memadam item. Cuba lagi.': 'Failed to delete item. Try again.',
    'Gagal memadam rekod jualan.': 'Failed to delete sales records.',
    'Gagal memuatkan item.': 'Error loading items.',
    'Gagal memuatkan produk. Cuba lagi.': 'Failed to load products. Try again.',
    'Gagal simpan profil.': 'Failed to save profile.',
    'Graf jualan': 'Sales chart',
    'Gunakan emel dan kata laluan untuk akses. Akaun contoh: pembeli@example.com / pembeli123, penjual@example.com / penjual123, atau admin (adminkvpm / kvpmmall@123).': 'Use email and password to access. Sample accounts: pembeli@example.com / pembeli123, penjual@example.com / penjual123, or admin (adminkvpm / kvpmmall@123).',
    'Gunakan kod KVPM10 untuk potongan RM 10.': 'Use code KVPM10 for RM 10 off.',
    'Harga (RM)': 'Price (RM)',
    'Harga Maksimum (RM)': 'Maximum Price (RM)',
    'Harga Minimum (RM)': 'Minimum Price (RM)',
    'Habis Stok': 'Out of Stock',
    'Hubungi Penjual': 'Contact Seller',
    'Iklan Pembeli': 'Buyer Promo',
    'Imbas QR ini di aplikasi Maybank / DuitNow.': 'Scan this QR in the Maybank / DuitNow app.',
    'Imbas QR penjual di bawah untuk bayar (jumlah termasuk add-on jika ada).': 'Scan the seller QR below to pay (amount includes add-ons if any).',
    'Isi emel dan kata laluan.': 'Enter email and password.',
    'Isi nama produk, harga (>0), dan stok (>=0).': 'Enter product name, price (>0), and stock (>=0).',
    'Item': 'Item',
    'Item berjaya dipadam.': 'Item deleted.',
    'Jika QR produk kosong, sistem akan guna QR profil penjual.': 'If product QR is empty, the system will use the seller profile QR.',
    'Jika pesanan melibatkan lebih dari 1 penjual, buat pembayaran berasingan ikut jumlah setiap penjual.': 'If the order involves more than 1 seller, make separate payments according to each seller\'s amount.',
    'Jumlah': 'Total',
    'Jumlah: {total}': 'Total: {total}',
    'Jumlah item': 'Total items',
    'Jumlah jualan': 'Total sales',
    'Jumlah jualan anda: {total}. Pesanan: {orders}. Purata pesanan: {avg}. Hari terbaik: {bestDay} ({bestTotal}).': 'Your total sales: {total}. Orders: {orders}. Average order: {avg}. Best day: {bestDay} ({bestTotal}).',
    'Jumlah pembayaran akan dimasukkan terus ke QR ini. Pembeli tidak perlu taip jumlah.': 'The payment amount will be inserted into this QR. Buyers do not need to type the amount.',
    'Jumlah perlu dibayar': 'Total to pay',
    'Jumlah perlu dibayar: {total}': 'Total to pay: {total}',
    'Jumlah pesanan': 'Total orders',
    'Jumlah Dibayar': 'Total Paid',
    'Kad ringkas dengan mesej anda.': 'Simple card with your message.',
    'Kad Ucapan': 'Greeting Card',
    'Kategori Troli': 'Cart Category',
    'Kategori troli': 'Cart category',
    'Kategori: {category}': 'Category: {category}',
    'Kata laluan': 'Password',
    'Kata laluan: {password}': 'Password: {password}',
    'Kedai & Produk': 'Shop & Products',
    'Kemaskini gagal. Cuba lagi.': 'Update failed. Try again.',
    'Kembali': 'Back',
    'Kembali ke Pembeli': 'Back to Buyer',
    'Ke Dashboard Admin': 'Go to Admin Dashboard',
    'Ke Dashboard Penjual': 'Go to Seller Dashboard',
    'Ke Kedai Pembeli': 'Go to Buyer Shop',
    'Klik pautan di atas untuk muat naik bukti bayaran di Google Drive.': 'Click the link above to upload payment proof in Google Drive.',
    'Kupon Pelajar': 'Student Coupon',
    'KVPM Mall - Dibangunkan untuk projek. Versi demo sahaja.': 'KVPM Mall - Built for a project. Demo version only.',
    'KVPM Mall - Home': 'KVPM Mall - Home',
    'KVPM Mall - Pembeli': 'KVPM Mall - Buyer',
    'Log masuk Admin KVPM Mall': 'Admin Login - KVPM Mall',
    'Log masuk Dashboard Penjual': 'Seller Dashboard Login',
    'Log masuk KVPM Mall': 'Login to KVPM Mall',
    'Log Masuk': 'Login',
    'Log Masuk - KVPM Mall': 'Login - KVPM Mall',
    'Log masuk berjaya.': 'Login successful.',
    'Log masuk untuk kemaskini profil.': 'Log in to update profile.',
    'Log masuk untuk melihat graf jualan anda.': 'Log in to view your sales chart.',
    'Log masuk untuk semakan bayaran.': 'Log in to review payments.',
    'Log masuk sebagai admin untuk melihat item.': 'Log in as admin to view items.',
    'Log masuk sebagai admin untuk melihat pengguna.': 'Log in as admin to view users.',
    'Log masuk sebagai penjual untuk kemaskini profil.': 'Please log in as seller to update profile.',
    'Log masuk sebagai penjual untuk lihat dan kemaskini produk.': 'Log in as seller to view and update products.',
    'Log masuk sebagai penjual untuk semakan bayaran.': 'Please log in as seller to review payments.',
    'Log masuk sebagai pembeli sebelum checkout.': 'Please log in as a buyer before checkout.',
    'Menyimpan profil...': 'Saving profile...',
    'Menunggu bukti: {awaiting}, menunggu semakan: {pending}.': 'Awaiting proof: {awaiting}, pending review: {pending}.',
    'Menunggu semakan': 'Pending review',
    'menunggu semakan': 'pending review',
    'menunggu bukti': 'awaiting proof',
    'Menunggu bukti': 'Awaiting proof',
    'Memeriksa stok...': 'Checking stock...',
    'Memproses & menjana resit...': 'Processing & generating receipt...',
    'Memuat naik bukti...': 'Uploading proof...',
    'Muat Naik Bukti Bayar': 'Upload Payment Proof',
    'Muat Naik Resit': 'Upload Receipt',
    'Muat naik bukti bayaran (gambar resit)': 'Upload payment proof (receipt image)',
    'Muat naik gagal: buka melalui server (http://).': 'Upload failed: open via server (http://).',
    'Muat naik terlalu lama. Sila cuba lagi.': 'Upload took too long. Please try again.',
    'No. Resit': 'Receipt No.',
    'No. Telefon': 'Phone Number',
    'No. Telefon Pembeli (wajib ketika bayar)': 'Buyer Phone Number (required at payment)',
    'No. Telefon Penjual': 'Seller Phone Number',
    'Notifikasi siap dalam masa 24 jam.': 'Ready notifications within 24 hours.',
    'Pautan Gambar Produk (pilihan)': 'Product Image Link (optional)',
    'Pautan Gambar Produk': 'Product Image Link',
    'Pautan QR (pilihan)': 'QR Link (optional)',
    'Pautan QR penjual untuk produk ini': 'Seller QR link for this product',
    'Pautan muat naik bukti bayaran (Google Drive / Form)': 'Payment proof upload link (Google Drive / Form)',
    'Padam': 'Delete',
    'Padam {label}?': 'Delete {label}?',
    'Padam akaun {email} ({role})?': 'Delete account {email} ({role})?',
    'Padam Semua Jualan': 'Delete All Sales',
    'Padam Semua Pengguna': 'Delete All Users',
    'Padam semua akaun pembeli & penjual? Akaun admin kekal.': 'Delete all buyer & seller accounts? Admin account stays.',
    'Padam semua rekod jualan (pesanan)? Tindakan ini tidak boleh diundur.': 'Delete all sales records (orders)? This action cannot be undone.',
    'Padam semua rekod jualan (pesanan) tanpa memadam akaun pengguna.': 'Delete all sales records (orders) without deleting user accounts.',
    'Padam semua pembeli & penjual sahaja. Akaun admin kekal.': 'Delete all buyers & sellers only. Admin account stays.',
    'Padam terus tidak dibenarkan. {count} rekod ditanda sebagai dipadam.': 'Direct deletion not allowed. {count} records marked as deleted.',
    'Padam Item': 'Delete Item',
    'Pantas Ambil': 'Fast Pickup',
    'Pembayaran diluluskan.': 'Payment approved.',
    'Pembayaran ditolak.': 'Payment rejected.',
    'Pembeli': 'Buyer',
    'Pembeli: {email} - Tel: {phone}': 'Buyer: {email} - Phone: {phone}',
    'Pecahan Harian': 'Daily Breakdown',
    'Pek Penjagaan': 'Care Pack',
    'Penjual': 'Seller',
    'Penjual - KVPM Mall': 'Seller - KVPM Mall',
    'Penjual: {email}': 'Seller: {email}',
    'Penjual: {email} - Tel: {phone}': 'Seller: {email} - Phone: {phone}',
    'Penjual: {seller}': 'Seller: {seller}',
    'Peranan: {role}': 'Role: {role}',
    'Pilih item yang mahu dipadam.': 'Select items to delete.',
    'Pilih add-on ini semasa checkout untuk lengkapkan pembelian.': 'Choose these add-ons during checkout to complete your purchase.',
    'Pilihan anda': 'Your selection',
    'Prestasi & Jumlah Jualan': 'Performance & Total Sales',
    'Produk Anda': 'Your Products',
    'Produk berjaya ditambah!': 'Product added successfully!',
    'Produk dikemaskini & stok ditetapkan semula.': 'Product updated & stock reset.',
    'Produk yang kehabisan stok akan disembunyikan dari pembeli secara automatik, tetapi anda masih boleh edit dan tambah stok di sini.': 'Out-of-stock products are hidden from buyers automatically, but you can still edit and add stock here.',
    'Profil Penjual': 'Seller Profile',
    'Profil dimuatkan.': 'Profile loaded.',
    'Profil berjaya disimpan.': 'Profile saved successfully.',
    'Pendaftaran berjaya. Anda kini log masuk.': 'Registration successful. You are now logged in.',
    'Pendaftaran penjual berjaya. Anda kini log masuk.': 'Seller registration successful. You are now logged in.',
    'Purata pesanan': 'Average order',
    'QR Auto Pay': 'Auto Pay QR',
    'QR Maybank': 'Maybank QR',
    'QR penjual': 'Seller QR',
    'QR penjual telah disetkan.': 'Seller QR has been set.',
    'QR penjual belum diisi, guna QR ini sebagai sementara.': 'Seller QR not set, use this QR temporarily.',
    'QR Produk (pilihan, jika berbeza)': 'Product QR (optional, if different)',
    'Qty {qty} @ {price}': 'Qty {qty} @ {price}',
    'Qty: {qty} - Troli {cart}': 'Qty: {qty} - Cart {cart}',
    'Ralat memuatkan bukti bayaran.': 'Failed to load payment proofs.',
    'Ralat memuatkan jualan. Cuba lagi.': 'Failed to load sales. Try again.',
    'Ralat memuatkan produk.': 'Error loading products.',
    'Rekod pesanan tidak dijumpai untuk bukti bayaran.': 'Order record not found for payment proof.',
    'Rekod pesanan tidak sempat disimpan. Simpan resit ini sebagai bukti bayaran.': 'Order record could not be saved. Keep this receipt as payment proof.',
    'Reject': 'Reject',
    'Resit Pembayaran': 'Payment Receipt',
    'Resit dijana tanpa rekod pesanan. Bukti bayaran tidak boleh dihantar.': 'Receipt generated without order record. Payment proof cannot be sent.',
    'Resit dijana. Sila muat naik bukti bayaran melalui pautan di atas.': 'Receipt generated. Please upload payment proof via the link above.',
    'Resit dijana. Sila muat naik bukti bayaran.': 'Receipt generated. Please upload payment proof.',
    'Ringkasan Jualan': 'Sales Summary',
    'Sahkan & Hantar Resit': 'Confirm & Send Receipt',
    'Segarkan': 'Refresh',
    'Sedang memadam item...': 'Deleting item...',
    'Sedang memadam rekod jualan...': 'Deleting sales records...',
    'Sedang memuatkan bukti bayaran...': 'Loading payment proofs...',
    'Sedang memuatkan item...': 'Loading items...',
    'Sedang memuatkan jualan...': 'Loading sales...',
    'Sedang memuatkan produk...': 'Loading products...',
    'Sedang memuatkan...': 'Loading...',
    'Sedang memuat naik bukti bayaran...': 'Uploading payment proof...',
    'Sedang memuat naik bukti bayaran... {pct}%': 'Uploading payment proof... {pct}%',
    'Sesi tamat. Sila log masuk semula.': 'Session expired. Please log in again.',
    'Sila gunakan pautan Google Drive untuk muat naik bukti bayaran.': 'Please use the Google Drive link to upload payment proof.',
    'Sila lengkapkan nombor telefon di Profil Penjual terlebih dahulu.': 'Please complete the phone number in Seller Profile first.',
    'Sila lengkapkan profil anda.': 'Please complete your profile.',
    'Sila log masuk sebagai admin.': 'Please log in as admin.',
    'Sila log masuk sebagai pembeli untuk hantar bukti bayaran.': 'Please log in as buyer to submit payment proof.',
    'Sila log masuk sebagai penjual untuk tambah produk.': 'Please log in as seller to add product.',
    'Sila log masuk sebagai penjual untuk semakan bayaran.': 'Please log in as seller to review payments.',
    'Sila pilih gambar bukti bayaran.': 'Please select a payment proof image.',
    'Sila buka melalui http:// (contoh Live Server) untuk muat naik bukti bayaran.': 'Please open via http:// (e.g. Live Server) to upload payment proof.',
    'Sila log masuk sebagai penjual untuk kemaskini profil.': 'Please log in as seller to update profile.',
    'Sila log masuk sebagai pembeli sebelum checkout.': 'Please log in as a buyer before checkout.',
    'Simpan & Restock': 'Save & Restock',
    'Simpan Profil': 'Save Profile',
    'Semakan Pembayaran': 'Payment Review',
    'Semua': 'All',
    'Senarai Item': 'Item List',
    'Senarai Pengguna': 'User List',
    'Senarai pembeli dan penjual yang berdaftar (termasuk kata laluan).': 'List of registered buyers and sellers (including passwords).',
    'Stok': 'Stock',
    'Stok baharu (boleh tambah walaupun stok 0)': 'New stock (can add even if stock is 0)',
    'Stok habis.': 'Out of stock.',
    'Stok semasa: {stock}': 'Current stock: {stock}',
    'Stok tidak mencukupi.': 'Insufficient stock.',
    'Submit Bukti Bayar': 'Submit Payment Proof',
    'Tawaran Mingguan KVPM Mall': 'KVPM Mall Weekly Deals',
    'Tambah Add-on': 'Add Add-on',
    'Tambah Produk': 'Add Product',
    'Tambah ke Troli {cart}': 'Add to Cart {cart}',
    'Tambah 2 produk, jimat sehingga 8%.': 'Add 2 products, save up to 8%.',
    'Tambah produk gagal. Cuba lagi.': 'Failed to add product. Try again.',
    'Tarikh': 'Date',
    'Telefon: {phone}': 'Phone: {phone}',
    'Tel penjual: {phone}': 'Seller phone: {phone}',
    'Tiada data jualan lagi.': 'No sales data yet.',
    'Tiada data jualan.': 'No sales data.',
    'Tiada item dalam troli.': 'No items in the cart.',
    'Tiada item untuk dipaparkan.': 'No items to display.',
    'Tiada pengguna pembeli atau penjual.': 'No buyer or seller users.',
    'Tiada produk lagi. Tambah produk pertama anda!': 'No products yet. Add your first product!',
    'Tiada produk tersedia (mungkin stok habis atau penapis terlalu ketat).': 'No products available (maybe out of stock or filters too strict).',
    'Tiada pesanan untuk diproses.': 'No order to process.',
    'Tiada pesanan lagi.': 'No orders yet.',
    'Tiada bukti bayaran.': 'No payment proofs.',
    'Tidak dinyatakan': 'Not specified',
    'Tutup': 'Close',
    'Troli': 'Cart',
    'Troli {cart} kosong. Tambah produk dahulu.': 'Cart {cart} is empty. Add products first.',
    'Troli aktif: {cart} - {qty} item - {total}': 'Active cart: {cart} - {qty} items - {total}',
    'Troli kosong.': 'Cart is empty.',
    'Urus Jualan': 'Manage Sales',
    'Urus Pengguna': 'Manage Users',
    'Bungkus Hadiah': 'Gift Wrap',
    'Kertas premium + reben.': 'Premium paper + ribbon.',
    'Stiker & pembalut tambahan.': 'Stickers & extra wrap.',
    'Bungkus hadiah, kad ucapan, dan pek penjagaan.': 'Gift wrap, greeting cards, and care packs.',
    'Lihat Tawaran': 'View Deals',
    '{count} pesanan': '{count} orders',
    'Berjaya padam {count} akaun pengguna.': 'Successfully deleted {count} user accounts.',
    'Berjaya padam {count} rekod pesanan.': 'Successfully deleted {count} order records.',
    'Buang': 'Remove',
    'Contoh: 0123456789': 'Example: 0123456789',
    'Emel Pembeli': 'Buyer Email',
    'Gambar Produk': 'Product Image',
    'Jadi Penjual': 'Become a Seller',
    'Log Keluar': 'Log Out',
    'Log keluar': 'Log Out',
    'Masukkan nombor telefon penjual.': 'Enter seller phone number.',
    'Masukkan nombor telefon sebelum membuat bayaran.': 'Enter phone number before making payment.',
    'Nama Produk': 'Product Name',
    'Pastikan nama tidak kosong, harga > 0 dan stok >= 0.': 'Make sure the name is not empty, price > 0, and stock >= 0.',
    'Pemilik: {owner}': 'Owner: {owner}',
    'Pengguna': 'Users',
    'Pergi ke dashboard': 'Go to dashboard',
    'Pesanan Terkini': 'Recent Orders',
    'Ralat memuatkan item.': 'Error loading items.',
    'Ralat memuatkan item. Cuba lagi.': 'Error loading items. Try again.',
    'Ralat memuatkan profil.': 'Error loading profile.',
    'Selepas bayar, ambil gambar/ss resit, kemudian muat naik bukti bayaran.': 'After paying, take a photo/screenshot of the receipt, then upload payment proof.',
    'Semak ringkasan pesanan, kemudian klik "Sahkan & Hantar Resit". Stok akan ditolak serta-merta.': 'Review the order summary, then click "Confirm & Send Receipt". Stock will be deducted immediately.',
    'Status: Log masuk sebagai {email} ({role})': 'Status: Logged in as {email} ({role})',
    'Status: belum log masuk': 'Status: not logged in',
    'Status: {email} ({role}) - akses admin diperlukan.': 'Status: {email} ({role}) - admin access required.',
    'Stok: {stock}': 'Stock: {stock}',
    'Terima kasih kerana membeli di KVPM Mall. Simpan resit ini sebagai bukti pembayaran.': 'Thank you for shopping at KVPM Mall. Keep this receipt as payment proof.',
    'Teruskan': 'Continue',
    'Tiada had': 'No limit',
    'Total:': 'Total:',
    'Troli Anda': 'Your Cart',
    'diluluskan': 'approved',
    'ditolak': 'rejected',
    'item "{name}"': 'item "{name}"',
    'item ini': 'this item',
  };

  let currentLang = DEFAULT_LANG;
  let currentTheme = DEFAULT_THEME;

  function interpolate(text, vars) {
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, (match, key) => {
      if (vars[key] === undefined || vars[key] === null) return '';
      return String(vars[key]);
    });
  }

  function t(key, vars) {
    const dict = currentLang === 'en' ? I18N_EN : null;
    const text = dict && dict[key] ? dict[key] : key;
    return interpolate(text, vars);
  }

  function applyTranslations(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      el.textContent = t(key);
    });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (!key) return;
      el.innerHTML = t(key);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (!key) return;
      el.setAttribute('placeholder', t(key));
    });
    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (!key) return;
      el.setAttribute('title', t(key));
    });
    root.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (!key) return;
      el.setAttribute('aria-label', t(key));
    });
    root.querySelectorAll('[data-i18n-value]').forEach((el) => {
      const key = el.getAttribute('data-i18n-value');
      if (!key) return;
      el.setAttribute('value', t(key));
    });
  }

  function updateThemeButtons() {
    const label = currentLang === 'en'
      ? (currentTheme === 'dark' ? 'Theme: Dark' : 'Theme: Light')
      : (currentTheme === 'dark' ? 'Tema: Gelap' : 'Tema: Cerah');
    document.querySelectorAll('[data-ui="theme-toggle"]').forEach((btn) => {
      btn.textContent = label;
    });
  }

  function updateLangButtons() {
    const label = currentLang === 'en' ? 'Language: EN' : 'Bahasa: BM';
    document.querySelectorAll('[data-ui="lang-toggle"]').forEach((btn) => {
      btn.textContent = label;
    });
  }

  function setTheme(theme, persist = true) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = currentTheme;
    if (persist) {
      localStorage.setItem(THEME_KEY, currentTheme);
    }
    updateThemeButtons();
    window.dispatchEvent(new CustomEvent('kvpm:theme-change', { detail: { theme: currentTheme } }));
  }

  function setLang(lang, persist = true) {
    currentLang = lang === 'en' ? 'en' : 'ms';
    document.documentElement.lang = currentLang;
    if (persist) {
      localStorage.setItem(LANG_KEY, currentLang);
    }
    applyTranslations();
    updateThemeButtons();
    updateLangButtons();
    window.dispatchEvent(new CustomEvent('kvpm:lang-change', { detail: { lang: currentLang } }));
  }

  function init() {
    currentLang = localStorage.getItem(LANG_KEY) || DEFAULT_LANG;
    currentTheme = localStorage.getItem(THEME_KEY) || DEFAULT_THEME;
    document.documentElement.dataset.theme = currentTheme;
    document.documentElement.lang = currentLang;
    applyTranslations();
    updateThemeButtons();
    updateLangButtons();

    document.querySelectorAll('[data-ui="theme-toggle"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    });

    document.querySelectorAll('[data-ui="lang-toggle"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLang(currentLang === 'en' ? 'ms' : 'en');
      });
    });
  }

  window.kvpmI18n = {
    t,
    setLang,
    getLang: () => currentLang,
    applyTranslations,
  };

  window.kvpmTheme = {
    setTheme,
    getTheme: () => currentTheme,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
