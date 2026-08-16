// 登录（Supabase 认证）+ 汇率换算门控
(function () {
  if (!window.supabase) {
    console.error('Supabase SDK 未加载，请检查网络或 CDN');
    return;
  }

  const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const authArea = document.getElementById('authArea');
  const authModal = document.getElementById('authModal');
  const modalClose = document.getElementById('modalClose');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const converterLocked = document.getElementById('converterLocked');
  const converterPanel = document.getElementById('converterPanel');

  function openModal() {
    authModal.hidden = false;
    loginError.textContent = '';
  }

  function closeModal() {
    authModal.hidden = true;
  }

  function renderAuth(user) {
    if (user) {
      authArea.innerHTML =
        '<span class="auth-user">👤 ' + user.email + '</span>' +
        '<button class="button ghost" id="logoutBtn">退出</button>';
      document.getElementById('logoutBtn').addEventListener('click', function () {
        supabase.auth.signOut();
      });
      converterLocked.hidden = true;
      converterPanel.hidden = false;
    } else {
      authArea.innerHTML = '<button class="button auth-btn" id="authBtn">登录</button>';
      document.getElementById('authBtn').addEventListener('click', openModal);
      converterLocked.hidden = false;
      converterPanel.hidden = true;
    }
  }

  modalClose.addEventListener('click', closeModal);
  document.getElementById('gateLoginBtn').addEventListener('click', openModal);

  loginForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    loginError.textContent = '';
    const email = loginForm.email.value.trim();
    const password = loginForm.password.value;
    const { error } = await supabase.auth.signInWithPassword({ email: email, password: password });
    if (error) {
      loginError.textContent = error.message;
    } else {
      closeModal();
    }
  });

  // 汇率换算（参考汇率，1 单位 = 多少人民币）
  const RATES = { CNY: 1, USD: 7.0511, EUR: 7.6523, GBP: 8.9124 };
  document.getElementById('convBtn').addEventListener('click', function () {
    const amount = parseFloat(document.getElementById('convAmount').value);
    const from = document.getElementById('convFrom').value;
    const to = document.getElementById('convTo').value;
    if (isNaN(amount) || amount < 0) {
      document.getElementById('convResult').textContent = '请输入有效金额';
      return;
    }
    const result = (amount * RATES[from]) / RATES[to];
    document.getElementById('convResult').textContent = result.toFixed(2) + ' ' + to;
  });

  supabase.auth.onAuthStateChange(function (_event, session) {
    renderAuth(session ? session.user : null);
  });

  supabase.auth.getUser().then(function (result) {
    renderAuth(result.data.user);
  });
})();
