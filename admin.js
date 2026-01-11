const AUTH_KEY = 'kvpm_session';
const ACCOUNTS_KEY = 'kvpm_accounts';
const ADMIN_ACCOUNT = { email: 'adminkvpm', password: 'kvpmmall@123', role: 'admin' };

let lastLang = null;

const els = {
  year: document.getElementById('year'),
  authStatus: document.getElementById('adminAuthStatus'),
  logoutBtn: document.getElementById('adminLogoutBtn'),
  deleteSalesBtn: document.getElementById('deleteSalesBtn'),
  deleteUsersBtn: document.getElementById('deleteUsersBtn'),
  refreshUsersBtn: document.getElementById('refreshUsersBtn'),
  refreshItemsBtn: document.getElementById('refreshItemsBtn'),
  usersList: document.getElementById('usersList'),
  countBuyers: document.getElementById('countBuyers'),
  countSellers: document.getElementById('countSellers'),
  countTotalUsers: document.getElementById('countTotalUsers'),
  itemsGrid: document.getElementById('itemsGrid'),
  itemsStatus: document.getElementById('itemsStatus'),
  countItems: document.getElementById('countItems'),
  salesDeleteStatus: document.getElementById('salesDeleteStatus'),
  usersDeleteStatus: document.getElementById('usersDeleteStatus'),
};

function interpolate(text, vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, key) => {
    if (vars[key] === undefined || vars[key] === null) return '';
    return String(vars[key]);
  });
}

function t(key, vars) {
  if (window.kvpmI18n && typeof window.kvpmI18n.t === 'function') {
    return window.kvpmI18n.t(key, vars);
  }
  return interpolate(key, vars);
}

function extractDriveFileId(url) {
  const safeUrl = String(url || '').trim();
  if (!safeUrl) return '';
  if (!safeUrl.includes('drive.google.com') && !safeUrl.includes('docs.google.com')) return '';
  const match = safeUrl.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{10,})/);
  return match ? match[1] : '';
}

function normalizeDriveImageUrl(url) {
  const safeUrl = String(url || '').trim();
  if (!safeUrl) return '';
  const driveId = extractDriveFileId(safeUrl);
  if (!driveId) return safeUrl;
  return `https://drive.google.com/uc?export=view&id=${driveId}`;
}

function buildDriveImageCandidates(url) {
  const safeUrl = String(url || '').trim();
  if (!safeUrl) return [];
  const driveId = extractDriveFileId(safeUrl);
  if (!driveId) return [safeUrl];
  const candidates = [
    safeUrl,
    `https://drive.google.com/uc?export=view&id=${driveId}`,
    `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`,
    `https://lh3.googleusercontent.com/d/${driveId}`,
    `https://drive.google.com/uc?export=download&id=${driveId}`,
  ];
  const unique = [];
  candidates.forEach((item) => {
    if (item && !unique.includes(item)) unique.push(item);
  });
  return unique;
}

function attachDriveImageFallback(img, url) {
  if (!img) return;
  const candidates = buildDriveImageCandidates(url);
  if (candidates.length <= 1) return;
  img.dataset.driveFallbacks = JSON.stringify(candidates);
  img.dataset.driveFallbackIndex = '0';
  img.addEventListener('error', () => {
    let list = [];
    try {
      list = JSON.parse(img.dataset.driveFallbacks || '[]');
    } catch (err) {
      list = [];
    }
    let idx = Number(img.dataset.driveFallbackIndex || '0');
    const nextIdx = idx + 1;
    if (nextIdx >= list.length) {
      if (img.src !== 'https://via.placeholder.com/400x300') {
        img.src = 'https://via.placeholder.com/400x300';
      }
      return;
    }
    img.dataset.driveFallbackIndex = String(nextIdx);
    img.src = list[nextIdx];
  });
}

function getRoleLabel(role) {
  if (role === 'admin') return t('Admin');
  if (role === 'seller') return t('Penjual');
  return t('Pembeli');
}

function setFooterYear() {
  if (els.year) {
    els.year.textContent = new Date().getFullYear();
  }
}

function formatCurrency(value) {
  return `RM ${Number(value || 0).toFixed(2)}`;
}

function seedAccounts() {
  const defaults = [
    { email: 'pembeli@example.com', password: 'pembeli123', role: 'buyer' },
    { email: 'penjual@example.com', password: 'penjual123', role: 'seller' },
    ADMIN_ACCOUNT,
  ];
  let accounts = [];
  try {
    accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || [];
  } catch (err) {
    accounts = [];
  }

  if (!Array.isArray(accounts) || accounts.length === 0) {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(defaults));
    return;
  }

  const hasAdmin = accounts.some(acc => acc.email === ADMIN_ACCOUNT.email && acc.role === ADMIN_ACCOUNT.role);
  if (!hasAdmin) {
    accounts.push(ADMIN_ACCOUNT);
    saveAccounts(accounts);
  }
}

