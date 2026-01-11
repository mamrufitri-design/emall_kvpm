const AUTH_KEY = 'kvpm_session';
const ACCOUNTS_KEY = 'kvpm_accounts';
const ADMIN_ACCOUNT = { email: 'adminkvpm', password: 'kvpmmall@123', role: 'admin' };

let loginMode = 'login'; // or register
let loginRole = 'buyer'; // or seller
let lastLang = null;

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

const els = {
  year: document.getElementById('year'),
  loginTab: document.getElementById('loginTab'),
  registerTab: document.getElementById('registerTab'),
  roleBuyer: document.getElementById('roleBuyer'),
  roleSeller: document.getElementById('roleSeller'),
  roleAdmin: document.getElementById('roleAdmin'),
  loginEmail: document.getElementById('loginEmail'),
  loginPassword: document.getElementById('loginPassword'),
  loginSubmit: document.getElementById('loginSubmit'),
  loginStatus: document.getElementById('loginStatus'),
  loginToDashboard: document.getElementById('loginToDashboard'),
  loginLogout: document.getElementById('loginLogout'),
  loginRoleBadge: document.getElementById('loginRoleBadge'),
  loginTitle: document.getElementById('loginTitle'),
};

function setFooterYear() {
  if (els.year) {
    els.year.textContent = new Date().getFullYear();
  }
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

function setCurrentUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  renderState();
}

function clearSession() {
  localStorage.removeItem(AUTH_KEY);
  renderState();
}

function renderState() {
  const user = getCurrentUser();
  if (!els.loginStatus) return;
  if (user) {
    els.loginStatus.textContent = t('Status: Log masuk sebagai {email} ({role})', {
      email: user.email,
      role: getRoleLabel(user.role),
    });
    if (els.loginSubmit) els.loginSubmit.disabled = false;
    if (els.loginPassword) els.loginPassword.value = '';
    if (els.loginEmail) els.loginEmail.value = user.email;
    if (els.loginToDashboard) {
      els.loginToDashboard.style.display = 'inline-flex';
      if (user.role === 'admin') {
        els.loginToDashboard.textContent = t('Ke Dashboard Admin');
      } else if (user.role === 'seller') {
        els.loginToDashboard.textContent = t('Ke Dashboard Penjual');
      } else {
        els.loginToDashboard.textContent = t('Ke Kedai Pembeli');
      }
    }
    if (els.loginLogout) els.loginLogout.style.display = 'inline-flex';
    setRole(user.role);
  } else {
    els.loginStatus.textContent = t('Status: belum log masuk');
    if (els.loginSubmit) els.loginSubmit.disabled = false;
    if (els.loginToDashboard) els.loginToDashboard.style.display = 'none';
    if (els.loginLogout) els.loginLogout.style.display = 'none';
  }
}

function getRoleLabel(role) {
  if (role === 'admin') return t('Admin');
  if (role === 'seller') return t('Penjual');
  return t('Pembeli');
}

function setRole(role) {
  loginRole = role;
  if (els.roleBuyer) els.roleBuyer.classList.toggle('active', role === 'buyer');
  if (els.roleSeller) els.roleSeller.classList.toggle('active', role === 'seller');
  if (els.roleAdmin) els.roleAdmin.classList.toggle('active', role === 'admin');
  if (els.loginRoleBadge) {
    els.loginRoleBadge.textContent = getRoleLabel(role);
  }
  if (els.loginTitle) {
    if (role === 'admin') {
      els.loginTitle.textContent = t('Log masuk Admin KVPM Mall');
    } else if (role === 'seller') {
      els.loginTitle.textContent = t('Log masuk Dashboard Penjual');
    } else {
      els.loginTitle.textContent = t('Log masuk KVPM Mall');
    }
  }
  if (els.registerTab) {
    els.registerTab.style.display = role === 'admin' ? 'none' : '';
  }
  if (role === 'admin' && loginMode === 'register') {
    setMode('login');
  }
}

function setMode(mode) {
  const effectiveMode = loginRole === 'admin' && mode === 'register' ? 'login' : mode;
  loginMode = effectiveMode;
  if (els.loginTab) els.loginTab.classList.toggle('active', effectiveMode === 'login');
  if (els.registerTab) els.registerTab.classList.toggle('active', effectiveMode === 'register');
  if (els.loginSubmit) {
    els.loginSubmit.textContent = effectiveMode === 'login'
      ? t('Log Masuk')
      : t('Daftar & Log Masuk');
  }
}

function redirectToRole(role) {
  if (role === 'admin') {
    location.href = 'admin.html';
  } else if (role === 'seller') {
    location.href = 'seller.html';
  } else {
    location.href = 'buyer.html';
  }
}

function handleSubmit() {
  seedAccounts();
  const email = (els.loginEmail?.value || '').trim().toLowerCase();
  const password = els.loginPassword?.value || '';
  if (!email || !password) {
    alert(t('Isi emel dan kata laluan.'));
    return;
  }
  const accounts = getAccounts();
  if (loginMode === 'register') {
    if (loginRole === 'admin') {
      alert(t('Akaun admin tidak boleh didaftar. Sila log masuk sahaja.'));
      setMode('login');
      return;
    }
    const existingSameRole = accounts.find(acc => acc.email === email && acc.role === loginRole);
    if (existingSameRole) {
      alert(t('Emel sudah wujud untuk peranan ini. Sila log masuk.'));
      setMode('login');
      return;
    }
    accounts.push({ email, password, role: loginRole });
    saveAccounts(accounts);
    alert(t('Pendaftaran berjaya. Anda kini log masuk.'));
    setCurrentUser({ email, role: loginRole });
    redirectToRole(loginRole);
  } else {
    const account = accounts.find(acc => acc.email === email && acc.role === loginRole);
    if (!account || account.password !== password) {
      alert(t('Emel/kata laluan salah atau peranan tidak sepadan.'));
      return;
    }
    setCurrentUser({ email, role: loginRole });
    alert(t('Log masuk berjaya.'));
    redirectToRole(loginRole);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setFooterYear();
  seedAccounts();
  setRole('buyer');
  setMode('login');
  renderState();

  if (els.loginTab) {
    els.loginTab.addEventListener('click', () => setMode('login'));
  }
  if (els.registerTab) {
    els.registerTab.addEventListener('click', () => setMode('register'));
  }
  if (els.roleBuyer) {
    els.roleBuyer.addEventListener('click', () => setRole('buyer'));
  }
  if (els.roleSeller) {
    els.roleSeller.addEventListener('click', () => setRole('seller'));
  }
  if (els.roleAdmin) {
    els.roleAdmin.addEventListener('click', () => setRole('admin'));
  }
  if (els.loginSubmit) {
    els.loginSubmit.addEventListener('click', handleSubmit);
  }
  if (els.loginToDashboard) {
    els.loginToDashboard.addEventListener('click', () => {
      const user = getCurrentUser();
      if (user) redirectToRole(user.role);
    });
  }
  if (els.loginLogout) {
    els.loginLogout.addEventListener('click', () => {
      clearSession();
      alert(t('Anda telah log keluar.'));
    });
  }

  window.addEventListener('kvpm:lang-change', (event) => {
    const nextLang = event?.detail?.lang;
    if (nextLang && nextLang === lastLang) return;
    lastLang = nextLang || lastLang;
    setRole(loginRole);
    setMode(loginMode);
    renderState();
  });
});
