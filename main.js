// ===== NAVBAR INJECTION =====
function getNavHTML() {
  const page = window.location.pathname.replace('/', '').replace('.html', '') || 'index';
  const links = [
    { href: '/', label: 'Home', id: 'index' },
    { href: '/about', label: 'About', id: 'about' },
    { href: '/services', label: 'Services', id: 'services' },
    { href: '/blog', label: 'Blog', id: 'blog' },
    { href: '/contact', label: 'Contact', id: 'contact' },
  ];
  return `
  <nav class="navbar">
    <div class="nav-container">
      <a href="/" class="nav-logo">Dev<span>Pro</span></a>

      <!-- DESKTOP MENU (hidden on mobile) -->
      <ul class="nav-links" id="desktopNav">
        ${links.map(l => `<li><a href="${l.href}" class="${l.id === page ? 'active' : ''}">${l.label}</a></li>`).join('')}
      </ul>
      <div class="nav-auth" id="desktopNavAuth">
        <a href="/login" class="btn btn-outline btn-sm">Login</a>
        <a href="/register" class="btn btn-primary btn-sm">Register</a>
      </div>

      <!-- HAMBURGER (visible on mobile only) -->
      <button class="hamburger" id="hamburgerBtn" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>

    <!-- MOBILE DROPDOWN MENU (hidden by default) -->
    <div class="mobile-menu" id="mobileMenu">
      <ul class="mobile-nav-links">
        ${links.map(l => `<li><a href="${l.href}" class="${l.id === page ? 'active' : ''}">${l.label}</a></li>`).join('')}
      </ul>
      <div class="mobile-nav-auth" id="mobileNavAuth">
        <a href="/login" class="btn btn-outline btn-sm">Login</a>
        <a href="/register" class="btn btn-primary btn-sm">Register</a>
      </div>
    </div>
  </nav>`;
}

function getFooterHTML() {
  return `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <h3>Dev<span>Pro</span></h3>
        <p>Building modern web solutions for the future. Professional, reliable, and innovative.</p>
        <div class="social-links">
          <a href="#" title="GitHub">🐙</a>
          <a href="#" title="Twitter">🐦</a>
          <a href="#" title="LinkedIn">💼</a>
          <a href="#" title="Instagram">📷</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/blog">Blog</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="/services">Web Design</a></li>
          <li><a href="/services">Development</a></li>
          <li><a href="/services">SEO Optimization</a></li>
          <li><a href="/services">Consulting</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="/contact">📧 hello@devpro.com</a></li>
          <li><a href="/contact">📞 +1 (555) 000-0000</a></li>
          <li><a href="/contact">📍 Bangalore, India</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 DevPro. All rights reserved.</p>
      <p>Built with Node.js + Express + SQLite</p>
    </div>
  </footer>`;
}

function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('hamburgerBtn');
  menu.classList.toggle('open');
  btn.classList.toggle('active');
}

// Close mobile menu when a link is clicked
document.addEventListener('click', function(e) {
  if (e.target.closest('.mobile-nav-links a')) {
    document.getElementById('mobileMenu')?.classList.remove('open');
    document.getElementById('hamburgerBtn')?.classList.remove('active');
  }
  // Close if clicked outside navbar
  if (!e.target.closest('.navbar')) {
    document.getElementById('mobileMenu')?.classList.remove('open');
    document.getElementById('hamburgerBtn')?.classList.remove('active');
  }
});

// Inject nav & footer
document.addEventListener('DOMContentLoaded', async () => {
  const navEl = document.getElementById('navbar');
  const footerEl = document.getElementById('footer');
  if (navEl) navEl.outerHTML = getNavHTML();
  if (footerEl) footerEl.outerHTML = getFooterHTML();

  // Attach hamburger click after nav is injected
  document.getElementById('hamburgerBtn')?.addEventListener('click', toggleMenu);

  // Check session & update auth buttons
  try {
    const res = await fetch('/api/session');
    const data = await res.json();
    if (data.user) {
      updateAuthUI(data.user);
    }
  } catch(e) {}
});

function updateAuthUI(user) {
  const desktopAuth = document.getElementById('desktopNavAuth');
  const mobileAuth = document.getElementById('mobileNavAuth');
  let html = `<span style="font-size:0.85rem;color:var(--text-light);white-space:nowrap;">Hi, ${user.name.split(' ')[0]}</span>`;
  if (user.role === 'admin') html += `<a href="/admin" class="btn btn-outline btn-sm">Admin</a>`;
  html += `<a href="/dashboard" class="btn btn-outline btn-sm">Dashboard</a>`;
  html += `<button onclick="logout()" class="btn btn-primary btn-sm">Logout</button>`;
  if (desktopAuth) desktopAuth.innerHTML = html;
  if (mobileAuth) mobileAuth.innerHTML = html;
}

async function logout() {
  await fetch('/api/logout', { method: 'POST' });
  window.location.href = '/';
}

// ===== FORM VALIDATION HELPERS =====
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(fieldId, msg) {
  const field = document.getElementById(fieldId);
  const errEl = document.getElementById(fieldId + 'Error');
  if (field) field.classList.add('error');
  if (errEl) { errEl.textContent = msg; errEl.classList.add('show'); }
}

function clearError(fieldId) {
  const field = document.getElementById(fieldId);
  const errEl = document.getElementById(fieldId + 'Error');
  if (field) field.classList.remove('error');
  if (errEl) errEl.classList.remove('show');
}

function showAlert(id, type, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = `alert alert-${type} show`;
  el.textContent = msg;
  setTimeout(() => el.classList.remove('show'), 4000);
}

// ===== FAQ TOGGLE =====
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

// ===== SLIDER =====
function initSlider(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const slides = container.querySelectorAll('.slide');
  const dotsContainer = container.nextElementSibling;
  let current = 0;
  const slidesEl = container.querySelector('.slides');

  // Create dots
  if (dotsContainer && dotsContainer.classList.contains('slider-controls')) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
      dot.onclick = () => goTo(i);
      dotsContainer.appendChild(dot);
    });
  }

  function goTo(n) {
    current = (n + slides.length) % slides.length;
    slidesEl.style.transform = `translateX(-${current * 100}%)`;
    container.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  container.querySelector('.prev')?.addEventListener('click', () => goTo(current - 1));
  container.querySelector('.next')?.addEventListener('click', () => goTo(current + 1));
  setInterval(() => goTo(current + 1), 4000);
}

// ===== MODAL =====
function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});