function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || [];
  } catch (err) {
    console.error('Gagal baca akaun', err);
    return [];
  }
}

function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY));
  } catch (err) {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem(AUTH_KEY);
  renderAuthState();
}

function isAdminUser(user) {
  return Boolean(user && user.role === 'admin');
}

function setActionsEnabled(enabled) {
  if (els.deleteSalesBtn) els.deleteSalesBtn.disabled = !enabled;
  if (els.deleteUsersBtn) els.deleteUsersBtn.disabled = !enabled;
  if (els.refreshUsersBtn) els.refreshUsersBtn.disabled = !enabled;
  if (els.refreshItemsBtn) els.refreshItemsBtn.disabled = !enabled;
}

function renderUserCounts(buyers, sellers) {
  const total = buyers.length + sellers.length;
  if (els.countBuyers) els.countBuyers.textContent = `${buyers.length}`;
  if (els.countSellers) els.countSellers.textContent = `${sellers.length}`;
  if (els.countTotalUsers) els.countTotalUsers.textContent = `${total}`;
}

function renderUserList(accounts) {
  if (!els.usersList) return;
  const buyers = accounts.filter(acc => acc.role === 'buyer');
  const sellers = accounts.filter(acc => acc.role === 'seller');
  renderUserCounts(buyers, sellers);

  const rows = accounts
    .filter(acc => acc.role === 'buyer' || acc.role === 'seller')
    .sort((a, b) => {
      if (a.role === b.role) return String(a.email).localeCompare(String(b.email));
      return a.role === 'buyer' ? -1 : 1;
    })
    .map(acc => {
      const roleLabel = getRoleLabel(acc.role);
      const emailAttr = encodeURIComponent(acc.email || '');
      const passwordText = acc.password ? String(acc.password) : '-';
      const roleText = t('Peranan: {role}', { role: roleLabel });
      const passwordLabel = t('Kata laluan: {password}', { password: passwordText });
      return `
        <div class="order-row">
          <div>
            <div class="item-name">${acc.email}</div>
            <div class="muted small">${roleText}</div>
            <div class="muted small">${passwordLabel}</div>
          </div>
          <div class="order-meta">
            <button class="btn small danger" data-action="delete-user" data-email="${emailAttr}" data-role="${acc.role}">${t('Padam')}</button>
          </div>
        </div>
      `;
    })
    .join('');

  if (!rows) {
    els.usersList.innerHTML = `<p class="muted">${t('Tiada pengguna pembeli atau penjual.')}</p>`;
    return;
  }
  els.usersList.innerHTML = rows;
}

function loadUsers() {
  const user = getCurrentUser();
  if (!isAdminUser(user)) {
    renderUserCounts([], []);
    if (els.usersList) {
      els.usersList.innerHTML = `<p class="muted">${t('Log masuk sebagai admin untuk melihat pengguna.')}</p>`;
    }
    return;
  }
  const accounts = getAccounts();
  renderUserList(accounts);
}

function renderProductCount(products) {
  if (els.countItems) els.countItems.textContent = `${products.length}`;
}

function renderProducts(products) {
  if (!els.itemsGrid) return;
  renderProductCount(products);

  if (!products.length) {
    els.itemsGrid.innerHTML = `<p class="muted">${t('Tiada item untuk dipaparkan.')}</p>`;
    if (els.itemsStatus) {
      els.itemsStatus.textContent = t('Tiada item untuk dipaparkan.');
    }
    return;
  }

  if (els.itemsStatus) {
    els.itemsStatus.textContent = '';
  }

  els.itemsGrid.innerHTML = products.map(product => {
    const imageUrl = normalizeDriveImageUrl(product.image_url) || 'https://via.placeholder.com/400x300';
    const priceVal = Number(product.price || 0);
    const stockVal = Number(product.stock ?? 0);
    const categoryLabel = String(product.category || '-').toUpperCase();
    const name = product.name || t('Item');
    const sellerEmail = product.seller_email || '-';
    const idAttr = encodeURIComponent(product.id || '');
    const nameAttr = encodeURIComponent(name);
    const categoryText = t('Kategori: {category}', { category: categoryLabel });
    const sellerText = t('Penjual: {seller}', { seller: sellerEmail });
    const stockText = t('Stok: {stock}', { stock: Number.isFinite(stockVal) ? stockVal : '-' });
    return `
      <div class="card">
        <img src="${imageUrl}" alt="${name}">
        <span class="pill">${categoryText}</span>
        <h3 class="title">${name}</h3>
        <div class="muted small">${sellerText}</div>
        <div class="price">${formatCurrency(priceVal)}</div>
        <div class="muted small">${stockText}</div>
        <button class="btn small danger" data-action="delete-item" data-id="${idAttr}" data-name="${nameAttr}">${t('Padam Item')}</button>
      </div>
    `;
  }).join('');
  els.itemsGrid.querySelectorAll('img').forEach((img) => {
    attachDriveImageFallback(img, img.getAttribute('src'));
  });
}

