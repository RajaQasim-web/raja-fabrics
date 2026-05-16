/**
 * RAJA — Premium Indian Clothing Brand
 * Main JavaScript
 */

/* ============================================================
   NAVBAR SCROLL EFFECT
   ============================================================ */
(function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load in case page is already scrolled
})();

/* ============================================================
   HAMBURGER MENU TOGGLE
   ============================================================ */
(function initHamburger() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenu  = document.getElementById('closeMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeMenuFn() {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', openMenu);
  if (closeMenu) closeMenu.addEventListener('click', closeMenuFn);

  // Close when a nav link is clicked
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenuFn);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenuFn();
    }
  });
})();

/* ============================================================
   CART COUNTER & TOAST
   ============================================================ */
var cartCount = 0;

function addToCart(btn) {
  cartCount++;

  // Update all cart count badges
  var badges = document.querySelectorAll('.cart-count');
  badges.forEach(function (badge) {
    badge.textContent = cartCount;
  });

  // Animate the button
  if (btn) {
    var originalText = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.style.background = 'var(--gold)';
    btn.style.color = 'var(--navy)';
    btn.disabled = true;

    setTimeout(function () {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
    }, 1500);
  }

  showToast('Item added to cart ✓');
}

function showToast(message) {
  var toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  // Clear any existing timeout
  if (showToast._timer) clearTimeout(showToast._timer);

  showToast._timer = setTimeout(function () {
    toast.classList.remove('show');
  }, 3000);
}

/* ============================================================
   NEWSLETTER SUBSCRIBE
   ============================================================ */
function subscribeNewsletter(event) {
  event.preventDefault();
  var form  = event.target;
  var input = form.querySelector('input[type="email"]');
  var email = input ? input.value.trim() : '';

  if (!email) return;

  // Simulate async submission
  var btn = form.querySelector('button[type="submit"]');
  if (btn) {
    btn.textContent = 'Subscribing…';
    btn.disabled = true;
  }

  setTimeout(function () {
    alert('RAJA Circle میں خوش آمدید! 🎉\n\nYou\'ll receive exclusive updates at:\n' + email);
    form.reset();
    if (btn) {
      btn.textContent = 'Subscribe';
      btn.disabled = false;
    }
  }, 800);
}

/* ============================================================
   CONTACT FORM SUBMIT
   ============================================================ */
function submitContact(event) {
  event.preventDefault();
  var form = event.target;
  var inputs = form.querySelectorAll('input, textarea');
  var data = {};

  inputs.forEach(function (el) {
    if (el.placeholder) data[el.placeholder] = el.value;
  });

  var btn = form.querySelector('button[type="submit"]');
  if (btn) {
    btn.textContent = 'Sending…';
    btn.disabled = true;
  }

  setTimeout(function () {
    alert('Shukriya! شکریہ 🙏\n\nOur team in Islamabad will get back to you within 24 hours.');
    form.reset();
    if (btn) {
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }
  }, 900);
}

/* ============================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================================ */
(function initSmoothScroll() {
  document.addEventListener('click', function (e) {
    var target = e.target.closest('a[href^="#"]');
    if (!target) return;

    var hash = target.getAttribute('href');
    if (hash === '#') return;

    var destination = document.querySelector(hash);
    if (!destination) return;

    e.preventDefault();

    var navbarHeight = document.getElementById('navbar')
      ? document.getElementById('navbar').offsetHeight
      : 0;

    var top = destination.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({ top: top, behavior: 'smooth' });
  });
})();

/* ============================================================
   INTERSECTION OBSERVER — FADE-IN ON SCROLL
   ============================================================ */
(function initFadeIn() {
  // Elements to animate
  var selectors = [
    '.collection-card',
    '.about-content',
    '.about-visual',
    '.look-item',
    '.feature-item',
    '.testimonial-card',
    '.newsletter-content',
    '.contact-info',
    '.contact-form',
    '.section-header',
    '.stat',
  ];

  var elements = document.querySelectorAll(selectors.join(', '));

  // Add fade-in class to all targets
  elements.forEach(function (el) {
    el.classList.add('fade-in');
  });

  if (!('IntersectionObserver' in window)) {
    // Fallback: just show everything
    elements.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach(function (el) { observer.observe(el); });
})();
