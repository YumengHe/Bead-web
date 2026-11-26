/* Tiny in-browser demo: downscale an image onto a W×W bead board, snap to a small bead palette,
   and draw each peg either as a square pixel or as a ring-shaped bead. Not the project pipeline,
   just an illustration of board size and pixel shape. */
(function () {
  'use strict';
  var root = document.getElementById('beadDemo');
  if (!root) return;
  var cv = root.querySelector('canvas');
  var ctx = cv.getContext('2d');
  var info = root.querySelector('.demo-info');
  var state = { size: 29, mode: 'ring' };

  // A small fuse-bead-like palette (approximate sRGB of common bead colors).
  var PAL = [
    [255, 255, 255], [20, 20, 20], [128, 128, 128], [196, 196, 196], [92, 58, 36], [160, 110, 70],
    [222, 180, 140], [247, 226, 196], [200, 30, 40], [240, 120, 40], [250, 210, 40], [40, 150, 70],
    [30, 80, 170], [120, 190, 230], [130, 70, 160], [240, 150, 180]
  ];
  // compare in a roughly perceptual space (linear-ish RGB with luma weights)
  function nearest(r, g, b) {
    var best = 0, bd = Infinity;
    for (var i = 0; i < PAL.length; i++) {
      var p = PAL[i], dr = r - p[0], dg = g - p[1], db = b - p[2];
      var rm = (r + p[0]) / 2;
      var d = (2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db;
      if (d < bd) { bd = d; best = i; }
    }
    return PAL[best];
  }

  var img = new Image();
  img.onload = draw;
  img.src = root.dataset.src;

  function draw() {
    if (!img.complete || !img.naturalWidth) return;
    var n = state.size;
    // center-crop the source to a square, then average-downsample to n×n
    var s = Math.min(img.naturalWidth, img.naturalHeight);
    var sx = (img.naturalWidth - s) / 2, sy = (img.naturalHeight - s) / 2;
    var tmp = document.createElement('canvas'); tmp.width = n; tmp.height = n;
    var tc = tmp.getContext('2d');
    tc.imageSmoothingEnabled = true; tc.imageSmoothingQuality = 'high';
    tc.drawImage(img, sx, sy, s, s, 0, 0, n, n);
    var px = tc.getImageData(0, 0, n, n).data;

    var W = cv.width, cell = W / n;
    var dark = getComputedStyle(document.documentElement).getPropertyValue('--surface').trim();
    ctx.fillStyle = state.mode === 'ring' ? (dark || '#fffdf8') : '#ffffff';
    ctx.fillRect(0, 0, W, W);
    var used = {};
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var i = (y * n + x) * 4;
      var c = nearest(px[i], px[i + 1], px[i + 2]);
      used[c.join(',')] = 1;
      ctx.fillStyle = 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';
      if (state.mode === 'square') {
        ctx.fillRect(x * cell, y * cell, Math.ceil(cell), Math.ceil(cell));
      } else {
        var cx = (x + 0.5) * cell, cy = (y + 0.5) * cell, R = cell * 0.47, r = cell * 0.17;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.arc(cx, cy, r, 0, Math.PI * 2, true); ctx.fill('evenodd');
      }
    }
    info.textContent = n + ' × ' + n + ' = ' + (n * n) + ' 颗豆 · 用到 ' + Object.keys(used).length + ' / ' + PAL.length + ' 种颜色 · 约 ' + (n * 5) + ' mm 见方（5 mm 豆）';
  }

  root.querySelectorAll('[data-size]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.size = +b.dataset.size;
      root.querySelectorAll('[data-size]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      draw();
    });
  });
  root.querySelectorAll('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.mode = b.dataset.mode;
      root.querySelectorAll('[data-mode]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      draw();
    });
  });
})();
