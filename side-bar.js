
const sidebar = document.querySelector('.sidebar');
const toggleBtn = document.querySelector('.sidebar-toggle');

toggleBtn.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});
const menuLinks = document.querySelectorAll('.menu-link');
menuLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    menuLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const themeText = document.querySelector('.theme-text');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeIcon.className = isDark
    ? 'theme-icon bi bi-sun-fill'
    : 'theme-icon bi bi-moon-fill';
  themeText.textContent = isDark ? 'Light Mode' : 'Dark Mode';
});
const searchInput = document.querySelector('.search-form input');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  menuLinks.forEach(link => {
    const label = link.querySelector('.menu-label').textContent.toLowerCase();
    link.parentElement.style.display = label.includes(query) ? 'block' : 'none';
  });
});
const hamburger = document.querySelector('.hamburger');
const sidebarClose = document.querySelector('.sidebar-close');
const overlay = document.querySelector('.overlay');

function openMobileSidebar() {
  sidebar.classList.add('mobile-open');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileSidebar() {
  sidebar.classList.remove('mobile-open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMobileSidebar);
sidebarClose.addEventListener('click', closeMobileSidebar);
overlay.addEventListener('click', closeMobileSidebar);