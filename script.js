const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const headerNav = document.getElementById('headerNav');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
let lastFocusedElement = null;

// Header scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 100) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
  lastScroll = currentScroll;
}, { passive: true });

// Hamburger menu
hamburger.addEventListener('click', () => {
  const isOpen = headerNav.classList.toggle('header__nav--open');
  hamburger.classList.toggle('header__hamburger--active');
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
  if (isOpen) {
    lastFocusedElement = document.activeElement;
    setTimeout(() => {
      const firstLink = headerNav.querySelector('.header__link');
      if (firstLink) firstLink.focus();
    }, 100);
  } else {
    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }
});

// Close menu on link click
headerNav.querySelectorAll('.header__link').forEach(link => {
  link.addEventListener('click', () => {
    headerNav.classList.remove('header__nav--open');
    hamburger.classList.remove('header__hamburger--active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close menu on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && headerNav.classList.contains('header__nav--open')) {
    headerNav.classList.remove('header__nav--open');
    hamburger.classList.remove('header__hamburger--active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }
});

// Lightbox
document.querySelectorAll('.js-lightbox-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const fullSrc = trigger.getAttribute('data-full');
    const img = trigger.querySelector('img');
    const alt = img ? img.getAttribute('alt') : '';
    lightboxImage.setAttribute('src', fullSrc);
    lightboxImage.setAttribute('alt', alt);
    lightbox.classList.add('lightbox--open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lastFocusedElement = document.activeElement;
    setTimeout(() => {
      lightboxClose.focus();
    }, 100);
  });
});

function closeLightbox() {
  lightbox.classList.remove('lightbox--open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('lightbox--open')) {
    closeLightbox();
  }
});

// Scroll animations
const sections = document.querySelectorAll('.section');
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -100px 0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('section--visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

sections.forEach(section => {
  observer.observe(section);
});