document.addEventListener('DOMContentLoaded', () => {
  "use strict";

  // --- Dynamic Year ---
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  // --- Mobile Navigation Menu ---
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const scrollTriggers = document.querySelectorAll('.js-scroll-trigger');

  if (menuToggle && navMenu) {
    const toggleIcon = menuToggle.querySelector('i');
    
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
      if (navMenu.classList.contains('open')) {
        toggleIcon.className = 'fas fa-times';
      } else {
        toggleIcon.className = 'fas fa-bars';
      }
    });

    // Close mobile menu when clicking a link
    scrollTriggers.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        toggleIcon.className = 'fas fa-bars';
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('open');
        toggleIcon.className = 'fas fa-bars';
      }
    });
  }

  // --- Theme Toggle (Dark/Light Mode) ---
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  if (themeToggle) {
    const toggleIcon = themeToggle.querySelector('i');

    // Retrieve previous choice or system setting
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

    // Apply theme
    htmlElement.setAttribute('data-theme', initialTheme);
    updateThemeIcon(initialTheme);

    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
      if (theme === 'dark') {
        toggleIcon.className = 'fas fa-sun';
      } else {
        toggleIcon.className = 'fas fa-moon';
      }
    }
  }

  // --- Scroll to Top Button ---
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- Scroll Spy (Intersection Observer) ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the main viewport area
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update nav links active class
        navLinks.forEach(link => {
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));

  // If page is at absolute top, highlight first item
  window.addEventListener('scroll', () => {
    if (window.scrollY < 50) {
      navLinks.forEach((link, idx) => {
        if (idx === 0) link.classList.add('active');
        else link.classList.remove('active');
      });
    }
  });

});
