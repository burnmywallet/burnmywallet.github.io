/* BURNMYWALLET — the small progressive layer.
   Theme choice, mobile menu, work filter, reveal on scroll, TOC spy, contact form.
   Everything here is an enhancement: the site reads and works without it. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE = 'burnmywallet-theme';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- theme ---------------------------------------------------------- */
  var dots = Array.prototype.slice.call(document.querySelectorAll('[data-theme-set]'));

  function paint(theme) {
    root.setAttribute('data-theme', theme);
    dots.forEach(function (dot) {
      dot.setAttribute('aria-pressed', String(dot.getAttribute('data-theme-set') === theme));
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var dark = theme === 'midnight' || theme === 'obsidian';
      meta.setAttribute('content', dark ? '#08090c' : '#f5f6f8');
    }
  }

  function setTheme(theme) {
    paint(theme);
    try { localStorage.setItem(STORE, theme); } catch (e) {}
  }

  if (dots.length) {
    paint(root.getAttribute('data-theme') || 'midnight');
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var theme = dot.getAttribute('data-theme-set');
        if (!reduce && document.startViewTransition) {
          document.startViewTransition(function () { setTheme(theme); });
        } else {
          setTheme(theme);
        }
      });
    });
  }

  /* ---- mobile menu ---------------------------------------------------- */
  var toggle = document.querySelector('.nav-toggle');
  var head = document.querySelector('.site-head');

  function closeMenu() {
    if (!head) return;
    head.removeAttribute('data-nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle && head) {
    toggle.addEventListener('click', function () {
      var open = head.hasAttribute('data-nav-open');
      if (open) {
        closeMenu();
      } else {
        head.setAttribute('data-nav-open', '');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', function (event) {
      if (!head.contains(event.target)) closeMenu();
    });
    Array.prototype.forEach.call(head.querySelectorAll('.nav a'), function (link) {
      link.addEventListener('click', function () { closeMenu(); });
    });
    window.addEventListener('pageshow', function () { closeMenu(); });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* ---- work filter ---------------------------------------------------- */
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-platform]'));
  var empty = document.getElementById('work-empty');

  function applyFilter(id) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = id === 'all' || card.getAttribute('data-platform') === id;
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (empty) empty.hidden = shown !== 0;
    filters.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter') === id));
    });
  }

  if (filters.length) {
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });
    applyFilter('all');
  }

  /* ---- reveal on scroll ----------------------------------------------- */
  var reveal = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  reveal.forEach(function (el, i) { el.style.setProperty('--i', String(i % 6)); });

  if (reveal.length && !reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- table of contents ---------------------------------------------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var targets = tocLinks.map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    }).filter(Boolean);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    targets.forEach(function (t) { spy.observe(t); });
  }

  /* ---- contact form: hand the message to the mail app ------------------ */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var to = form.getAttribute('data-email') || '';
      var subject = form.getAttribute('data-subject') || 'Project';
      var name = (form.elements.name && form.elements.name.value) || '';
      var email = (form.elements.email && form.elements.email.value) || '';
      var message = (form.elements.message && form.elements.message.value) || '';
      var body = message + '\n\n' + name + (email ? ' · ' + email : '');
      window.location.href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
    });
  }
})();
