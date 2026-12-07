(function () {
  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Only one video plays at a time
  var videos = document.querySelectorAll('video');
  videos.forEach(function (v) {
    v.addEventListener('play', function () {
      videos.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });

  // Lightbox
  var lb = document.getElementById('lightbox');
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery__item'));
  if (!lb || !links.length) return;
  var img = lb.querySelector('img');
  var idx = 0, lastFocus;

  function show(i) {
    idx = (i + links.length) % links.length;
    img.src = links[idx].getAttribute('href');
    img.alt = links[idx].querySelector('img').alt;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lightbox__close').focus();
  }
  function close() {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(i); });
  });
  lb.querySelector('.lightbox__close').addEventListener('click', close);
  lb.querySelector('.lightbox__prev').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('.lightbox__next').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // Swipe on mobile
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();

// Hero loop: plays only on screen, pauses on hover/focus, honours reduced motion,
// never interrupts a project video the visitor started, and has a visible pause button.
(function () {
  var fig = document.querySelector('[data-loop]');
  if (!fig) return;
  var video = fig.querySelector('video');
  var btn = fig.querySelector('[data-loop-toggle]');
  if (!video || !btn) return;
  var s = { seen: false, hover: false, focus: false, held: window.matchMedia('(prefers-reduced-motion: reduce)').matches };

  function otherPlaying() {
    return Array.prototype.some.call(document.querySelectorAll('video'), function (v) {
      return v !== video && !v.paused && !v.ended;
    });
  }
  function sync() {
    var run = s.seen && !s.hover && !s.focus && !s.held && !otherPlaying();
    fig.classList.toggle('is-running', run);
    if (run) { var p = video.play(); if (p && p.catch) p.catch(function () {}); } else { video.pause(); }
    btn.textContent = s.held ? 'Play' : 'Pause';
    btn.setAttribute('aria-pressed', s.held ? 'true' : 'false');
  }
  btn.addEventListener('click', function () { s.held = !s.held; sync(); });
  [['pointerenter', 'hover', true], ['pointerleave', 'hover', false], ['focusin', 'focus', true], ['focusout', 'focus', false]].forEach(function (t) {
    fig.addEventListener(t[0], function () { s[t[1]] = t[2]; sync(); });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { s.seen = e[0].isIntersecting; sync(); }).observe(fig);
  } else { s.seen = true; sync(); }
})();
