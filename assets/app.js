/* BURNMYWALLET — small progressive layer: theme choice, work filter, reveal, contact form. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE = 'burnmywallet-theme';

  /* ---- theme ---- */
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

  if (dots.length) {
    paint(root.getAttribute('data-theme') || 'midnight');
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var theme = dot.getAttribute('data-theme-set');
        paint(theme);
        try { localStorage.setItem(STORE, theme); } catch (e) {}
      });
    });
  }

  /* ---- work filter ---- */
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

  /* ---- reveal on scroll ---- */
  var reveal = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reveal.length && !reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- toc highlight ---- */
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
    }, { rootMargin: '-20% 0px -70% 0px' });
    targets.forEach(function (t) { spy.observe(t); });
  }

  /* ---- contact form: open the mail app with the message ready ---- */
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
