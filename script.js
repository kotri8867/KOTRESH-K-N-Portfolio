/* ============================================================
   KOTRESH KN portfolio - builds the page from content.js
   You normally never edit this file. Use control-panel.html.
   ============================================================ */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var app = document.getElementById('app');
  var inPreview = window.parent !== window && /preview/.test(location.hash);
  var site = window.SITE || {};
  var io = null;

  /* ---------- defaults, so a hand-edited content.js never breaks the page ---------- */
  var DEF = {
    highlightPlaceholders: true, showThemeSwitch: true, defaultTheme: 'auto', animations: true,
    sectionNumbers: true, showAvatar: true, avatarShape: 'circle', avatarSize: 200,
    accent: '#2a5bd7', accentDark: '#7ea4ff',
    bg: '#f5f6f8', bgDark: '#0e1117', panel: '#ffffff', panelDark: '#161b24',
    ink: '#14181f', inkDark: '#eceff4',
    headingFont: 'Bricolage Grotesque', bodyFont: 'IBM Plex Sans', labelFont: 'IBM Plex Mono',
    baseSize: 16, headingScale: 100, lineHeight: 1.65, spacing: 100, radius: 4, width: 1040,
    customCss: ''
  };
  var WORDS = {
    now: 'Now', branch: 'Branch', city: 'Based in', looking: 'Looking for', learning: 'Currently learning:',
    education: 'Education', certificates: 'Certificates', awards: 'Achievements',
    email: 'Email', call: 'Call', linkedin: 'LinkedIn', github: 'GitHub',
    projectGithub: 'GitHub', projectLive: 'Live demo', projectNo: 'Project'
  };
  var LABELS = { about: 'About', internship: 'Internship', projects: 'Projects', skills: 'Skills', achievements: 'Achievements', contact: 'Contact' };
  var BTN = { projects: 'See my projects', resume: 'View resume', contact: 'Get in touch' };
  var ORDER = ['about', 'internship', 'projects', 'skills', 'achievements', 'contact'];

  /* ---------- fonts ---------- */
  var AXES = {
    'Bricolage Grotesque': ':opsz,wght@12..96,500;12..96,700', 'IBM Plex Sans': ':wght@400;500;700', 'IBM Plex Mono': ':wght@400;500',
    'Inter': ':wght@400;500;700', 'Poppins': ':wght@400;500;700', 'Montserrat': ':wght@400;500;700', 'Playfair Display': ':wght@400;500;700',
    'Merriweather': ':wght@400;700', 'Lora': ':wght@400;500;700', 'DM Serif Display': '', 'Space Grotesk': ':wght@400;500;700',
    'Roboto': ':wght@400;500;700', 'Open Sans': ':wght@400;500;700', 'Nunito': ':wght@400;500;700', 'Raleway': ':wght@400;500;700',
    'Manrope': ':wght@400;500;700', 'Sora': ':wght@400;500;700', 'Work Sans': ':wght@400;500;700', 'Fraunces': ':wght@400;500;700',
    'JetBrains Mono': ':wght@400;500;700', 'DM Sans': ':wght@400;500;700', 'Source Serif 4': ':wght@400;500;700', 'Outfit': ':wght@400;500;700',
    'Jost': ':wght@400;500;700', 'Arvo': ':wght@400;700', 'Oswald': ':wght@400;500;700'
  };
  var SERIF = ['Playfair Display', 'Merriweather', 'Lora', 'DM Serif Display', 'Fraunces', 'Source Serif 4', 'Arvo'];
  function isSystem(n) { return !n || /^system/i.test(n); }
  function gfont(n) {
    if (isSystem(n)) return '';
    return 'family=' + encodeURIComponent(n).replace(/%20/g, '+') + (AXES.hasOwnProperty(n) ? AXES[n] : '');
  }
  function stack(n, kind) {
    var generic = kind === 'mono' ? 'ui-monospace,Menlo,Consolas,monospace' :
      kind === 'display' ? '"Helvetica Neue",Arial,sans-serif' : 'system-ui,-apple-system,"Segoe UI",sans-serif';
    if (SERIF.indexOf(n) > -1) generic = 'Georgia,"Times New Roman",serif';
    if (isSystem(n)) return kind === 'mono' ? generic : 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
    return '"' + String(n).replace(/["\\]/g, '') + '",' + generic;
  }

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isPh(s) { return typeof s === 'string' && /^\[[\s\S]*\]$/.test(s.trim()); }
  function T(s) {
    s = String(s == null ? '' : s);
    return isPh(s) ? '<span class="ph">' + esc(s.trim().slice(1, -1)) + '</span>' : esc(s);
  }
  function url(v) {
    v = String(v || '').trim();
    if (!v || isPh(v)) return '#';
    if (/^[a-z][a-z0-9+.-]*:/i.test(v) || v.charAt(0) === '#' || v.charAt(0) === '/') return v;
    return 'https://' + v;
  }
  function fileOrUrl(v) {
    v = String(v || '').trim();
    if (/^[\w .\-]+\.(pdf|docx?)$/i.test(v)) return v;
    return url(v);
  }
  function plainLink(v) {
    return isPh(v) ? v : String(v || '').trim().replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
  }
  function num(v, d, lo, hi) { v = Number(v); if (!isFinite(v)) v = d; return Math.min(hi, Math.max(lo, v)); }
  function col(v, d) { return /^#[0-9a-f]{6}$/i.test(String(v || '')) ? v : d; }
  function inkOn(hex) {
    var r = parseInt(hex.substr(1, 2), 16), g = parseInt(hex.substr(3, 2), 16), b = parseInt(hex.substr(5, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#12161d' : '#ffffff';
  }
  function list(a) { return Array.isArray(a) ? a : []; }

  /* ---------- look and feel (fonts, colors, sizes) ---------- */
  function applyLook(st) {
    var fonts = [st.headingFont, st.bodyFont, st.labelFont].filter(function (n, i, a) { return !isSystem(n) && a.indexOf(n) === i; });
    var href = fonts.length ? 'https://fonts.googleapis.com/css2?' + fonts.map(gfont).join('&') + '&display=swap' : '';
    var link = document.getElementById('kn-fonts');
    if (!link) {
      link = document.createElement('link'); link.rel = 'stylesheet'; link.id = 'kn-fonts';
      document.head.appendChild(link);
    }
    if (link.getAttribute('href') !== href) { if (href) link.setAttribute('href', href); else link.removeAttribute('href'); }

    var a = col(st.accent, DEF.accent), ad = col(st.accentDark, DEF.accentDark);
    var L = { bg: col(st.bg, DEF.bg), panel: col(st.panel, DEF.panel), ink: col(st.ink, DEF.ink) };
    var D = { bg: col(st.bgDark, DEF.bgDark), panel: col(st.panelDark, DEF.panelDark), ink: col(st.inkDark, DEF.inkDark) };
    function vars(c, acc) {
      return '--bg:' + c.bg + ';--panel:' + c.panel + ';--ink:' + c.ink + ';--accent:' + acc + ';--accent-ink:' + inkOn(acc) +
        ';--muted:color-mix(in srgb,' + c.ink + ' 62%,' + c.bg + ');--line:color-mix(in srgb,' + c.ink + ' 14%,' + c.bg + ');';
    }
    var radius = num(st.radius, 4, 0, 24), av = num(st.avatarSize, 200, 100, 320);
    var shape = st.avatarShape === 'square' ? '0' : st.avatarShape === 'rounded' ? '24px' : '50%';
    var css = ':root{' + vars(L, a) +
      '--display:' + stack(st.headingFont, 'display') + ';--body:' + stack(st.bodyFont, 'body') + ';--mono:' + stack(st.labelFont, 'mono') + ';' +
      '--fs:' + num(st.baseSize, 16, 13, 22) + 'px;--hs:' + (num(st.headingScale, 100, 70, 150) / 100) + ';--lh:' + num(st.lineHeight, 1.65, 1.3, 2) + ';' +
      '--pad:' + (num(st.spacing, 100, 50, 160) / 100) + ';--radius:' + radius + 'px;--maxw:' + num(st.width, 1040, 760, 1400) + 'px;' +
      '--avatar:' + av + 'px;--avatar-radius:' + shape + ';}' +
      '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){' + vars(D, ad) + '}}' +
      ':root[data-theme="dark"]{' + vars(D, ad) + '}' +
      ':root[data-theme="light"]{' + vars(L, a) + '}' +
      (st.showThemeSwitch === false ? '.theme{display:none}' : '') +
      (st.customCss || '');
    var el = document.getElementById('kn-style');
    if (!el) { el = document.createElement('style'); el.id = 'kn-style'; document.head.appendChild(el); }
    el.textContent = css;
    root.classList.toggle('clean', st.highlightPlaceholders === false);
    root.classList.toggle('noanim', st.animations === false);
  }

  /* ---------- section builders ---------- */
  function build(site) {
    var st = Object.assign({}, DEF, site.settings || {});
    var W = Object.assign({}, WORDS, site.words || {});
    var LB = Object.assign({}, LABELS, site.labels || {});
    var BT = Object.assign({}, BTN, site.buttons || {});
    var show = Object.assign({ about: 1, internship: 1, projects: 1, skills: 1, achievements: 1, contact: 1 }, site.show || {});
    var extras = list(site.extras);
    var order = list(site.order).length ? site.order.slice() : ORDER.slice();
    ORDER.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    extras.forEach(function (x) { if (order.indexOf(x.id) < 0) order.push(x.id); });

    var about = site.about || {}, intern = site.internship || {}, proj = site.projects || {}, sk = site.skills || {};
    var edu = sk.education || {}, ach = site.achievements || {}, ct = site.contact || {};

    var B = {};
    B.about = function () {
      var paras = list(about.paragraphs).map(function (p) { return '<p>' + T(p) + '</p>'; }).join('');
      var facts = [[W.now, about.now], [W.branch, about.branch], [W.city, about.city], [W.looking, about.lookingFor]]
        .filter(function (f) { return String(f[1] || '').trim(); })
        .map(function (f) { return '<div><b>' + esc(f[0]) + '</b><span>' + T(f[1]) + '</span></div>'; }).join('');
      return '<h2>' + T(about.heading) + '</h2>' + paras + (facts ? '<div class="facts">' + facts + '</div>' : '') +
        (String(about.learning || '').trim() ? '<p class="learning"><b>' + esc(W.learning) + '</b> ' + T(about.learning) + '</p>' : '');
    };
    B.internship = function () {
      var bullets = list(intern.bullets).map(function (b) { return '<li>' + T(b) + '</li>'; }).join('');
      var stats = list(intern.stats).map(function (s) { return '<div><b>' + T(s.value) + '</b><small>' + T(s.label) + '</small></div>'; }).join('');
      var meta = [intern.company, 'dates'].map(function (x, i) { return i === 0 ? intern.company : intern.dates; })
        .filter(function (x) { return String(x || '').trim(); }).map(T).join(' &middot; ');
      return '<h2>' + T(intern.heading) + '</h2><article class="intern"><h3>' + T(intern.role) + '</h3>' +
        (meta ? '<p class="meta">' + meta + '</p>' : '') + (bullets ? '<ul>' + bullets + '</ul>' : '') +
        (stats ? '<div class="stats">' + stats + '</div>' : '') + '</article>';
    };
    B.projects = function () {
      var cards = list(proj.items).map(function (p, i) {
        var shot = p.image ? '<div class="shot"><img src="' + esc(p.image) + '" alt="' + esc(String(p.title || 'Project').replace(/^\[|\]$/g, '')) + ' screenshot" loading="lazy"></div>'
          : (st.highlightPlaceholders !== false ? '<div class="shot edit-note">Add a screenshot in the control panel</div>' : '');
        var tags = list(p.tags).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
        var links = '';
        if (String(p.github || '').trim()) links += '<a href="' + esc(url(p.github)) + '" target="_blank" rel="noopener">' + esc(W.projectGithub) + '</a>';
        if (String(p.live || '').trim()) links += '<a href="' + esc(url(p.live)) + '" target="_blank" rel="noopener">' + esc(W.projectLive) + '</a>';
        return '<article class="card reveal">' + shot + '<span class="no">' + esc(String(W.projectNo).toUpperCase()) + ' ' + ('0' + (i + 1)).slice(-2) + '</span>' +
          '<h3>' + T(p.title) + '</h3>' + (String(p.summary || '').trim() ? '<p>' + T(p.summary) + '</p>' : '') +
          (String(p.result || '').trim() ? '<p class="result">' + T(p.result) + '</p>' : '') +
          (tags ? '<ul class="tags">' + tags + '</ul>' : '') + (links ? '<div class="links">' + links + '</div>' : '') + '</article>';
      }).join('');
      return '<h2>' + T(proj.heading) + '</h2><p class="note edit-note">Sample project slots. Open control-panel.html to replace them.</p><div class="cards">' + cards + '</div>';
    };
    B.skills = function () {
      var items = list(sk.items).map(function (s) { return '<span>' + T(s) + '</span>'; }).join('');
      var hasEdu = String(edu.degree || edu.college || edu.when || '').trim();
      return '<h2>' + T(sk.heading) + '</h2><p class="note edit-note">Sample skills. Open control-panel.html to change them.</p>' +
        (items ? '<div class="skills">' + items + '</div>' : '') +
        (hasEdu ? '<h3 style="margin-bottom:12px">' + esc(W.education) + '</h3><div class="edu"><div><b>' + T(edu.degree) + '</b><br>' + T(edu.college) +
          '</div><span class="when">' + T(edu.when) + '</span></div>' : '');
    };
    B.achievements = function () {
      function col(title, arr) {
        arr = list(arr); if (!arr.length) return '';
        return '<div class="list"><h3>' + esc(title) + '</h3><ul>' + arr.map(function (x) { return '<li>' + T(x) + '</li>'; }).join('') + '</ul></div>';
      }
      return '<h2>' + T(ach.heading) + '</h2><div class="two">' + col(W.certificates, ach.certificates) + col(W.awards, ach.awards) + '</div>';
    };
    B.contact = function () {
      var btns = '';
      function add(label, val, href, display) {
        if (!String(val || '').trim()) return;
        btns += '<a class="btn" href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '') + '><b>' + esc(label) + '</b><span>' + T(display) + '</span></a>';
      }
      add(W.email, ct.email, isPh(ct.email) ? '#' : 'mailto:' + String(ct.email).trim(), ct.email);
      add(W.call, ct.phone, isPh(ct.phone) ? '#' : 'tel:' + String(ct.phone).replace(/[^\d+]/g, ''), ct.phone);
      add(W.linkedin, ct.linkedin, url(ct.linkedin), plainLink(ct.linkedin));
      add(W.github, ct.github, url(ct.github), plainLink(ct.github));
      return '<h2>' + T(ct.heading) + '</h2>' + (String(ct.intro || '').trim() ? '<p>' + T(ct.intro) + '</p>' : '') + (btns ? '<div class="contact-btns">' + btns + '</div>' : '');
    };
    extras.forEach(function (x) {
      B[x.id] = function () {
        var paras = String(x.text || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean)
          .map(function (p) { return '<p>' + T(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
        return '<h2>' + T(x.title) + '</h2>' + paras;
      };
    });

    /* sections in the chosen order */
    var visible = order.filter(function (k) {
      if (!B[k]) return false;
      var x = extras.filter(function (e) { return e.id === k; })[0];
      return x ? x.show !== false : show[k] !== false && show[k] !== 0;
    });
    var navHtml = '', secHtml = '';
    visible.forEach(function (k, i) {
      var x = extras.filter(function (e) { return e.id === k; })[0];
      var label = x ? (x.label || x.title || 'More') : LB[k];
      label = String(label).replace(/^\[|\]$/g, '');
      navHtml += '<a href="#' + esc(k) + '">' + esc(label) + '</a>';
      var n = st.sectionNumbers === false ? '' : ('0' + (i + 1)).slice(-2) + ' / ';
      secHtml += '<section id="' + esc(k) + '"><div class="row"><p class="label">' + n + esc(label) + '</p><div class="reveal">' + B[k]() + '</div></div></section>';
    });

    /* hero */
    var photo = String(site.photo || '').trim();
    var initials = String(site.initials == null ? 'KN' : site.initials);
    var avatar = (st.showAvatar !== false && (photo || initials))
      ? '<div class="avatar" role="img" aria-label="' + esc(site.name || '') + '">' + esc(initials) +
        (photo ? '<img src="' + esc(photo) + '" alt="' + esc(site.name || '') + '" onerror="this.remove()">' : '') + '</div>' : '';
    var hasProj = visible.indexOf('projects') > -1, hasContact = visible.indexOf('contact') > -1;
    var resume = String(site.resume || '').trim();
    var btns = (hasProj ? '<a class="btn solid" href="#projects">' + esc(BT.projects) + '</a>' : '') +
      (resume ? '<a class="btn' + (isPh(resume) ? ' ph' : '') + '" href="' + esc(isPh(resume) ? '#' : fileOrUrl(resume)) + '" target="_blank" rel="noopener">' + esc(BT.resume) + '</a>' : '') +
      (hasContact ? '<a class="btn" href="#contact">' + esc(BT.contact) + '</a>' : '');
    var hero = '<div class="hero"><div>' + (String(site.status || '').trim() ? '<p class="status"><i></i>' + T(site.status) + '</p>' : '') +
      '<h1>' + esc(site.name || '') + '</h1>' + (String(site.tagline || '').trim() ? '<p class="lead">' + T(site.tagline) + '</p>' : '') +
      (String(site.hire || '').trim() ? '<p class="hire">' + T(site.hire) + '</p>' : '') + (btns ? '<div class="btns">' + btns + '</div>' : '') + '</div>' + avatar + '</div>';

    var foot = String(site.footer == null ? '\u00a9 {year} ' + (site.name || '') : site.footer).replace('{year}', new Date().getFullYear());
    return { st: st, nav: navHtml, html: hero + secHtml, foot: foot };
  }

  /* ---------- render ---------- */
  function render() {
    var y = window.scrollY;
    var r = build(site);
    applyLook(r.st);
    app.innerHTML = r.html;
    document.getElementById('nav').innerHTML = r.nav;
    document.getElementById('brand').textContent = site.name || '';
    document.getElementById('foot').innerHTML = '<span>' + esc(r.foot) + '</span><span class="note edit-note" style="margin:0">Highlighted text is a placeholder to replace</span>';

    var hasPh = r.st.highlightPlaceholders !== false && app.querySelector('.ph');
    if (!hasPh) {
      [].forEach.call(document.querySelectorAll('.edit-note'), function (n) { n.remove(); });
    }

    var seo = site.seo || {};
    document.title = seo.title || ((site.name || 'Portfolio') + ' portfolio');
    var desc = seo.description || '';
    [['meta[name="description"]', desc], ['meta[property="og:description"]', desc], ['meta[property="og:title"]', document.title]].forEach(function (p) {
      var m = document.querySelector(p[0]); if (m && p[1]) m.setAttribute('content', p[1]);
    });

    if (io) { io.disconnect(); io = null; }
    var items = document.querySelectorAll('.reveal');
    if (inPreview || r.st.animations === false || !('IntersectionObserver' in window)) {
      [].forEach.call(items, function (el) { el.classList.add('in'); });
    } else {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      [].forEach.call(items, function (el) { io.observe(el); });
    }
    if (y) window.scrollTo(0, y);
  }

  /* ---------- light / dark switch ---------- */
  var btn = document.getElementById('theme');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function current() { return root.getAttribute('data-theme') || (mq && mq.matches ? 'dark' : 'light'); }
  function label() { if (btn) btn.textContent = current() === 'dark' ? 'Light' : 'Dark'; }
  var startTheme = (site.settings && site.settings.defaultTheme) || 'auto';
  if (startTheme === 'light' || startTheme === 'dark') root.setAttribute('data-theme', startTheme);
  try {
    var saved = localStorage.getItem('kn-theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) {}
  if (btn) {
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('kn-theme', next); } catch (e) {}
      label();
    });
  }

  /* live preview from control-panel.html */
  window.addEventListener('message', function (e) {
    if (inPreview && e.source === window.parent && e.data && e.data.kn === 'preview' && e.data.site) { site = e.data.site; render(); label(); }
  });

  render();
  label();
})();
