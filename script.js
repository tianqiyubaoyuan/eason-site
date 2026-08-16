// 吸顶导航：滚动后加阴影
const navbar = document.querySelector('.site-navbar');
if (navbar) {
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// 知识库：点击标题展开 / 收起文章
document.querySelectorAll('.kb-article').forEach((article) => {
  const title = article.querySelector('h3');
  if (title) {
    title.addEventListener('click', () => article.classList.toggle('open'));
  }
});

// 通过锚点跳转时自动展开对应文章
function openArticleFromHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const target = document.querySelector(hash);
  if (target && target.classList.contains('kb-article')) {
    target.classList.add('open');
  }
}
window.addEventListener('hashchange', openArticleFromHash);
openArticleFromHash();
