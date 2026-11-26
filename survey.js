(function () {
  'use strict';
  var D = window.SURVEY || { tools: [], papers: [], summary: '' };
  var ABS = window.ABSTRACTS || {};
  D.papers.forEach(function (p) { var a = ABS[p.id] || {}; p.abstract = a.abstract || ''; p.absSource = a.source || ''; p.absNote = a.note || ''; });
  var SRC_LABEL = { pdf: '来源：本地 PDF 原文', arXiv: '来源：arXiv', semanticscholar: '来源：Semantic Scholar' };

  var CATS = [
    { key: 'gen', name: '限色或低分辨率图像生成、分辨率变换与视觉抽象', c: '--red' },
    { key: 'design', name: '考虑可制造性约束的计算设计', c: '--orange' },
    { key: 'process', name: '制造过程建模与自动化', c: '--purple' },
    { key: 'algo', name: '用于连通性检查、断裂与结构分析的算法', c: '--green' },
    { key: 'calib', name: '外观反推、制造反馈测量与模型校准', c: '--blue' }
  ];
  var CAT = {}; CATS.forEach(function (c) { CAT[c.key] = c; });
  var STAGES = [
    { key: '0', name: '熔合模型标定', c: '--yellow', ds: '离线实验，做一次，之后持续更新' },
    { key: '1', name: '图纸生成', c: '--red', ds: '纯计算，只管尺寸和颜色' },
    { key: '2', name: '结构分析与减豆', c: '--green', ds: '纯计算，管连通、强度、豆子数量' },
    { key: '3', name: '工艺优化与实物反馈', c: '--blue', ds: '计算 + 实物实验，形成闭环' }
  ];
  var TIERS = [
    { key: 'S', name: 'S' }, { key: 'A', name: 'A' }, { key: 'B', name: 'B' }
  ];
  var TOOL_NOTES = {
    Bitbead: '可以输入 input 图片，输出对应的 pixel 画面；可以调整大小，可以根据不同颜色分层输出，可以删除不想要的拼豆，替换颜色，还可以自己直接作画。'
  };
  var TOOL_EXTRA = { Beadmachine: { label: 'git', url: 'https://github.com/cornelk/beadmachine/blob/2cba9d970c85/beadmachine.go' } };
  var BEAD_COLORS = ['--red', '--orange', '--yellow', '--green', '--blue', '--purple', '--pink'];
  var TIER_COLOR = { S: '--tier-s', A: '--tier-a', B: '--tier-b' };

  // ---------- storage (best effort) ----------
  var KEY = 'beadweb.survey.v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ignore */ } }
  var store = load(); store.star = store.star || {}; store.read = store.read || {};

  // ---------- helpers ----------
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k === 'style') n.setAttribute('style', attrs[k]);
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // minimal markdown: **bold**, [x](url), circled numbers kept; then highlight query
  function rich(s, q) {
    var h = esc(s || '');
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    if (q) {
      var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![^<]*>)', 'gi');
      h = h.replace(re, '<mark>$1</mark>');
    }
    return h;
  }
  function html(tag, cls, s, q) { var n = el(tag, { class: cls }); n.innerHTML = rich(s, q); return n; }
  function v(name) { return 'var(' + name + ')'; }

  // ---------- state ----------
  var st = { q: '', sort: 'tier', tiers: {}, cats: {}, stages: {}, onlyStar: false, hideRead: false };
  var TIER_ORDER = { S: 0, A: 1, B: 2 };

  function matches(p) {
    if (Object.keys(st.tiers).length && !st.tiers[p.tier]) return false;
    if (Object.keys(st.cats).length && !p.cats.some(function (c) { return st.cats[c]; })) return false;
    if (Object.keys(st.stages).length && !p.stages.some(function (s) { return st.stages[s]; })) return false;
    if (st.onlyStar && !store.star[p.id]) return false;
    if (st.hideRead && store.read[p.id]) return false;
    if (st.q) {
      var hay = [p.short, p.title, p.authors, p.venue, p.gist, p.input, p.task, p.value, p.diff, p.yearText, p.abstract].join(' ').toLowerCase();
      if (hay.indexOf(st.q.toLowerCase()) < 0) return false;
    }
    return true;
  }
  function sorter(a, b) {
    if (st.sort === 'new') return (b.year - a.year) || (a.id - b.id);
    if (st.sort === 'old') return (a.year - b.year) || (a.id - b.id);
    if (st.sort === 'id') return a.id - b.id;
    return (TIER_ORDER[a.tier] - TIER_ORDER[b.tier]) || (a.id - b.id);
  }

  // ---------- static parts ----------
  function renderStats() {
    var P = D.papers, years = P.map(function (p) { return p.year; }).filter(Boolean);
    var cnt = function (t) { return P.filter(function (p) { return p.tier === t; }).length; };
    var rows = [['文献', P.length], ['S 级', cnt('S')], ['A 级', cnt('A')], ['B 级', cnt('B')], ['现有工具', D.tools.length],
      ['最新年份', Math.max.apply(null, years)]];
    var dl = document.getElementById('stats');
    rows.forEach(function (r) { dl.appendChild(el('div', null, [el('dt', { text: r[0] }), el('dd', { text: String(r[1]) })])); });
  }
  function renderPipeline() {
    var ol = document.getElementById('pipeline');
    STAGES.forEach(function (s) {
      var n = D.papers.filter(function (p) { return p.stages.indexOf(s.key) >= 0; }).length;
      var b = el('button', { type: 'button', 'aria-pressed': 'false', style: '--c:' + v(s.c), 'data-stage': s.key,
        onclick: function () { toggle(st.stages, s.key); syncChips(); render(); document.getElementById('lib-h').scrollIntoView(); } }, [
        el('span', { class: 'st', text: 'STAGE ' + s.key }),
        el('span', { class: 'nm', text: s.name }),
        el('span', { class: 'ds', text: s.ds }),
        el('span', { class: 'ct', text: n + ' 篇 →' })
      ]);
      ol.appendChild(el('li', null, [b]));
    });
  }
  function renderTools() {
    var box = document.getElementById('tools');
    D.tools.forEach(function (t, i) {
      var host = ''; try { host = new URL(t.url).hostname.replace(/^www\./, ''); } catch (e) { host = t.url; }
      var kind = t.kind;
      var a = el('a', { class: 'tool', href: t.url, target: '_blank', rel: 'noopener', style: '--c:' + v(BEAD_COLORS[i % BEAD_COLORS.length]) }, [
        el('span', { class: 'tn' }, [el('span', { class: 'bead', 'aria-hidden': 'true' }), t.name]),
        el('span', { class: 'tk', text: kind }),
        el('span', { class: 'td', text: TOOL_NOTES[t.name] || '' }),
        el('span', { class: 'host', text: host + ' ↗' })
      ]);
      box.appendChild(a);
      var x = TOOL_EXTRA[t.name];
      if (x) a.querySelector('.td').appendChild(document.createTextNode(x.label + ': ' + x.url.replace('https://', '')));
    });
  }

  // ---------- chips ----------
  function toggle(obj, k) { if (obj[k]) delete obj[k]; else obj[k] = true; }
  function chip(label, count, color, pressedObj, key, title, onclick) {
    return el('button', { type: 'button', class: 'chip', 'aria-pressed': pressedObj[key] ? 'true' : 'false', title: title || '', 'data-key': key,
      onclick: function () { toggle(pressedObj, key); onclick && onclick(); syncChips(); render(); } }, [
      color ? el('span', { class: 'dot', style: 'background:' + v(color), 'aria-hidden': 'true' }) : null,
      label, el('span', { class: 'n', text: String(count) })
    ]);
  }
  function renderChips() {
    var P = D.papers;
    var tc = document.getElementById('tierchips');
    TIERS.forEach(function (t) { tc.appendChild(chip(t.name, P.filter(function (p) { return p.tier === t.key; }).length, TIER_COLOR[t.key], st.tiers, t.key)); });
    var cc = document.getElementById('catchips');
    CATS.forEach(function (c) {
      cc.appendChild(chip(c.name, P.filter(function (p) { return p.cats.indexOf(c.key) >= 0; }).length, c.c, st.cats, c.key));
    });
    var sc = document.getElementById('stagechips');
    STAGES.forEach(function (s) { sc.appendChild(chip('Stage ' + s.key + ' ' + s.name, P.filter(function (p) { return p.stages.indexOf(s.key) >= 0; }).length, s.c, st.stages, s.key, s.ds)); });
  }
  function syncChips() {
    [['tierchips', st.tiers], ['catchips', st.cats], ['stagechips', st.stages]].forEach(function (g) {
      document.querySelectorAll('#' + g[0] + ' .chip').forEach(function (b) { b.setAttribute('aria-pressed', g[1][b.dataset.key] ? 'true' : 'false'); });
    });
    document.querySelectorAll('#pipeline button').forEach(function (b) { b.setAttribute('aria-pressed', st.stages[b.dataset.stage] ? 'true' : 'false'); });
  }

  // ---------- cards ----------
  var openAll = false;
  function card(p) {
    var q = st.q;
    var star = el('button', { type: 'button', class: 'star', 'aria-pressed': store.star[p.id] ? 'true' : 'false', 'aria-label': '星标', title: '星标',
      onclick: function () { toggle(store.star, p.id); save(); render(); } }, ['★']);
    var rd = el('button', { type: 'button', class: 'rd', 'aria-pressed': store.read[p.id] ? 'true' : 'false', 'aria-label': '标为已读', title: '已读',
      onclick: function () { toggle(store.read, p.id); save(); render(); } }, ['✓']);
    var tags = el('div', { class: 'tags' });
    p.stages.forEach(function (s) {
      tags.appendChild(el('span', { class: 'tag stage', text: 'STAGE ' + s }));
    });
    p.cats.forEach(function (c) {
      tags.appendChild(el('span', { class: 'tag', style: '--c:' + v(CAT[c].c) }, [el('span', { class: 'bead', 'aria-hidden': 'true' }), CAT[c].name]));
    });
    var links = el('div', { class: 'links' });
    p.links.forEach(function (l) { links.appendChild(el('a', { class: 'px-btn', href: l.url, target: '_blank', rel: 'noopener', text: l.label + ' ↗' })); });

    var fields = el('dl', { class: 'fields' });
    [['期刊/会议', p.venue, ''], ['Input', p.input, ''], ['Task', p.task, ''], ['参考价值', p.value, 'v'], ['区别', p.diff, 'd']].forEach(function (f) {
      if (!f[1]) return;
      fields.appendChild(el('dt', { class: f[2], text: f[0] }));
      fields.appendChild(html('dd', '', f[1], q));
    });
    var det = el('details', null, [el('summary', { text: '展开 Input / Task / 参考价值 / 区别' }), fields]);
    if (openAll || (q && [p.input, p.task, p.value, p.diff, p.venue].join(' ').toLowerCase().indexOf(q.toLowerCase()) >= 0)) det.open = true;

    var absBody = p.abstract
      ? [html('p', 'abs-text', p.abstract, q), el('p', { class: 'src', text: (SRC_LABEL[p.absSource] || '') + (p.absNote ? ' · ' + p.absNote : '') })]
      : [el('p', { class: 'none abs-text', text: p.absNote || '暂无 abstract。' })];
    var abs = el('details', { class: 'abs', lang: 'en' }, [el('summary', { text: 'Abstract（英文摘要）' })].concat(absBody));
    if (openAll || (q && p.abstract.toLowerCase().indexOf(q.toLowerCase()) >= 0)) abs.open = true;

    return el('article', { class: 'card' + (store.read[p.id] ? ' read' : ''), style: '--c:' + v(TIER_COLOR[p.tier]), id: 'p' + p.id }, [
      el('div', { class: 'stripe', 'aria-hidden': 'true' }),
      el('div', { class: 'body' }, [
        el('div', { class: 'head' }, [
          el('span', { class: 'num', text: '#' + String(p.id).padStart(2, '0') }),
          el('span', { class: 'tier ' + p.tier, title: '相关度 ' + p.tier, text: p.tier }),
          el('div', { class: 'titles' }, [
            html('h3', 'short', p.short, q),
            el('span', { class: 'meta', text: p.yearText + ' · ' + (p.venueShort || '') })
          ]),
          el('div', { class: 'acts' }, [star, rd])
        ]),
        html('p', 'full', p.title, q),
        p.authors ? html('p', 'authors', p.authors, q) : null,
        p.gist ? html('p', 'gist', '▸ ' + p.gist, q) : null,
        tags, links, det, abs
      ])
    ]);
  }

  function render() {
    var list = document.getElementById('list');
    var rows = D.papers.filter(matches).sort(sorter);
    list.replaceChildren.apply(list, rows.map(card));
    document.getElementById('count').textContent = rows.length + ' / ' + D.papers.length + ' 篇';
    document.getElementById('empty').hidden = rows.length > 0;
  }

  // ---------- wiring ----------
  function wire() {
    var q = document.getElementById('q'), t;
    q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { st.q = q.value.trim(); render(); }, 120); });
    document.getElementById('sort').addEventListener('change', function (e) { st.sort = e.target.value; render(); });
    document.getElementById('onlyStar').addEventListener('change', function (e) { st.onlyStar = e.target.checked; render(); });
    document.getElementById('hideRead').addEventListener('change', function (e) { st.hideRead = e.target.checked; render(); });
    var ex = document.getElementById('expandAll');
    ex.addEventListener('click', function () { openAll = !openAll; ex.textContent = openAll ? '全部收起' : '全部展开'; render(); });
    document.getElementById('reset').addEventListener('click', function () {
      st.tiers = {}; st.cats = {}; st.stages = {}; st.q = ''; q.value = '';
      // chips hold references to the old objects, so rebuild them
      ['tierchips', 'catchips', 'stagechips'].forEach(function (id) { document.getElementById(id).replaceChildren(); });
      renderChips(); syncChips(); render();
    });
  }

  renderStats(); renderPipeline(); renderTools(); renderChips(); wire(); render();
  document.getElementById('summary').appendChild(html('p', '', D.summary));
})();
