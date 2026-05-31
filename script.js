const navLinks = document.querySelectorAll('.site-nav a');
const scrollButton = document.querySelector('.button');

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
navLinks.forEach(link => {
  const hrefPage = link.getAttribute('href').split('/').pop();
  if (hrefPage === currentPage || (currentPage === '' && hrefPage === 'index.html')) {
    link.classList.add('active');
  }
});

if (scrollButton) {
  scrollButton.addEventListener('click', (event) => {
    const href = scrollButton.getAttribute('href');
    if (href && href.startsWith('#')) {
      event.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
}
