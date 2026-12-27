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
    if (metaTheme && themeColors[name]) {
      var retroOn = root.getAttribute('data-style') === 'retro';
      metaTheme.setAttribute('content', retroOn ? ({ wrth: '#110c04', arcade: '#06100a', classic: '#1222a8', vault: '#c9c3b0' })[name] : themeColors[name]);
    }
    if (save) {
      try { localStorage.setItem('np-colorway', name); } catch (e) {}
    }
  }
  setColorway(root.getAttribute('data-colorway') || 'wrth', false);
  swatches.forEach(function (s) {
    s.addEventListener('click', function () { setColorway(s.dataset.set, true); });
  });

  /* ---------- Retro / modern style toggle ---------- */
  var FONT_URL = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap';
  var retroThemeColors = { wrth: '#110c04', arcade: '#06100a', classic: '#1222a8', vault: '#c9c3b0' };
  var modeBtn = document.querySelector('.mode-toggle');
  var modeLabel = modeBtn && modeBtn.querySelector('.mode-toggle__label');
  var boot = document.querySelector('.boot');
  var bootText = boot && boot.querySelector('.boot__text');
  var bootTimers = [];

  function isRetro() { return root.getAttribute('data-style') === 'retro'; }

  function loadRetroFonts() {
    if (document.getElementById('retro-fonts')) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.id = 'retro-fonts';
    link.href = FONT_URL;
    document.head.appendChild(link);
  }

  function syncThemeColor() {
    if (!metaTheme) return;
    var c = root.getAttribute('data-colorway') || 'wrth';
    metaTheme.setAttribute('content', (isRetro() ? retroThemeColors : themeColors)[c] || '#f5f0e6');
  }

  function applyStyle(retro, save) {
    if (retro) { loadRetroFonts(); root.setAttribute('data-style', 'retro'); }
    else root.removeAttribute('data-style');
    if (modeBtn) {
      modeBtn.setAttribute('aria-pressed', String(retro));
      modeBtn.setAttribute('aria-label', retro ? 'Switch to modern look' : 'Switch to retro computer look');
    }
    if (modeLabel) modeLabel.textContent = retro ? 'Modern' : 'Retro';
    syncThemeColor();
    if (save) { try { localStorage.setItem('np-style', retro ? 'retro' : 'modern'); } catch (e) {} }
  }

  function clearBoot() {
    bootTimers.forEach(clearTimeout);
    bootTimers = [];
    if (!boot) return;
    boot.className = 'boot';
    if (bootText) bootText.textContent = '';
  }
  function later(fn, ms) { bootTimers.push(setTimeout(fn, ms)); }
  function finishBoot() {
    if (!boot || !boot.classList.contains('is-on')) return;
    bootTimers.forEach(clearTimeout);
    bootTimers = [];
    boot.classList.remove('is-booting', 'is-off');
    boot.classList.add('is-leaving');
    later(clearBoot, 280);
  }

  var bootLines = [
    'NP-BIOS v4.0  (C) PEDRAZA SYSTEMS',
    '',
    'CPU   : FULL STACK ENGINEER ........ OK',
    'RAM   : 4+ YEARS EXPERIENCE ........ OK',
    'DRIVES: REACT  TS  NODE  PY  GO .... OK',
    '',
    'C:\\> RUN PORTFOLIO.EXE',
    '[##########] 100%'
  ];

  function bootUp() {
    applyStyle(true, true);
    if (reduceMotion || !boot) return;
    clearBoot();
    boot.classList.add('is-on', 'is-booting');
    var step = 95;
    bootLines.forEach(function (line, i) {
      later(function () { bootText.textContent += line + '\n'; }, 380 + i * step);
    });
    later(finishBoot, 380 + bootLines.length * step + 320);
  }

  function shutDown() {
    if (reduceMotion || !boot) { applyStyle(false, true); return; }
    clearBoot();
    boot.classList.add('is-on', 'is-off');
    later(function () {
      applyStyle(false, true);
      boot.classList.remove('is-off');
      boot.classList.add('is-leaving');
      later(clearBoot, 280);
    }, 600);
  }

  applyStyle(isRetro(), false);
  if (modeBtn) {
    modeBtn.addEventListener('click', function () {
      if (isRetro()) shutDown(); else bootUp();
    });
  }
  if (boot) {
    boot.addEventListener('click', finishBoot);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && boot.classList.contains('is-booting')) finishBoot();
    });
  }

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

  /* ---------- Footer minigame: the button that runs away ---------- */
  var dodgeBtn = document.querySelector('.dodge');
  var dodgeCount = document.querySelector('.dodge__count');
  var footerEl = dodgeBtn && dodgeBtn.closest('.footer');
  if (dodgeBtn && footerEl && finePointer) {
    var misses = 0;
    var tired = false;
    var pos = { x: 0, y: 0 };
    var pending = null;
    var lastMove = 0;
    var taunts = ['Nope', 'Too slow', 'Missed', 'Almost', 'Try again', 'Whoosh'];

    function placeHome() {
      var fw = footerEl.clientWidth, fh = footerEl.clientHeight;
      pos.x = Math.max(8, fw - dodgeBtn.offsetWidth - 32);
      pos.y = Math.max(8, (fh - dodgeBtn.offsetHeight) / 2);
      dodgeBtn.style.setProperty('--dx', pos.x + 'px'); dodgeBtn.style.setProperty('--dy', pos.y + 'px');
    }

    function jump(px, py) {
      var fw = footerEl.clientWidth, fh = footerEl.clientHeight;
      var bw = dodgeBtn.offsetWidth, bh = dodgeBtn.offsetHeight;
      var nx, ny, tries = 0;
      do {
        nx = 8 + Math.random() * Math.max(1, fw - bw - 16);
        ny = 8 + Math.random() * Math.max(1, fh - bh - 16);
        tries++;
      } while (tries < 12 && Math.hypot(nx + bw / 2 - px, ny + bh / 2 - py) < 180);
      pos.x = nx; pos.y = ny;
      dodgeBtn.style.setProperty('--dx', nx + 'px'); dodgeBtn.style.setProperty('--dy', ny + 'px');
      misses++;
      dodgeBtn.textContent = taunts[misses % taunts.length];
      if (dodgeCount) dodgeCount.textContent = 'Misses: ' + misses;
      if (misses >= 15) {
        tired = true;
        dodgeBtn.textContent = 'OK fine…';
        if (dodgeCount) dodgeCount.textContent = 'Misses: ' + misses + ' · it gave up';
      }
    }

    footerEl.addEventListener('pointermove', function (e) {
      if (tired || pending) return;
      pending = requestAnimationFrame(function () {
        pending = null;
        var r = footerEl.getBoundingClientRect();
        var px = e.clientX - r.left, py = e.clientY - r.top;
        var cx = pos.x + dodgeBtn.offsetWidth / 2, cy = pos.y + dodgeBtn.offsetHeight / 2;
        var near = Math.abs(px - cx) < dodgeBtn.offsetWidth / 2 + 34 && Math.abs(py - cy) < dodgeBtn.offsetHeight / 2 + 26;
        var now = performance.now();
        if (near && now - lastMove > 90) { lastMove = now; jump(px, py); }
      });
    });

    dodgeBtn.addEventListener('click', function () {
      showToast(tired ? 'You win · +1UP' : 'Whoa, you actually got it · +1UP');
      misses = 0; tired = false;
      dodgeBtn.textContent = 'Click me';
      if (dodgeCount) dodgeCount.textContent = '';
      placeHome();
    });

    placeHome();
    window.addEventListener('resize', function () { if (!tired) placeHome(); });
  }

  /* ---------- Footer year ---------- */
  var year = document.querySelector('.js-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
