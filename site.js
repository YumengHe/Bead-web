/* Shared page behaviour: theme toggle, image lightbox, external links in a new tab. */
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

  // external links always open in a new tab (also catches links rendered later)
  function extLinks(root) {
    (root || document).querySelectorAll('a[href^="http"]').forEach(function (a) {
      if (a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener'; }
    });
  }
  extLinks();
  if ('MutationObserver' in window) new MutationObserver(function () { extLinks(); }).observe(document.body, { childList: true, subtree: true });
})();