async function loadProducts() {
  const user = getCurrentUser();
  if (!isAdminUser(user)) {
    if (els.itemsGrid) {
      els.itemsGrid.innerHTML = `<p class="muted">${t('Log masuk sebagai admin untuk melihat item.')}</p>`;
    }
    if (els.itemsStatus) {
      els.itemsStatus.textContent = '';
    }
    renderProductCount([]);
    return;
  }

  if (els.itemsGrid) {
    els.itemsGrid.innerHTML = `<p class="muted">${t('Sedang memuatkan item...')}</p>`;
  }
  if (els.itemsStatus) {
    els.itemsStatus.textContent = t('Sedang memuatkan item...');
  }

  try {
    let snapshot;
    try {
      snapshot = await db.collection('products')
        .orderBy('created_at', 'desc')
        .get();
    } catch (err) {
      console.warn('Order by created_at gagal, fallback tanpa susunan', err);
      snapshot = await db.collection('products').get();
    }
    const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderProducts(products);
  } catch (err) {
    console.error('Gagal memuatkan item', err);
    if (els.itemsGrid) {
      els.itemsGrid.innerHTML = `<p class="muted">${t('Ralat memuatkan item.')}</p>`;
    }
    if (els.itemsStatus) {
      els.itemsStatus.textContent = t('Ralat memuatkan item. Cuba lagi.');
    }
  }
}

async function deleteCollectionDocs(collectionName) {
  const batchSize = 200;
  let deleted = 0;

  while (true) {
    const snapshot = await db.collection(collectionName).limit(batchSize).get();
    if (snapshot.empty) break;

    const batch = db.batch();
    snapshot.docs.forEach(doc => batch.delete(doc.ref));
    await batch.commit();
    deleted += snapshot.size;

    if (snapshot.size < batchSize) break;
  }

  return deleted;
}

async function updateCollectionDocs(collectionName, updates) {
  const batchSize = 200;
  let updated = 0;

  while (true) {
    const snapshot = await db.collection(collectionName).limit(batchSize).get();
    if (snapshot.empty) break;

    const batch = db.batch();
    snapshot.docs.forEach(doc => batch.update(doc.ref, updates));
    await batch.commit();
    updated += snapshot.size;

    if (snapshot.size < batchSize) break;
  }

  return updated;
}

async function handleDeleteSales() {
  const user = getCurrentUser();
  if (!isAdminUser(user)) {
    alert(t('Sila log masuk sebagai admin.'));
    return;
  }
  const confirmed = confirm(t('Padam semua rekod jualan (pesanan)? Tindakan ini tidak boleh diundur.'));
  if (!confirmed) return;

  if (els.salesDeleteStatus) {
    els.salesDeleteStatus.textContent = t('Sedang memadam rekod jualan...');
  }
  if (els.deleteSalesBtn) els.deleteSalesBtn.disabled = true;

  try {
    const deletedOrders = await deleteCollectionDocs('orders');
    if (els.salesDeleteStatus) {
      els.salesDeleteStatus.textContent = t('Berjaya padam {count} rekod pesanan.', { count: deletedOrders });
    }
  } catch (err) {
    console.error('Gagal padam rekod jualan', err);
    const errMsg = String(err?.message || t('Gagal memadam rekod jualan.'));
    try {
      const updatedOrders = await updateCollectionDocs('orders', {
        is_deleted: true,
        deleted_at: firebase.firestore.FieldValue.serverTimestamp(),
      });
      if (els.salesDeleteStatus) {
        els.salesDeleteStatus.textContent = t('Padam terus tidak dibenarkan. {count} rekod ditanda sebagai dipadam.', {
          count: updatedOrders,
        });
      }
    } catch (fallbackErr) {
      console.error('Gagal tandakan rekod jualan', fallbackErr);
      if (els.salesDeleteStatus) {
        els.salesDeleteStatus.textContent = `${errMsg} ${fallbackErr?.message ? `(${fallbackErr.message})` : ''}`.trim();
      }
    }
  } finally {
    if (els.deleteSalesBtn) els.deleteSalesBtn.disabled = false;
  }
}

