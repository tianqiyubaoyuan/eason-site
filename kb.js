// 根据 articles.js 渲染：首页下拉菜单 + 知识库侧边栏/正文
(function () {
  const ARTICLES = window.ARTICLES || [];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // 分类（按出现顺序）
  const cats = [];
  ARTICLES.forEach(function (a) {
    if (cats.indexOf(a.cat) === -1) cats.push(a.cat);
  });
  function itemsOf(cat) {
    return ARTICLES.filter(function (a) { return a.cat === cat; });
  }

  // 1) 首页「知识库」下拉菜单
  const dropdown = document.getElementById('kbDropdown');
  if (dropdown) {
    dropdown.innerHTML = cats.map(function (cat) {
      const items = itemsOf(cat).map(function (a) {
        return '<a href="knowledge.html#' + a.id + '">' + esc(a.nav) + '</a>';
      }).join('');
      return '<div class="dropdown-col"><div class="dropdown-title">' + esc(cat) + '</div>' + items + '</div>';
    }).join('');
  }

  // 2) 知识库页：侧边栏 + 正文
  const sidebar = document.getElementById('kbSidebar');
  const main = document.getElementById('kbMain');
  if (sidebar && main) {
    sidebar.innerHTML = cats.map(function (cat) {
      const items = itemsOf(cat).map(function (a) {
        return '<a href="#' + a.id + '">' + esc(a.nav) + '</a>';
      }).join('');
      return '<div class="kb-cat"><h3>' + esc(cat) + '</h3>' + items + '</div>';
    }).join('');

    cats.forEach(function (cat) {
      const h = document.createElement('h2');
      h.className = 'kb-section-title';
      h.textContent = cat;
      main.appendChild(h);

      itemsOf(cat).forEach(function (a) {
        const details = document.createElement('details');
        details.className = 'kb-article';
        details.id = a.id;
        details.innerHTML =
          '<summary><span class="kb-title">' + esc(a.title) + '</span>' +
          '<span class="kb-head-meta"><span class="kb-meta">⏱ ' + esc(a.time) + '</span>' +
          '<span class="chevron">▾</span></span></summary>' +
          '<div class="kb-body"><p>加载中…</p></div>';
        main.appendChild(details);

        fetch(a.file)
          .then(function (r) { return r.text(); })
          .then(function (md) {
            const body = details.querySelector('.kb-body');
            if (body) body.innerHTML = marked.parse(md);
          })
          .catch(function () {
            const body = details.querySelector('.kb-body');
            if (body) body.innerHTML = '<p>文章加载失败，请检查文件是否存在。</p>';
          });
      });
    });

    // 锚点跳转时自动展开对应文章
    function openFromHash() {
      const hash = window.location.hash;
      if (!hash) return;
      const el = document.querySelector(hash);
      if (el && el.classList.contains('kb-article')) el.open = true;
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
  }
})();
