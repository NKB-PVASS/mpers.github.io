/* =========================================================
   РЦШ ПВАСС — приложение: i18n, карта, рендер, интерактив
   ========================================================= */
(function () {
'use strict';

/* ---------- состояние и словарь ---------- */
var LANGS   = ['kz', 'ru', 'en'];
var lang    = 'ru';
try { var s = localStorage.getItem('rcsh-lang'); if (s && window.I18N[s]) lang = s; } catch (e) {}
/* ?lang=kz|ru|en — приоритет над сохранённым выбором (удобно для шаринга) */
try {
  var q = new URLSearchParams(location.search).get('lang');
  if (q && window.I18N[q]) lang = q;
} catch (e) {}

function t(key) {
  var d = window.I18N[lang];
  if (d && d[key] != null) return d[key];
  if (window.I18N.ru && window.I18N.ru[key] != null) return window.I18N.ru[key];
  return key;
}
var $  = function (sel, root) { return (root || document).querySelector(sel); };
var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

/* ---------- обратный индекс маркер -> филиал ---------- */
var MK2BR = {};
window.BRANCHES.forEach(function (b) { b.mk.forEach(function (m) { MK2BR[m] = b.id; }); });

/* =========================================================
   1. РЕНДЕР ДИНАМИЧЕСКИХ БЛОКОВ
   ========================================================= */
function el(tag, cls, html) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}
function esc(s) { return String(s).replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>'); }

/* --- hero-meta --- */
function renderHeroMeta() {
  var box = $('#hero-meta'); box.innerHTML = '';
  window.LISTS.hero.forEach(function (k) {
    box.appendChild(el('div', null,
      '<b>' + t('hero.' + k + 'v') + '</b><small>' + t('hero.' + k) + '</small>'));
  });
}

/* --- карточки «О нас» --- */
function renderAboutCards() {
  var box = $('#about-cards'); box.innerHTML = '';
  window.LISTS.about.forEach(function (k, i) {
    box.appendChild(el('div', 'card',
      '<span class="num">' + (i + 1) + '</span><div><h4>' + t('about.' + k + 't') +
      '</h4><p>' + t('about.' + k + 'd') + '</p></div>'));
  });
}

/* --- цифры масштаба --- */
function renderAboutStats() {
  var box = $('#about-stats'); box.innerHTML = '';
  window.LISTS.stats.forEach(function (k) {
    box.appendChild(el('div', 'stat',
      '<b>' + t('about.' + k + 'v') + '</b><span>' + t('about.' + k) + '</span>'));
  });
}

/* --- услуги --- */
function renderServices() {
  var box = $('#services-list'); box.innerHTML = '';
  window.LISTS.services.forEach(function (k, i) {
    box.appendChild(el('div', 'card',
      '<span class="num">' + (i + 1) + '</span><div><h4>' + t('services.' + k + 't') +
      '</h4><p>' + t('services.' + k + 'd') + '</p></div>'));
  });
}

/* --- филиалы: группы по отраслям --- */
function renderBranches() {
  var box = $('#branch-groups'); box.innerHTML = '';
  window.LISTS.groups.forEach(function (g) {
    var list = window.BRANCHES.filter(function (b) { return b.kind === g; });
    if (!list.length) return;
    var grp = el('div', 'branch-group', '<h4>' + t('branches.g.' + g) + '</h4>');
    list.forEach(function (b) {
      var name = t('b.' + b.id), city = t('b.' + b.id + '.c');
      var row = el('div', 'branch-row');
      row.dataset.branch = b.id;
      row.innerHTML =
        '<div><b>' + esc(name) + '</b><small>' + esc(t('b.' + b.id + '.a')) + '</small></div>' +
        '<div class="br-ct"><span>' + esc(city) + '</span>' +
        '<span><a href="tel:' + b.tel.replace(/[^+\d]/g, '') + '">' + esc(b.tel) + '</a></span>' +
        '<span><a href="mailto:' + b.email + '">' + esc(b.email) + '</a></span></div>';
      grp.appendChild(row);
    });
    box.appendChild(grp);
  });
}

/* --- оснащение --- */
function renderGear() {
  var box = $('#gear-list'); box.innerHTML = '';
  window.LISTS.gear.forEach(function (k, i) {
    var n = ('0' + (i + 1));
    box.appendChild(el('div', 'item',
      '<img class="ph" src="media/gear' + (i + 1) + '.jpg" alt="" width="900" height="506"' +
      ' loading="lazy" decoding="async">' +
      '<span class="num">' + n + '</span><h4>' + t('gear.' + k + 't') +
      '</h4><p>' + t('gear.' + k + 'd') + '</p>'));
  });
}

/* --- достижения --- */
function renderResults() {
  var box = $('#results-list'); box.innerHTML = '';
  window.LISTS.results.forEach(function (k) {
    box.appendChild(el('div', 'stat',
      '<strong>' + t('results.' + k + 't') + '</strong><span>' + t('results.' + k + 'd') + '</span>'));
  });
}

/* --- стена логотипов --- */
function renderLogos() {
  var box = $('#logo-wall'); if (box.dataset.done) return;
  window.LOGOS.forEach(function (l) {
    var c = el('div', 'cell');
    c.innerHTML = '<img src="logos/png/' + l[0] + '" alt="' + esc(l[1]) +
                  '" title="' + esc(l[1]) + '" loading="lazy">';
    box.appendChild(c);
  });
  box.dataset.done = '1';
}

/* --- документы --- */
function renderDocs() {
  var box = $('#docs-grid'); box.innerHTML = '';
  window.DOCS.forEach(function (d) {
    var f = el('figure', 'doc');
    f.dataset.img = d.img;
    f.tabIndex = 0;
    f.innerHTML = '<div class="ph"><img src="' + d.img + '" alt="' + esc(t(d.key)) +
                  '" loading="lazy"></div><figcaption class="cap">' + esc(t(d.key)) + '</figcaption>';
    box.appendChild(f);
  });
}

/* --- новости --- */
function renderNews() {
  var box = $('#news-grid'); box.innerHTML = '';
  window.NEWS.forEach(function (n) {
    box.appendChild(el('article', 'news-card',
      '<div class="ph"><img src="' + n.img + '" alt="" loading="lazy"></div>' +
      '<div class="body"><div class="news-meta"><span class="tag">' + esc(t(n.tag)) +
      '</span><time>' + esc(t(n.d)) + '</time></div>' +
      '<h4>' + esc(t(n.t)) + '</h4><p>' + esc(t(n.x)) + '</p>' +
      '<span class="more">' + esc(t('news.read')) + ' →</span></div>'));
  });
}

/* --- контакты ЦА --- */
function renderContacts() {
  var box = $('#contact-grid'); box.innerHTML = '';
  window.LISTS.contacts.forEach(function (k, i) {
    var v = t('contacts.' + k + 'v'), p = t('contacts.' + k + 'p');
    var isTel = i === 0, isMail = i === 2 || i === 3;
    var inner = '<div class="label">' + esc(t('contacts.' + k + 'l')) + '</div>';
    inner += isTel  ? '<b><a href="tel:+77272670105">' + esc(v) + '</a></b>'
           : isMail ? '<b><a href="mailto:' + esc(v) + '">' + esc(v) + '</a></b>'
           : '<b>' + esc(v) + '</b>';
    inner += '<p>' + esc(p) + '</p>';
    box.appendChild(el('div', 'contact', inner));
  });
}

/* =========================================================
   2. КАРТА КАЗАХСТАНА
   ========================================================= */
var SVGNS = 'http://www.w3.org/2000/svg';
var mapSvg = $('#kzmap'), mapTip = $('#map-tip');

function buildMap() {
  var m = window.KZ_MAP;
  if (!mapSvg || !m) return;
  mapSvg.setAttribute('viewBox', '-1 -1 ' + (m.w + 3.4) + ' ' + (m.h + 2));
  mapSvg.innerHTML = '';

  m.paths.forEach(function (d) {
    var p = document.createElementNS(SVGNS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('class', 'land');
    mapSvg.appendChild(p);
  });

  m.markers.forEach(function (mk) {
    var bid = MK2BR[mk.id];
    if (!bid) return;
    var g = document.createElementNS(SVGNS, 'g');
    g.setAttribute('class', 'mk mk-' + mk.kind);
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.dataset.mk = mk.id;
    g.dataset.branch = bid;
    g.setAttribute('aria-label', t('b.' + bid) + ' — ' + t('b.' + bid + '.c'));

    var title = document.createElementNS(SVGNS, 'title');
    title.textContent = t('b.' + bid) + ' — ' + t('b.' + bid + '.c');
    g.appendChild(title);

    var ring = document.createElementNS(SVGNS, 'circle');
    ring.setAttribute('class', 'ring');
    ring.setAttribute('cx', mk.x); ring.setAttribute('cy', mk.y);
    ring.setAttribute('r', '0.52');
    g.appendChild(ring);

    var core = document.createElementNS(SVGNS, 'circle');
    core.setAttribute('class', 'core');
    core.setAttribute('cx', mk.x); core.setAttribute('cy', mk.y);
    core.setAttribute('r', '0.30');
    g.appendChild(core);

    var city = t('b.' + bid + '.c');
    /* подписи, конфликтующие с соседними маркерами, выравниваем влево */
    var LEFT = { akm:1, skf:1 };
    var toLeft = !!LEFT[mk.id];
    var txt = document.createElementNS(SVGNS, 'text');
    txt.setAttribute('class', 'city');
    txt.setAttribute('x', mk.x + (toLeft ? -0.72 : 0.72));
    txt.setAttribute('y', mk.y + 0.17);
    txt.setAttribute('text-anchor', toLeft ? 'end' : 'start');
    txt.textContent = city;
    g.appendChild(txt);

    mapSvg.appendChild(g);
  });
  bindMarkers();
}

/* тултип + подсветка */
function tipHTML(bid) {
  var b = window.BRANCHES.filter(function (x) { return x.id === bid; })[0];
  return '<b>' + esc(t('b.' + bid)) + ' — ' + esc(t('b.' + bid + '.c')) + '</b>' +
         '<span>' + esc(t('b.' + bid + '.a')) + '</span>' +
         '<span>' + esc(t('branches.phone')) + ': ' + esc(b.tel) + '</span>' +
         '<a href="mailto:' + b.email + '">' + esc(b.email) + '</a>';
}

function showTip(g) {
  if (!mapTip) return;
  var bid = g.dataset.branch;
  var mk = window.KZ_MAP.markers.filter(function (m) { return m.id === g.dataset.mk; })[0];
  if (!mk) return;
  var m = window.KZ_MAP;
  var sr = mapSvg.getBoundingClientRect();
  var br = mapTip.parentElement.getBoundingClientRect();
  var vbX = -1, vbY = -1, vbW = m.w + 3.4, vbH = m.h + 2;
  var px = sr.left - br.left + (mk.x - vbX) / vbW * sr.width;
  var py = sr.top  - br.top  + (mk.y - vbY) / vbH * sr.height;
  mapTip.innerHTML = tipHTML(bid);
  mapTip.style.left = px + 'px';
  mapTip.style.top  = py + 'px';
  mapTip.classList.add('show');
  /* клиппинг по фактическим габаритам: тултип не выходит за блок карты */
  var pr = mapTip.parentElement.getBoundingClientRect();
  var tr = mapTip.getBoundingClientRect();
  var dx = 0, dy = 0;
  if (tr.left < pr.left + 6) dx = pr.left + 6 - tr.left;
  else if (tr.right > pr.right - 6) dx = pr.right - 6 - tr.right;
  if (tr.top < pr.top + 6) dy = pr.top + 6 - tr.top;
  else if (tr.bottom > pr.bottom - 6) dy = pr.bottom - 6 - tr.bottom;
  if (dx) mapTip.style.left = (px + dx) + 'px';
  if (dy) mapTip.style.top = (py + dy) + 'px';
}
function hideTip() { if (mapTip) mapTip.classList.remove('show'); }

/* скрывать тултип при изменении размера блока (в т.ч. поворот/ресайз окна) */
if (window.ResizeObserver && mapTip && mapTip.parentElement) {
  new ResizeObserver(hideTip).observe(mapTip.parentElement);
}

function highlight(bid) {
  $$('.branch-row.hl').forEach(function (r) { r.classList.remove('hl'); });
  var row = $('.branch-row[data-branch="' + bid + '"]');
  if (row) {
    row.classList.add('hl');
    setTimeout(function () { row.classList.remove('hl'); }, 3200);
  }
}

function bindMarkers() {
  $$('.kzmap .mk').forEach(function (g) {
    g.addEventListener('mouseenter', function () { showTip(g); });
    g.addEventListener('mouseleave', hideTip);
    g.addEventListener('focus', function () { showTip(g); });
    g.addEventListener('blur', hideTip);
    g.addEventListener('click', function () { highlight(g.dataset.branch); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); highlight(g.dataset.branch); }
    });
  });
}

/* =========================================================
   3. ПРИМЕНЕНИЕ ЯЗЫКА
   ========================================================= */
function applyLang(next) {
  if (!window.I18N[next]) return;
  lang = next;
  try { localStorage.setItem('rcsh-lang', lang); } catch (e) {}

  document.documentElement.lang = t('html.lang');
  document.title = t('meta.title');
  var md = $('meta[name="description"]'); if (md) md.setAttribute('content', t('meta.desc'));
  var ot = $('meta[property="og:title"]'); if (ot) ot.setAttribute('content', t('meta.title'));
  var od = $('meta[property="og:description"]'); if (od) od.setAttribute('content', t('meta.desc'));

  $$('[data-i18n]').forEach(function (n) {
    var v = t(n.dataset.i18n); if (v != null) n.textContent = v;
  });
  $$('[data-ph]').forEach(function (n) {
    n.setAttribute('placeholder', t(n.dataset.ph));
  });

  $$('.lang button').forEach(function (b) {
    var on = b.dataset.lang === lang;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  /* aria-подписи элементов управления */
  var tb = $('#top-btn');
  if (tb) { tb.setAttribute('aria-label', t('top')); tb.title = t('top'); }
  var bg = $('#burger');
  if (bg) bg.setAttribute('aria-label', t('nav.menu'));
  var lg = $('.lang');
  if (lg) lg.setAttribute('aria-label', t('lang.label'));
  var lc = $('.lightbox .close');
  if (lc) lc.setAttribute('aria-label', t('docs.zoom'));

  /* динамические блоки */
  renderHeroMeta(); renderAboutCards(); renderAboutStats(); renderServices();
  renderBranches(); renderGear(); renderResults(); renderDocs(); renderNews();
  renderContacts(); buildMap();
  $$('.form-ok').forEach(function (n) { n.classList.remove('show'); });
  hideTip();
  observeReveals();
}

/* =========================================================
   4. REVEAL + СЧЁТЧИКИ
   ========================================================= */
var io = null;
if ('IntersectionObserver' in window) {
  io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      io.unobserve(en.target);
      $$('.count', en.target).forEach(runCount);
      if (en.target.classList.contains('count')) runCount(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
}
function observeReveals() {
  if (!io) { $$('.reveal').forEach(function (n) { n.classList.add('in'); }); return; }
  $$('.reveal').forEach(function (n) { if (!n.classList.contains('in')) io.observe(n); });
}

function runCount(node) {
  if (node.dataset.done) return;
  node.dataset.done = '1';
  var target = parseInt(node.dataset.count, 10) || 0;
  var suffix = node.dataset.suffix || '';
  var t0 = null, dur = 1400;
  function step(ts) {
    if (!t0) t0 = ts;
    var p = Math.min((ts - t0) / dur, 1);
    var e = 1 - Math.pow(1 - p, 3);
    node.textContent = Math.round(target * e) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* =========================================================
   5. ШАПКА: бургер, навигация, прогресс, «наверх»
   ========================================================= */
var burger = $('#burger'), navEl = $('#nav'), topBtn = $('#top-btn');

if (burger) {
  burger.addEventListener('click', function () {
    var open = navEl.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
$$('#nav a').forEach(function (a) {
  a.addEventListener('click', function () {
    navEl.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

var ticking = false;
function onScroll() {
  var st = window.scrollY || document.documentElement.scrollTop;
  var h = document.documentElement.scrollHeight - window.innerHeight;
  $('#progress').style.width = (h > 0 ? (st / h * 100) : 0) + '%';
  topBtn.classList.toggle('show', st > 500);

  var mid = st + window.innerHeight * 0.35, active = null;
  $$('section.topic').forEach(function (s) { if (s.offsetTop <= mid) active = s.id; });
  $$('#nav a').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + active);
  });
  ticking = false;
}
window.addEventListener('scroll', function () {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
window.addEventListener('resize', function () { hideTip(); onScroll(); });

/* =========================================================
   6. ЯЗЫКОВОЙ ПЕРЕКЛЮЧАТЕЛЬ
   ========================================================= */
$$('.lang button').forEach(function (b) {
  b.addEventListener('click', function () { applyLang(b.dataset.lang); });
});

/* =========================================================
   7. ЛАЙТБОКС СЕРТИФИКАТОВ
   ========================================================= */
var lb = $('#lightbox');
function openLB(src, alt) {
  $('img', lb).src = src;
  $('img', lb).alt = alt || '';
  lb.classList.add('open');
}
function closeLB() { lb.classList.remove('open'); }
document.addEventListener('click', function (e) {
  var cap = e.target.closest ? e.target.closest('.doc .cap') : null;
  if (cap) { openLB(cap.parentElement.dataset.img, cap.textContent); return; }
  var d = e.target.closest ? e.target.closest('.doc') : null;
  if (d) {
    var c = $('.cap', d);
    openLB(d.dataset.img, c ? c.textContent : '');
    return;
  }
  if (e.target.closest && e.target.closest('.lightbox .close')) { closeLB(); return; }
  if (e.target === lb) closeLB();
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLB(); });
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter') return;
  var d = e.target.classList && e.target.classList.contains('doc') ? e.target : null;
  if (d) { var c = $('.cap', d); openLB(d.dataset.img, c ? c.textContent : ''); }
});

/* =========================================================
   8. ФОРМЫ CTA: вкладки + валидация
   ========================================================= */
$$('.tabs button').forEach(function (b) {
  b.addEventListener('click', function () {
    $$('.tabs button').forEach(function (x) {
      var on = x === b;
      x.classList.toggle('on', on);
      x.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('.tabpanel').forEach(function (p) {
      p.hidden = p.dataset.panel !== b.dataset.tab;
    });
  });
});

$$('.frm').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    $$('[required]', form).forEach(function (el) {
      var bad = !el.value.trim();
      if (!bad && el.type === 'email') {
        bad = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim());
      }
      el.classList.toggle('bad', bad);
      if (bad && ok) { el.focus(); ok = false; }
      else if (bad) ok = false;
    });
    if (!ok) return;
    var box = $('.form-ok', form);
    box.classList.add('show');
    form.reset();
    setTimeout(function () { box.classList.remove('show'); }, 7000);
  });
  $$('input, textarea', form).forEach(function (el) {
    el.addEventListener('input', function () { el.classList.remove('bad'); });
  });
});

/* =========================================================
   9. СТАРТ
   ========================================================= */
renderLogos();
applyLang(lang);
onScroll();

/* повторная раскладка тултипа после полной загрузки картин */
window.addEventListener('load', function () { onScroll(); });

})();
