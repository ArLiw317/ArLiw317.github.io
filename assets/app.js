(function () {
  'use strict';

  var LANG_KEY = 'portfolio-lang';
  var THEME_KEY = 'portfolio-theme';
  var projects = window.PROJECTS || [];

  /* ---------- ข้อความ 2 ภาษา ---------- */
  var I18N = {
    th: {
      title: 'ArLiw317 — Projects',
      skip: 'ข้ามไปที่โปรเจกต์',
      eyebrow: 'ผลงานและโปรเจกต์',
      headline: 'เครื่องมือเล็กๆ<br>ที่ทำขึ้นมา<em>ใช้จริง</em>',
      lede: 'เว็บแอป เครื่องมือ และชุด config ที่เปิดเป็นสาธารณะ บางตัวเปิดใช้ได้เลยจากเบราว์เซอร์ ทุกตัวเข้าไปดู source ได้',
      projectsHeading: 'โปรเจกต์',
      siteSource: 'Source ของเว็บนี้',
      statProjects: 'โปรเจกต์',
      statLive: 'เปิดใช้ได้จากเบราว์เซอร์',
      statTypes: 'หมวด',
      all: 'ทั้งหมด',
      empty: 'ยังไม่มีโปรเจกต์ในหมวดนี้',
      status: { live: 'เปิดใช้ได้เลย', personal: 'ใช้ส่วนตัว · ต้อง login', source: 'Source code' },
      link: { live: 'เปิดใช้งาน', repo: 'Source', video: 'ดูวิดีโอ' }
    },
    en: {
      title: 'ArLiw317 — Projects',
      skip: 'Skip to projects',
      eyebrow: 'Work & projects',
      headline: 'Small tools,<br>built to be <em>used</em>',
      lede: 'Web apps, tools and configs, all public. Some open straight in the browser, and every one has its source available.',
      projectsHeading: 'Projects',
      siteSource: 'Source of this site',
      statProjects: 'projects',
      statLive: 'open in the browser',
      statTypes: 'categories',
      all: 'All',
      empty: 'No projects in this category yet',
      status: { live: 'Live', personal: 'Personal · login required', source: 'Source code' },
      link: { live: 'Open', repo: 'Source', video: 'Watch' }
    }
  };

  /* ---------- หมวดโปรเจกต์ (ลำดับนี้คือลำดับของปุ่ม filter) ---------- */
  var TYPES = {
    web: { th: 'Web app', en: 'Web app' },
    desktop: { th: 'Desktop', en: 'Desktop' },
    selfhost: { th: 'Self-hosted', en: 'Self-hosted' },
    learn: { th: 'สื่อการสอน', en: 'Tutorial' }
  };

  /* ---------- ภาพปกแบบ SVG (viewBox 400×250) ---------- */
  function tiles() {
    var out = '', cls = ['m', 'f', 'm', 'm', 'm', 'f', 'f', 'm', 'm'];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) {
      out += '<rect class="' + cls[r * 3 + c] + '" x="' + (99 + c * 50) + '" y="' + (45 + r * 56) + '" width="42" height="48" rx="4"/>';
    }
    return out;
  }
  var ART = {
    cards:
      '<rect class="p" x="168" y="34" width="170" height="190" rx="8" transform="rotate(8 253 129)"/>' +
      '<g transform="rotate(-5 170 125)"><rect class="p" x="85" y="30" width="170" height="190" rx="8"/>' + tiles() + '</g>' +
      '<path class="s" d="M318 176v34M301 193h34"/>',
    ledger:
      '<circle class="p" cx="82" cy="158" r="30"/><text class="t" x="82" y="169" text-anchor="middle" font-size="30">฿</text>' +
      '<circle class="m" cx="322" cy="78" r="20"/><circle class="m" cx="340" cy="186" r="9"/>' +
      '<rect class="p" x="140" y="18" width="120" height="214" rx="18"/>' +
      '<rect class="m" x="158" y="74" width="12" height="26" rx="3"/><rect class="f" x="176" y="52" width="12" height="48" rx="3"/>' +
      '<rect class="m" x="194" y="64" width="12" height="36" rx="3"/><rect class="m" x="212" y="82" width="12" height="18" rx="3"/>' +
      '<rect class="f" x="230" y="58" width="12" height="42" rx="3"/>' +
      '<path class="s" d="M158 116h84"/>' +
      '<circle class="m" cx="165" cy="138" r="7"/><path class="s" d="M180 138h34"/><path class="ms" stroke-width="5" d="M228 138h14"/>' +
      '<circle class="f" cx="165" cy="166" r="7"/><path class="s" d="M180 166h24"/><path class="ms" stroke-width="5" d="M222 166h20"/>' +
      '<circle class="m" cx="165" cy="194" r="7"/><path class="s" d="M180 194h40"/><path class="ms" stroke-width="5" d="M232 194h10"/>',
    rings:
      '<g transform="rotate(-90 200 125)" fill="none">' +
      '<circle class="ms" cx="200" cy="125" r="82" stroke-width="18"/>' +
      '<circle cx="200" cy="125" r="82" stroke="var(--mark)" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="64 100"/>' +
      '<circle class="ms" cx="200" cy="125" r="50" stroke-width="18"/>' +
      '<circle cx="200" cy="125" r="50" stroke="var(--mark)" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="28 100" opacity=".65"/>' +
      '</g>' +
      '<text class="t" x="200" y="134" text-anchor="middle" font-size="24">64%</text>',
    ocr:
      '<rect class="p" x="122" y="24" width="156" height="202" rx="8"/>' +
      '<text class="tt" x="142" y="72" font-size="34">กขค</text>' +
      '<path class="ms" stroke-width="6" d="M142 96h116M142 114h92"/>' +
      '<text class="t" x="142" y="176" font-size="30">Abc</text>' +
      '<path class="ms" stroke-width="6" d="M142 196h116M142 212h70"/>' +
      '<path class="s" stroke-width="3" d="M92 136h216"/>' +
      '<path class="s" d="M92 122v28M308 122v28"/>' +
      '<rect class="f" x="296" y="40" width="54" height="26" rx="13"/><text class="tp" x="323" y="58" text-anchor="middle" font-size="13">tha</text>' +
      '<rect class="f" x="50" y="184" width="54" height="26" rx="13"/><text class="tp" x="77" y="202" text-anchor="middle" font-size="13">eng</text>',
    code:
      '<rect class="p" x="62" y="36" width="250" height="178" rx="12"/>' +
      '<path class="s" d="M62 66h250"/>' +
      '<circle class="m" cx="82" cy="51" r="5"/><circle class="m" cx="98" cy="51" r="5"/><circle class="m" cx="114" cy="51" r="5"/>' +
      '<text class="t" x="84" y="104" font-size="24">&lt;?php</text>' +
      '<path class="ms" stroke-width="6" d="M84 128h130M84 148h96M84 168h150M84 188h70"/>' +
      '<circle class="f" cx="312" cy="186" r="36"/><path class="tp" d="M301 168v36l30-18z"/>'
  };

  var ICONS = {
    live: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    repo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
  };

  /* ---------- state ---------- */
  var lang = 'th';
  try { if (localStorage.getItem(LANG_KEY) === 'en') lang = 'en'; } catch (e) {}
  var filter = 'all';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function t() { return I18N[lang]; }

  /* ---------- render ---------- */
  function cardHTML(p, i) {
    var tr = t();
    var primary = p.links && p.links[0];
    var cover = p.image
      ? '<img src="' + esc(p.image) + '" alt="" loading="lazy">'
      : '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + (ART[p.art] || '') + '</svg>';
    var links = (p.links || []).map(function (l, n) {
      return '<a class="btn' + (n === 0 ? ' primary' : '') + '" href="' + esc(l.url) + '" rel="noopener">' +
        (ICONS[l.kind] || '') + esc(tr.link[l.kind] || l.kind) + '</a>';
    }).join('');
    var tags = (p.tags || []).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('');
    var type = TYPES[p.type] ? TYPES[p.type][lang] : p.type;
    return '<article class="card' + (p.featured ? ' featured' : '') + '" data-type="' + esc(p.type) + '" style="--h:' + (+p.hue || 0) + ';--i:' + i + '">' +
      '<div class="cover">' + cover + '</div>' +
      '<div class="body">' +
        '<div class="meta"><span class="status" data-s="' + esc(p.status) + '">' + esc(tr.status[p.status] || p.status) + '</span>' +
          '<span class="sep">/</span><span>' + esc(type) + '</span><span class="sep">/</span><span>' + esc(p.year) + '</span></div>' +
        '<h3>' + (primary ? '<a href="' + esc(primary.url) + '" rel="noopener">' + esc(p.name) + '</a>' : esc(p.name)) + '</h3>' +
        '<p class="desc">' + esc(p.desc[lang] || p.desc.th) + '</p>' +
        '<ul class="tags">' + tags + '</ul>' +
        '<div class="links">' + links + '</div>' +
      '</div></article>';
  }

  function renderGrid() {
    var list = projects.filter(function (p) { return filter === 'all' || p.type === filter; });
    // การ์ดเด่นขึ้นก่อนเสมอ
    list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
    $('grid').innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<p class="empty">' + esc(t().empty) + '</p>';
  }

  function renderFilters() {
    var counts = {};
    projects.forEach(function (p) { counts[p.type] = (counts[p.type] || 0) + 1; });
    var keys = Object.keys(TYPES).filter(function (k) { return counts[k]; });
    var html = chip('all', t().all, projects.length);
    keys.forEach(function (k) { html += chip(k, TYPES[k][lang], counts[k]); });
    $('filters').innerHTML = html;
    function chip(key, label, n) {
      return '<button type="button" class="chip" data-filter="' + key + '" aria-pressed="' + (filter === key) + '">' +
        esc(label) + '<small>' + n + '</small></button>';
    }
  }

  function renderStats() {
    var live = projects.filter(function (p) {
      return (p.links || []).some(function (l) { return l.kind === 'live'; });
    }).length;
    var types = {};
    projects.forEach(function (p) { types[p.type] = 1; });
    var tr = t();
    var rows = [[projects.length, tr.statProjects], [live, tr.statLive], [Object.keys(types).length, tr.statTypes]];
    $('stats').innerHTML = rows.map(function (r) {
      return '<div><dt>' + esc(r[1]) + '</dt><dd>' + r[0] + '</dd></div>';
    }).join('');
  }

  function applyLang() {
    var tr = t();
    document.documentElement.lang = lang;
    document.title = tr.title;
    document.querySelectorAll('[data-i18n]').forEach(function (e) { e.textContent = tr[e.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (e) { e.innerHTML = tr[e.dataset.i18nHtml]; });
    $('langToggle').textContent = lang.toUpperCase();
    renderStats();
    renderFilters();
    renderGrid();
  }

  /* ---------- events ---------- */
  $('langToggle').addEventListener('click', function () {
    lang = lang === 'th' ? 'en' : 'th';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyLang();
  });

  $('themeToggle').addEventListener('click', function () {
    var root = document.documentElement;
    var dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch (e) {}
  });

  $('filters').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-filter]');
    if (!b) return;
    filter = b.dataset.filter;
    renderFilters();
    renderGrid();
    var again = $('filters').querySelector('[data-filter="' + filter + '"]');
    if (again) again.focus();
  });

  $('year').textContent = new Date().getFullYear();
  applyLang();
})();
