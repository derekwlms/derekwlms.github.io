document.addEventListener('DOMContentLoaded', () => {
  "use strict";

  // --- Dynamic Year ---
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  // --- Theme Toggle (Unified Desktop & Mobile) ---
  const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
  const themeToggleMobile = document.getElementById('theme-toggle-mobile');
  const htmlElement = document.documentElement;

  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

  // Apply initial theme
  htmlElement.setAttribute('data-theme', initialTheme);
  updateThemeIcons(initialTheme);

  if (themeToggleDesktop) {
    themeToggleDesktop.addEventListener('click', toggleTheme);
  }
  if (themeToggleMobile) {
    themeToggleMobile.addEventListener('click', toggleTheme);
  }

  function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcons(newTheme);
  }

  function updateThemeIcons(theme) {
    const iconClass = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    if (themeToggleDesktop) {
      const icon = themeToggleDesktop.querySelector('i');
      if (icon) icon.className = iconClass;
    }
    if (themeToggleMobile) {
      const icon = themeToggleMobile.querySelector('i');
      if (icon) icon.className = iconClass;
    }
  }

  // --- Mobile Navigation Drawer Menu ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const scrollTriggers = document.querySelectorAll('.js-scroll-trigger');

  if (menuToggle && mobileMenu) {
    const toggleIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle('open');
      if (mobileMenu.classList.contains('open')) {
        toggleIcon.className = 'fas fa-times';
      } else {
        toggleIcon.className = 'fas fa-bars';
      }
    });

    // Close mobile menu clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        mobileMenu.classList.remove('open');
        toggleIcon.className = 'fas fa-bars';
      }
    });
  }

  // --- Intelligent Dual Smooth Scrolling & Mobile Drawer Closing ---
  const scrollContainer = document.getElementById('scroll-container');

  scrollTriggers.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      // Close mobile drawer on navigation
      if (mobileMenu) {
        mobileMenu.classList.remove('open');
        if (menuToggle) {
          const toggleIcon = menuToggle.querySelector('i');
          if (toggleIcon) toggleIcon.className = 'fas fa-bars';
        }
      }

      if (targetElement) {
        if (window.innerWidth >= 992 && scrollContainer) {
          // On Desktop, scroll the scroll container pane
          const offsetTop = targetElement.offsetTop;
          scrollContainer.scrollTo({
            top: offsetTop - 10,
            behavior: 'smooth'
          });
        } else {
          // On Mobile, scroll the window
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // --- Dual Scroll-to-Top Button ---
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    const checkScrollPosition = () => {
      const isWindowScrolled = window.scrollY > 300;
      const isContainerScrolled = scrollContainer ? scrollContainer.scrollTop > 300 : false;
      
      if (isWindowScrolled || isContainerScrolled) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', checkScrollPosition);
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', checkScrollPosition);
    }

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      if (scrollContainer) {
        scrollContainer.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }
    });
  }

  // --- Scroll Spy (Highlight active section) ---
  const sections = document.querySelectorAll('section[id]');
  
  const observerOptions = {
    root: null, // observe in viewport
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        scrollTriggers.forEach(link => {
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

  // Default active highlight for top section when at the very top
  const handleScrollTopActive = () => {
    const isWindowTop = window.scrollY < 50;
    const isContainerTop = scrollContainer ? scrollContainer.scrollTop < 50 : false;

    if (isWindowTop || isContainerTop) {
      scrollTriggers.forEach((link, idx) => {
        // First four links represent sections (About, Skills, Experience, Education)
        const isFirstFour = idx === 0 || idx === 4; // desktop first or mobile first
        if (link.getAttribute('href') === '#about') {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  };

  window.addEventListener('scroll', handleScrollTopActive);
  if (scrollContainer) {
    scrollContainer.addEventListener('scroll', handleScrollTopActive);
  }

});
