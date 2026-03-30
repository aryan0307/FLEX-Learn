
// DOM Elements
const header = document.getElementById('header');
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const overlay = document.getElementById('overlay');
const themeToggle = document.getElementById('themeToggle');
const bannerContainer = document.getElementById('bannerContainer');
const bannerDots = document.getElementById('bannerDots');
const prevBannerBtn = document.getElementById('prevBanner');
const nextBannerBtn = document.getElementById('nextBanner');

const bbb=document.getElementById('botton');
// Theme Toggle
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = localStorage.getItem('theme');
const bott=document.getElementById('botton')
if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
  document.body.classList.add('dark');
  bbb.style.color="white";
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  
  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    bbb.style.color="white";
  } else {
    localStorage.setItem('theme', 'light');
    bbb.style.color="black";
  }
});

// Sidebar Toggle
sidebarToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
  bbb.textContent = sidebar.classList.contains('open') ? "×" : "☰";
});
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';

  bbb.textContent = "☰";
});
// Header Scroll Effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Banner Slider
const banners = document.querySelectorAll('.banner');
const dots = document.querySelectorAll('.dot');
let currentBannerIndex = 0;
let bannerInterval;

function showBanner(index) {
  // Hide all banners and remove active class from dots
  banners.forEach(banner => {
    banner.classList.remove('active');
  });
  
  dots.forEach(dot => {
    dot.classList.remove('active');
  });
  
  // Show current banner and activate current dot
  banners[index].classList.add('active');
  dots[index].classList.add('active');
  
  // Update transform position
  bannerContainer.style.transform = `translateX(-${index * (100 / banners.length)}%)`;
}

function nextBanner() {
  currentBannerIndex = (currentBannerIndex + 1) % banners.length;
  showBanner(currentBannerIndex);
}

function prevBanner() {
  currentBannerIndex = (currentBannerIndex - 1 + banners.length) % banners.length;
  showBanner(currentBannerIndex);
}

// Initialize banner slider
showBanner(currentBannerIndex);

// Start automatic rotation
function startBannerInterval() {
  bannerInterval = setInterval(nextBanner, 5000);
}

startBannerInterval();

// Banner Controls
nextBannerBtn.addEventListener('click', () => {
  clearInterval(bannerInterval);
  nextBanner();
  startBannerInterval();
});

prevBannerBtn.addEventListener('click', () => {
  clearInterval(bannerInterval);
  prevBanner();
  startBannerInterval();
});

// Banner Dots Click
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    clearInterval(bannerInterval);
    currentBannerIndex = index;
    showBanner(currentBannerIndex);
    startBannerInterval();
  });
});

// Course Card Hover Effects
const courseCards = document.querySelectorAll('.course-card');

courseCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const bookmarkBtn = card.querySelector('.bookmark-button');
    if (bookmarkBtn) {
      bookmarkBtn.style.opacity = '1';
      bookmarkBtn.style.transform = 'translateY(0)';
    }
  });
  
  card.addEventListener('mouseleave', () => {
    const bookmarkBtn = card.querySelector('.bookmark-button');
    if (bookmarkBtn) {
      bookmarkBtn.style.opacity = '0';
      bookmarkBtn.style.transform = 'translateY(10px)';
    }
  });
});

// Add animations to elements when they come into view
const animateFadeIn = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
};

const fadeObserver = new IntersectionObserver(animateFadeIn, {
  root: null,
  threshold: 0.1,
  rootMargin: '0px'
});

// Select elements to animate
const animateElements = document.querySelectorAll('.role-card, .section-header, .course-card');

// Set initial styles and observe
animateElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObserver.observe(el);
});

// For accessibility
document.querySelectorAll('button, a').forEach(element => {
  if (!element.getAttribute('aria-label') && !element.textContent.trim()) {
    const parent = element.closest('[aria-label]');
    if (parent) {
      element.setAttribute('aria-label', parent.getAttribute('aria-label'));
    }
  }
});

// Update copyright year
document.querySelector('.footer-bottom p').textContent = 
  `© ${new Date().getFullYear()} FlexLearn. All rights reserved.`;
