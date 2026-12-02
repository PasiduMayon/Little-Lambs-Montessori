/* =====================================================================
   LITTLE LAMBS MONTESSORI – SCRIPT
   Mobile menu, gallery filter, photo viewer and WhatsApp message form.
   You normally do not need to edit this file.
   (The WhatsApp number for the contact form is set in index.html,
    on the <form id="wa-form"> tag, in data-wa-number.)
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- highlight current section in menu ---------- */
  var links = [].slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.classList.remove('active'); });
          map[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
  }

  /* ---------- gallery filter ---------- */
  var items = [].slice.call(document.querySelectorAll('.g-item'));
  var filters = [].slice.call(document.querySelectorAll('.filter'));
  function applyFilter(cat) {
    items.forEach(function (it) {
      it.hidden = !(cat === 'all' || it.dataset.cat === cat);
    });
    filters.forEach(function (f) {
      f.setAttribute('aria-pressed', String(f.dataset.filter === cat));
    });
  }
  filters.forEach(function (f) {
    f.addEventListener('click', function () { applyFilter(f.dataset.filter); });
  });
  // "Life at Little Lambs" cards jump to the gallery with the right filter
  [].slice.call(document.querySelectorAll('[data-filter-link]')).forEach(function (a) {
    a.addEventListener('click', function () { applyFilter(a.dataset.filterLink); });
  });

  /* ---------- photo viewer (lightbox) ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var current = -1;
  var lastFocus = null;

  function visibleItems() { return items.filter(function (it) { return !it.hidden; }); }
  function show(i) {
    var list = visibleItems();
    if (!list.length) return;
    current = (i + list.length) % list.length;
    var img = list[current].querySelector('img');
    lbImg.src = list[current].getAttribute('href');
    lbImg.alt = img ? img.alt : '';
    lbCap.textContent = img ? img.alt : '';
  }
  function openLb(item) {
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    show(visibleItems().indexOf(item));
    lb.querySelector('.lb-close').focus();
  }
  function closeLb() {
    lb.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  items.forEach(function (it) {
    it.addEventListener('click', function (e) { e.preventDefault(); openLb(it); });
  });
  if (lb) {
    lb.querySelector('.lb-close').addEventListener('click', closeLb);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
    // swipe on phones
    var startX = null;
    lb.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* ---------- WhatsApp message form ---------- */
  var form = document.getElementById('wa-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var number = form.dataset.waNumber;           // set in index.html
      var name = form.elements.name.value.trim();
      var age = form.elements.age.value.trim();
      var msg = form.elements.message.value.trim();
      var text = 'Hello Little Lambs Montessori! My name is ' + name + '.';
      if (age) text += " My child's age: " + age + '.';
      if (msg) text += ' ' + msg;
      window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
