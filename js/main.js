/* Nassir Pedraza Cespedes · portfolio interactions
   Vanilla JS, no dependencies. Uses IntersectionObserver (no scroll listeners)
   and only animates transform/opacity. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Colorway switcher ---------- */
  var swatches = document.querySelectorAll('.swatch');
  var themeColors = { wrth: '#f5f0e6', arcade: '#f1e5cf', classic: '#f2efe7', vault: '#121413' };
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function setColorway(name, save) {
    root.setAttribute('data-colorway', name);
    swatches.forEach(function (s) {
      s.setAttribute('aria-pressed', String(s.dataset.set === name));
    });
    if (metaTheme && themeColors[name]) metaTheme.setAttribute('content', themeColors[name]);
    if (save) {
      try { localStorage.setItem('np-colorway', name); } catch (e) {}
    }
  }
  setColorway(root.getAttribute('data-colorway') || 'wrth', false);
  swatches.forEach(function (s) {
    s.addEventListener('click', function () { setColorway(s.dataset.set, true); });
  });

  /* ---------- Split hero name into letters for hover bounce ---------- */
  document.querySelectorAll('.js-letters').forEach(function (el) {
    var text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    Array.prototype.forEach.call(text, function (ch) {
      var span = document.createElement('span');
      span.className = 'char';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = ch;
      el.appendChild(span);
    });
  });

  /* Drop the entrance class once it has played so hover/tilt transforms work */
  document.querySelectorAll('.enter').forEach(function (el) {
    el.addEventListener('animationend', function () { el.classList.remove('enter'); }, { once: true });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal], .quest');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealIO.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Active nav link + sticky border ---------- */
  var navLinks = document.querySelectorAll('.nav__links a');
  var nav = document.querySelector('.nav');
  if ('IntersectionObserver' in window) {
    var sectionIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['work', 'experience', 'skills', 'contact'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionIO.observe(el);
    });

    var hero = document.querySelector('.hero');
    if (hero && nav) {
      new IntersectionObserver(function (entries) {
        nav.classList.toggle('is-stuck', !entries[0].isIntersecting);
      }, { rootMargin: '-80px 0px 0px 0px', threshold: 0.6 }).observe(hero);
    }
  }

  /* ---------- Pointer tilt (desktop only) ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.tilt').forEach(function (el) {
      var frame = null;
      var max = el.classList.contains('polaroid') ? 8 : 6;
      el.addEventListener('pointermove', function (e) {
        var rect = el.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(function () {
          el.classList.add('is-tilting');
          el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
          el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
        });
      });
      el.addEventListener('pointerleave', function () {
        if (frame) cancelAnimationFrame(frame);
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Project card flip (tap / keyboard) ---------- */
  document.querySelectorAll('.pcard').forEach(function (card) {
    var btn = card.querySelector('.pcard__flip');
    function toggle() {
      var flipped = card.classList.toggle('is-flipped');
      if (btn) btn.setAttribute('aria-pressed', String(flipped));
    }
    if (btn) btn.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
    // On touch screens, tapping anywhere on the card (except a link) flips it
    if (!finePointer) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a, button')) return;
        toggle();
      });
    }
  });

  /* ---------- Copy email ---------- */
  var toast = document.querySelector('.toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2200);
  }
  document.querySelectorAll('.js-copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.dataset.copy;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(function () {
          showToast('Email copied · 1UP');
        }, function () { showToast(value); });
      } else {
        showToast(value);
      }
    });
  });

  /* ---------- Footer year ---------- */
  var year = document.querySelector('.js-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
