/* Shared page behaviour: theme toggle, image lightbox, contents highlight. */
(function () {
  'use strict';
  var root = document.documentElement;
  try { var th = localStorage.getItem('beadweb.theme'); if (th) root.dataset.theme = th; } catch (e) { /* ignore */ }

  var tb = document.getElementById('themeBtn');
  if (tb) tb.addEventListener('click', function () {
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('beadweb.theme', root.dataset.theme); } catch (e) { /* ignore */ }
  });

  // lightbox for figure images
  var imgs = document.querySelectorAll('figure img');
  if (imgs.length) {
    var box = document.createElement('div');
    box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '放大的图片');
    box.innerHTML = '<img alt=""><button type="button" class="px-btn">关闭 ×</button>';
    document.body.appendChild(box);
    var big = box.querySelector('img');
    var close = function () { box.classList.remove('open'); };
    imgs.forEach(function (im) {
      im.addEventListener('click', function () { big.src = im.currentSrc || im.src; big.alt = im.alt; box.classList.add('open'); box.querySelector('button').focus(); });
    });
    box.addEventListener('click', function (e) { if (e.target !== big) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  // highlight current section in the contents list
  var links = document.querySelectorAll('.toc a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { links.forEach(function (a) { a.classList.remove('on'); }); var a = map[e.target.id]; if (a) a.classList.add('on'); }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
  }
})();