function handleDeleteUser(email, role) {
  const user = getCurrentUser();
  if (!isAdminUser(user)) {
    alert(t('Sila log masuk sebagai admin.'));
    return;
  }
  if (!email || !role) return;
  if (role === 'admin') {
    alert(t('Akaun admin tidak boleh dipadam.'));
    return;
  }

  const roleLabel = getRoleLabel(role);
  const confirmed = confirm(t('Padam akaun {email} ({role})?', { email, role: roleLabel }));
  if (!confirmed) return;

  const accounts = getAccounts();
  const remaining = accounts.filter(acc => !(acc.email === email && acc.role === role));
  const removedCount = accounts.length - remaining.length;
  saveAccounts(remaining);

  if (els.usersDeleteStatus) {
    if (removedCount > 0) {
      els.usersDeleteStatus.textContent = t('Akaun {email} telah dipadam.', { email });
    } else {
      els.usersDeleteStatus.textContent = t('Akaun tidak dijumpai.');
    }
  }
  loadUsers();
}

function handleDeleteUsers() {
  const user = getCurrentUser();
  if (!isAdminUser(user)) {
    alert(t('Sila log masuk sebagai admin.'));
    return;
  }
  const confirmed = confirm(t('Padam semua akaun pembeli & penjual? Akaun admin kekal.'));
  if (!confirmed) return;

  const accounts = getAccounts();
  const remaining = accounts.filter(acc => acc.role !== 'buyer' && acc.role !== 'seller');
  const removedCount = accounts.length - remaining.length;
  saveAccounts(remaining);

  if (els.usersDeleteStatus) {
    els.usersDeleteStatus.textContent = t('Berjaya padam {count} akaun pengguna.', { count: removedCount });
  }
  loadUsers();
}

async function handleDeleteItem(itemId, itemName) {
  const user = getCurrentUser();
  if (!isAdminUser(user)) {
    alert(t('Sila log masuk sebagai admin.'));
    return;
  }
  if (!itemId) return;
  const label = itemName
    ? t('item "{name}"', { name: itemName })
    : t('item ini');
  const confirmed = confirm(t('Padam {label}?', { label }));
  if (!confirmed) return;

  if (els.itemsStatus) {
    els.itemsStatus.textContent = t('Sedang memadam item...');
  }

  try {
    await db.collection('products').doc(itemId).delete();
    if (els.itemsStatus) {
      els.itemsStatus.textContent = t('Item berjaya dipadam.');
    }
    loadProducts();
  } catch (err) {
    console.error('Gagal padam item', err);
    if (els.itemsStatus) {
      els.itemsStatus.textContent = t('Gagal memadam item. Cuba lagi.');
    }
  }
}

function renderAuthState() {
  const user = getCurrentUser();
  if (!els.authStatus) return;

  if (isAdminUser(user)) {
    els.authStatus.textContent = t('Status: Log masuk sebagai {email} ({role})', {
      email: user.email,
      role: getRoleLabel(user.role),
    });
    if (els.logoutBtn) els.logoutBtn.style.display = 'inline-flex';
    setActionsEnabled(true);
    loadUsers();
    loadProducts();
    return;
  }

  if (user) {
    els.authStatus.textContent = t('Status: {email} ({role}) - akses admin diperlukan.', {
      email: user.email,
      role: getRoleLabel(user.role),
    });
    if (els.logoutBtn) els.logoutBtn.style.display = 'inline-flex';
  } else {
    els.authStatus.textContent = t('Status: belum log masuk');
    if (els.logoutBtn) els.logoutBtn.style.display = 'none';
  }
  setActionsEnabled(false);
  loadUsers();
  loadProducts();
}

function bindEvents() {
  if (els.logoutBtn) {
    els.logoutBtn.addEventListener('click', () => {
      clearSession();
      alert(t('Anda telah log keluar.'));
    });
  }
  if (els.deleteSalesBtn) {
    els.deleteSalesBtn.addEventListener('click', handleDeleteSales);
  }
  if (els.deleteUsersBtn) {
    els.deleteUsersBtn.addEventListener('click', handleDeleteUsers);
  }
  if (els.refreshUsersBtn) {
    els.refreshUsersBtn.addEventListener('click', loadUsers);
  }
  if (els.refreshItemsBtn) {
    els.refreshItemsBtn.addEventListener('click', loadProducts);
  }
  if (els.usersList) {
    els.usersList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="delete-user"]');
      if (!btn) return;
      const email = decodeURIComponent(btn.getAttribute('data-email') || '');
      const role = btn.getAttribute('data-role') || '';
      handleDeleteUser(email, role);
    });
  }
  if (els.itemsGrid) {
    els.itemsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="delete-item"]');
      if (!btn) return;
      const itemId = decodeURIComponent(btn.getAttribute('data-id') || '');
      const itemName = decodeURIComponent(btn.getAttribute('data-name') || '');
      handleDeleteItem(itemId, itemName);
    });
  }

  window.addEventListener('kvpm:lang-change', (event) => {
    const nextLang = event?.detail?.lang;
    if (nextLang && nextLang === lastLang) return;
    lastLang = nextLang || lastLang;
    renderAuthState();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setFooterYear();
  seedAccounts();
  renderAuthState();
  bindEvents();
});
