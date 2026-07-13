(function () {
  "use strict";

  // Theme toggle, persisted in localStorage (initial value set inline in <head>)
  var toggle = document.getElementById('theme-toggle');
  toggle.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scrollspy: highlight the nav link for the section in view
  var navLinks = document.querySelectorAll('.side-nav .nav-link');
  var sections = document.querySelectorAll('main section[id]');

  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-15% 0px -75% 0px' });

  sections.forEach(function (s) { spy.observe(s); });

  // Reveal sections as they enter the viewport
  if (!reducedMotion) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(function (el) { reveal.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  // Mouse-following background spotlight (skipped for touch/reduced-motion)
  if (!reducedMotion && window.matchMedia('(hover: hover)').matches) {
    var spotlight = document.querySelector('.spotlight');
    window.addEventListener('mousemove', function (e) {
      spotlight.style.setProperty('--mx', e.clientX + 'px');
      spotlight.style.setProperty('--my', e.clientY + 'px');
    }, { passive: true });
  }
})();
