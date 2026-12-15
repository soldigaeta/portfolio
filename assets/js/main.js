/* Sol Di Gaeta — portfolio. Sin dependencias. */
(function () {
  'use strict';

  /* ---------- Datos de contacto (única fuente) ---------- */
  var CONTACTO = {
    nombre: 'Sol Di Gaeta',
    email: 'soldigaeta03@gmail.com',
    instagram: 'myprettyremains',   // la cuenta profesional del TP3 (antes @soldigaeta)
    telefono: '+54 9 11 2486-3131',
    telefonoHref: '+5491124863131'
  };

  var PROYECTOS = window.PROYECTOS || [];
  var CATEGORIAS = window.CATEGORIAS || {};
  var DIM = window.DIMENSIONES || {};
  var LOGO = window.LOGO_SVG || '<span class="t-title">Sol Digaeta</span>';
  var IMG_BASE = 'assets/img/proyectos/';
  var SIZES = { sm: 700, md: 1400, lg: 2400 };
  var PAGE = document.body.getAttribute('data-page');
  var HOME = PAGE === 'home' ? '' : 'index.html';   // en la home los atajos son anclas

  document.documentElement.classList.remove('no-js');

  /* ---------- Utilidades ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function rich(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }   // **así** = negrita
  function bySlug(slug) { for (var i = 0; i < PROYECTOS.length; i++) if (PROYECTOS[i].slug === slug) return PROYECTOS[i]; return null; }
  function projectUrl(p) { return 'proyecto.html?p=' + encodeURIComponent(p.slug); }
  function photos(p) { return p.medios.filter(function (m) { return typeof m === 'string'; }); }
  function dims(slug, n) { return DIM[slug + '/' + n] || [1200, 1500]; }
  function ratio(slug, n) { var d = dims(slug, n); return d[0] / d[1]; }
  function srcset(slug, n) {
    var w0 = dims(slug, n)[0], seen = {}, out = [];
    Object.keys(SIZES).forEach(function (k) { var w = Math.min(SIZES[k], w0); if (!seen[w]) { seen[w] = 1; out.push(IMG_BASE + slug + '/' + n + '-' + k + '.jpg ' + w + 'w'); } });
    return out.join(', ');
  }
  function src(slug, n, size) { return IMG_BASE + slug + '/' + n + '-' + (size || 'md') + '.jpg'; }
  function imgTag(slug, n, o) {
    o = o || {};
    var d = dims(slug, n);
    return '<img class="fade' + (o.cls ? ' ' + o.cls : '') + '" src="' + src(slug, n, o.size || 'md') + '" srcset="' + srcset(slug, n) + '" sizes="' + (o.sizes || '100vw') + '"' +
      ' width="' + d[0] + '" height="' + d[1] + '" alt="' + esc(o.alt || '') + '"' + (o.eager ? ' fetchpriority="high"' : o.lazy === false ? '' : ' loading="lazy"') + ' decoding="async">';
  }
  // Adorno caligráfico (n = 1..24) posicionado y teñido con un color de la paleta
  function adorno(n, style) { return '<span class="ad ad-' + pad(n) + '" aria-hidden="true" style="' + style + '"></span>'; }
  // Firulete del sistema v2 ('esquina', 'rama', 'rulos'); extra = 'fl-tr' | 'fl-bl' | 'fl-br' para espejarlo
  function firulete(name, style, extra) { return '<span class="ad fl-' + name + (extra ? ' ' + extra : '') + '" aria-hidden="true" style="' + style + '"></span>'; }
  function watchImages(ctx) {
    $$('img.fade:not(.is-loaded)', ctx).forEach(function (img) {
      if (img.complete && img.naturalWidth) img.classList.add('is-loaded');
      else { img.addEventListener('load', function () { img.classList.add('is-loaded'); }, { once: true }); img.addEventListener('error', function () { img.classList.add('is-loaded'); }, { once: true }); }
    });
  }
  var CV_URL = 'assets/docs/cv-sol-di-gaeta.pdf';
  var CAT_PAGES = { produccion: 'produccion.html', modelaje: 'modelaje.html' };

  /* ---------- Header ---------- */
  function renderHeader() {
    var el = $('#site-header');
    if (!el) return;
    var cat = document.body.getAttribute('data-cat');
    function li(href, text, current, extra) { return '<li><a class="link-underline" href="' + href + '"' + (current ? ' aria-current="true"' : '') + (extra || '') + '>' + text + '</a></li>'; }
    el.className = 'site-header';
    el.innerHTML =
      '<nav class="nav nav--left" aria-label="Portfolio"><ul>' + li('produccion.html', 'Production', cat === 'produccion') + li('modelaje.html', 'Modeling', cat === 'modelaje') + li('juego.html', 'Dress me up', PAGE === 'juego', ' data-game') + '</ul></nav>' +
      '<a class="brand" href="index.html" aria-label="Sol Di Gaeta — inicio">' + LOGO + '</a>' +
      '<nav class="nav nav--right" aria-label="Sobre mí y contacto"><ul>' + li('about.html', 'About me', PAGE === 'about') + li(CV_URL, 'CV', false, ' target="_blank" rel="noopener"') + li('#contacto', 'Contact') +
        // botón de idioma (idioma.js): muestra el idioma al que cambia
        '<li><button class="lang" type="button" data-idioma aria-label="' + (window.LANG === 'en' ? 'Ver el sitio en castellano' : 'See the site in English') + '"><b>' + (window.LANG === 'en' ? 'EN' : 'ES') + '</b><span>' + (window.LANG === 'en' ? 'ES' : 'EN') + '</span></button></li>' +
        '</ul></nav>';
  }

  /* ---------- Sobre mí: atajos dentro del DNI ---------- */
  function renderIndex() {
    var ol = $('#idcard-index');
    if (!ol) return;
    var links = [
      ['#what-i-do', 'What i do?'], ['#destacados', 'Featured'], ['produccion.html', 'Fashion production'], ['modelaje.html', 'Modeling'],
      [CV_URL, 'CV', ' target="_blank" rel="noopener"'], ['#contacto', 'Contact']
    ];
    ol.innerHTML = links.map(function (s, i) {
      return '<li><a href="' + s[0] + '"' + (s[2] || '') + '><span>' + pad(i + 1) + '</span>' + s[1] + '</a></li>';
    }).join('') +
      '<li><a href="https://www.instagram.com/' + CONTACTO.instagram + '/" target="_blank" rel="noopener"><span>↗</span>Instagram</a></li>' +
      '<li><a href="mailto:' + CONTACTO.email + '"><span>✉</span>Email</a></li>';
  }

  /* ---------- Contacto (referencia "contact"), directo: sólo datos de contacto ---------- */
  function renderContact() {
    var el = $('#contacto');
    if (!el) return;
    var rows = [
      ['Email', 'mailto:' + CONTACTO.email + '?subject=' + encodeURIComponent('Hola Sol'), CONTACTO.email, ''],
      ['Instagram', 'https://www.instagram.com/' + CONTACTO.instagram + '/', '@' + CONTACTO.instagram, ' target="_blank" rel="noopener"'],
      ['Phone', 'tel:' + CONTACTO.telefonoHref, CONTACTO.telefono, ''],
      ['CV', CV_URL, 'Download PDF', ' target="_blank" rel="noopener"']
    ];
    el.className = 'contact';
    el.innerHTML =
      '<span class="hem" aria-hidden="true"></span>' +
      '<div class="contact__wrap">' +
        '<span class="contact__stamp stamp-edge" aria-hidden="true"></span>' +
        '<span class="contact__lace lace lace--v" aria-hidden="true"></span>' +
        '<div class="contact__card">' +
          '<div class="contact__head">' +
            firulete('esquina', 'width:clamp(46px,5vw,70px);left:8px;top:8px;color:var(--ink)') +
            firulete('esquina', 'width:clamp(46px,5vw,70px);right:8px;top:8px;color:var(--ink)', 'fl-tr') +
            '<h2 class="contact__title"><small>Sol Di Gaeta</small>Contact</h2></div>' +
          // sin "Based in / Studies / Languages": ya están en el DNI de la home y en The basics de About (no repetir)
          '<ul class="contact__list">' +
            rows.map(function (r, i) {
              return '<li><a class="contact__row" href="' + r[1] + '"' + r[3] + '><span class="n">' + pad(i + 1) + '</span><span>' + r[0] + '</span><span class="v">' + r[2] + '</span></a></li>';
            }).join('') +
          '</ul>' +
          '<p class="contact__note">Si te gusta lo que ves, contáctame, proponé tus ideas y te ayudo a concretarlas.</p>' +
        '</div>' +
        '<figure class="contact__polaroid polaroid"><span class="clip" aria-hidden="true" style="top:-22px;left:30%"></span>' +
          '<img src="assets/img/retrato.jpg" width="924" height="1190" alt="Retrato de Sol Di Gaeta" loading="lazy"><figcaption class="cap">xoxo, Sol</figcaption></figure>' +
      '</div>' +
      '<div class="contact__foot"><a href="index.html" aria-label="Sol Di Gaeta — inicio">' + LOGO + '</a>' +
        '<span>© ' + new Date().getFullYear() + ' ' + CONTACTO.nombre + '</span></div>';
  }
  /* ==========================================================================
     DESTACADOS: cuaderno sólo con los proyectos destacados
     ========================================================================== */
  function nbPages() {
    var pages = [], words = [], cols = ['var(--c5)', 'var(--ink)'];
    (window.CUADERNO || []).forEach(function (c, k) {
      var p = bySlug(c.slug);
      if (!p) return;
      var cat = CATEGORIAS[p.categoria] || '';
      // las fotos del cuaderno no son links: tocar la página la da vuelta y sólo "See project" abre el proyecto
      // (antes el cursor saltaba entre "flip" y "see" con un margen muy chico, pedido de Sol)
      pages.push({ cls: 'pg--sign', html:
        '<span class="print"><span class="clip" aria-hidden="true" style="top:-20px;left:22px"></span>' +
          imgTag(p.slug, c.firma, { size: 'sm', sizes: '30vw', alt: p.titulo, lazy: false }) + '</span>' +
        '<div class="oval">' + adorno(5, 'color:' + cols[k % 2]) + '<span class="t-title">' + esc(p.titulo) + '</span><span class="label">' + esc(cat) + ' · ' + p.anio + '</span></div>' +
        '<a class="pg__go" href="' + projectUrl(p) + '">See project →</a>' });
      var der = c.derecha || [];
      if (der.length === 1 && ratio(p.slug, der[0]) < 1) {
        pages.push({ cls: 'pg--full', html: imgTag(p.slug, der[0], { cls: 'bleed', size: 'md', sizes: '32vw', alt: p.titulo, lazy: false }) });
      } else {
        pages.push({ cls: 'pg--glued', html: der.map(function (n, j) {
          return '<span class="print">' + (j ? '' : '<span class="clip" aria-hidden="true" style="top:-20px;right:26px"></span>') +
            imgTag(p.slug, n, { size: 'sm', sizes: '28vw', alt: p.titulo, lazy: false }) + '</span>';
        }).join('') });
      }
      words.push(c.palabras || [p.titulo, '']);
    });
    return { pages: pages, words: words };
  }

  function renderNotebook() {
    var root = $('#destacados');
    if (!root) return;
    var data = nbPages(), P = data.pages;
    var nb = $('.nb', root);
    var prev = $('.nb-prev', root), next = $('.nb-next', root), count = $('.nb-count', root);
    var mq = window.matchMedia('(max-width: 760px)');
    var single, leaves, base, state = 0, max, closed = true;
    var hint = $('.nb-hint', root), scrawl = $('.nb-scrawl__t', root), hintOpen = hint ? hint.textContent : '';
    if (hint) hint.textContent = 'Tocá el diario para abrirlo';

    // Tapa del diario (refs "DIARIO 1" y "Diario 2"): argollas de corazón, elástico, pespunte y candado
    var years = (window.CUADERNO || []).map(function (c) { var p = bySlug(c.slug); return p ? p.anio : null; }).filter(Boolean);
    var HEART = '<svg viewBox="0 0 100 100"><path d="M50 86C24 66 10 46 20 30C30 16 46 22 50 34C54 22 70 16 80 30C90 46 76 66 50 86Z"/></svg>';
    function cover() {
      return '<button class="nb__cover" type="button" aria-label="Abrir el cuaderno de proyectos destacados">' +
        '<span class="nb__rings" aria-hidden="true">' + HEART + HEART + HEART + HEART + '</span>' +
        firulete('esquina', 'width:22%;left:15%;top:9%;color:var(--c5)') +
        firulete('esquina', 'width:22%;right:10%;bottom:9%;color:var(--c5)', 'fl-br') +
        '<span class="nb__label"><span class="label">Portfolio · ' + Math.min.apply(null, years) + '–' + Math.max.apply(null, years) + '</span>' +
          '<span class="nb__logo">' + LOGO + '</span></span>' +   // sin "Featured projects": ya es el título de la sección
        // v41 (ref "Fire Heart"): ventana con foto y esquinas blancas, corazón en relieve y medalla colgando del candado
        '<span class="nb__window" aria-hidden="true"><img src="assets/img/proyectos/pretty-ghosts/02-sm.jpg" alt="">' + firulete('esquina', 'width:30%;left:3%;top:4%;color:var(--white)') + firulete('esquina', 'width:30%;right:3%;bottom:4%;color:var(--white)', 'fl-br') + '</span>' +
        '<span class="nb__emboss" aria-hidden="true">' + HEART + '</span>' +
        '<span class="nb__band" aria-hidden="true"></span>' +
        '<span class="nb__lock" aria-hidden="true"><svg viewBox="0 0 100 120"><path class="sh" d="M33 52V36a17 17 0 0 1 34 0v16"/>' +
          '<path class="bd" d="M50 114C22 92 8 72 18 56C28 42 44 48 50 60C56 48 72 42 82 56C92 72 78 92 50 114Z"/><path class="kh" d="M50 68a6 6 0 0 1 3 11l2 12h-10l2-12a6 6 0 0 1 3-11Z"/></svg></span>' +
        '<span class="nb__medal" aria-hidden="true"><i></i></span>' +
      '</button>';
    }
    function openBook() {
      if (!closed) return;
      closed = false;
      nb.classList.remove('is-closed');
      if (hint) hint.textContent = hintOpen;
      if (scrawl) scrawl.textContent = 'flip the pages!';
      update(true);
    }

    function face(pg, side) {
      return '<div class="page page--' + side + '"><div class="pg ' + (pg ? pg.cls : '') + '">' + (pg ? pg.html : '') + '</div></div>';
    }
    // Escritorio: página izquierda fija (P0) + hojas cuyo frente es la página derecha y el dorso la izquierda siguiente.
    // Celular: una hoja por página.
    function build(keepPage) {
      single = mq.matches;
      var html = '<span class="nb__shadow" aria-hidden="true"></span><span class="nb__spiral" aria-hidden="true"></span>';
      if (!single) html += '<div class="nb__base">' + face(P[0], 'base') + '</div>';
      var n = single ? P.length : Math.ceil(P.length / 2);
      for (var i = 0; i < n; i++) {
        var f = single ? P[i] : P[2 * i + 1], b = single ? null : P[2 * i + 2];
        html += '<div class="leaf" data-i="' + i + '">' + face(f, 'front') + face(b, 'back') + '</div>';
      }
      nb.innerHTML = html + cover();
      nb.classList.toggle('is-closed', closed);
      leaves = $$('.leaf', nb);
      base = $('.nb__base .page', nb);
      max = leaves.length - 1;
      state = keepPage == null ? 0 : (single ? keepPage : Math.floor(keepPage / 2));
      state = Math.max(0, Math.min(max, state));
      update(true);
      watchImages(nb);
    }
    function pageOfState() { return single ? state : state * 2; }
    function setFace(el, show, dir) {
      if (!el) return;
      el.inert = !show; el.setAttribute('aria-hidden', String(!show));
      if (show && dir) el.setAttribute('data-go', dir); else el.removeAttribute('data-go');
    }
    function update(instant) {
      leaves.forEach(function (l, i) {
        var flipped = i < state, was = l.classList.contains('is-flipped');
        l.classList.toggle('is-flipped', flipped);
        var z = flipped ? i + 1 : leaves.length - i;
        if (was !== flipped && !instant) { l.style.zIndex = 50; setTimeout(function () { l.style.zIndex = z; }, 900); } else l.style.zIndex = z;
        setFace($('.page--front', l), i === state, '1');
        setFace($('.page--back', l), !single && flipped && i === state - 1, '-1');
      });
      if (base) setFace(base, state === 0, null);
      if (closed) $$('.page', nb).forEach(function (pg) { pg.inert = true; });
      prev.disabled = closed || state === 0; next.disabled = !closed && state === max;
      count.textContent = closed ? '' : pad(state + 1) + ' / ' + pad(max + 1);
    }
    function go(s) { if (closed) { if (s > state) openBook(); return; } s = Math.max(0, Math.min(max, s)); if (s === state) return; state = s; update(false); }

    prev.addEventListener('click', function () { go(state - 1); });
    next.addEventListener('click', function () { go(state + 1); });
    nb.addEventListener('click', function (e) {
      if (e.target.closest('.nb__cover')) { openBook(); return; }
      if (e.target.closest('a, button')) return;
      var pg = e.target.closest('.page[data-go]');
      if (pg) go(state + (+pg.getAttribute('data-go')));
    });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(state + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(state - 1); e.preventDefault(); }
    });
    var x0 = null, y0 = null;
    nb.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    nb.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(state + (dx < 0 ? 1 : -1));
    });
    mq.addEventListener('change', function () { build(pageOfState()); });
    build(null);
  }

  /* v54 · ventanita "vestime.exe" al lado del cuaderno: invita al juego (pedido de Sol) */
  function renderPlayPop() {
    var stage = $('#destacados .nb-stage');
    if (!stage) return;
    try { if (sessionStorage.getItem('playPop') === 'no') return; } catch (e) {}
    var en = window.LANG === 'en';
    var pop = document.createElement('div');
    pop.className = 'play-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Mini game');
    pop.innerHTML =
      '<div class="play-pop__bar"><span>vestime.exe</span><button class="play-pop__x" type="button" aria-label="' + (en ? 'Close' : 'Cerrar') + '">×</button></div>' +
      '<div class="play-pop__body"><span class="label">Mini game</span><span class="play-pop__t">' + (en ? 'Dress me up' : 'Vestime') + '</span>' +
      '<p class="play-pop__s">' + (en ? 'Dress me up and find out which job I get today' : 'Vestime y descubrí qué rol me toca hoy') + '</p>' +
      '<a class="play-pop__go" href="juego.html">Play the game ▶</a></div>';
    document.body.appendChild(pop);
    $('.play-pop__x', pop).addEventListener('click', function () {
      pop.classList.remove('is-in'); setTimeout(function () { pop.remove(); }, 400);
      try { sessionStorage.setItem('playPop', 'no'); } catch (e) {}
    });
    // flota en la pantalla mientras se ve el cuaderno; al salir de esa parte se esconde
    var tm;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        clearTimeout(tm); var on = es[0].isIntersecting;
        tm = setTimeout(function () { pop.classList.toggle('is-in', on); }, on ? 600 : 0);
      }, { threshold: 0, rootMargin: '-30% 0px -30% 0px' }).observe(stage);
    } else pop.classList.add('is-in');
  }

  /* ==========================================================================
     PÁGINAS DE CATEGORÍA (collage tipo "proyect")
     ========================================================================== */
  function excerpt(p) {
    var d = (p.descripcion && p.descripcion[0]) || '';
    if (d.length <= 230) return d;
    var cut = d.indexOf('. ');
    return cut > 0 && cut < 260 ? d.slice(0, cut + 1) : d.slice(0, d.lastIndexOf(' ', 220)) + '…';
  }
  // v55 · el Journal va arriba en Producción, como una sección tipo newsletter (antes: tapa de revista al final del tablero)
  function renderNewsletter(board) {
    var en = window.LANG === 'en';
    var notas = [
      ['the-body', 'the-body/digicam.jpg', 'Costume debrief nº 01', 'The Body', ''],
      ['star', 'star/tapa.jpg', 'Shoot study nº 01', 'Star', ''],
      ['drop', 'drop/campana.jpg', 'New drop nº 01', 'Dr. Martens x Chopova Lowena', 'object-position:50% 30%']
    ];
    var s = document.createElement('section');
    s.className = 'news'; s.setAttribute('aria-labelledby', 'news-t');
    s.innerHTML =
      '<div class="news__paper">' +
        '<div class="news__top"><span class="label">Newsletter</span><span class="label">Archive · nº 01 · 2026</span></div>' +
        '<h2 class="news__t" id="news-t"><a href="journal.html">Journal</a></h2>' +
        '<p class="news__s">' + (en ? 'What I look at, read and study from fashion. Costume, image and production, explained.' : 'Lo que miro, leo y estudio de la moda. Vestuario, imagen y producción, bien explicados.') + '</p>' +
        '<ol class="news__list">' + notas.map(function (n) {
          return '<li><a href="journal.html#' + n[0] + '"><span class="news__img"><img src="assets/img/journal/' + n[1] + '" alt="" loading="lazy" decoding="async"' + (n[4] ? ' style="' + n[4] + '"' : '') + '></span>' +
            '<span class="label">' + n[2] + '</span><b>' + n[3] + '</b><span class="news__more">Read →</span></a></li>';
        }).join('') + '</ol>' +
        '<a class="btn news__go" href="journal.html">' + (en ? 'Open the journal →' : 'Abrir el journal →') + '</a>' +
      '</div>';
    board.parentNode.insertBefore(s, board);
  }  function renderCategory() {
    var board = $('#board');
    if (!board) return;
    var cat = document.body.getAttribute('data-cat');
    var feat = window.DESTACADOS || [];
    var list = PROYECTOS.filter(function (p) { return p.categoria === cat; }).sort(function (a, b) {
      var ia = feat.indexOf(a.slug), ib = feat.indexOf(b.slug);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || PROYECTOS.indexOf(a) - PROYECTOS.indexOf(b);
    });
    // tablero compacto (v24) que en la v25 pasa a enredadera (ref de Sol "Jiyu / Leesol…"): la portada en un arco,
    // colgada de una rama larga, y el nombre en una tarjetita con el mismo número que en el disco
    board.classList.add('board--vine');
    board.innerHTML = '<svg class="vine" aria-hidden="true"></svg>' + list.map(function (p, i) {
      return '<a class="vc" href="' + projectUrl(p) + '">' +
        '<span class="vc__arch">' + imgTag(p.slug, p.portada || photos(p)[0], { size: 'sm', sizes: '(max-width: 680px) 45vw, 190px', alt: '' }) + '</span>' +
        '<span class="vc__tag"><span class="vc__t">' + esc(p.titulo) + '</span><span class="vc__meta">Nº ' + pad(i + 1) + ' · ' + p.anio + '</span></span></a>';
    }).join('');
    layoutVine(board);
    var vt; window.addEventListener('resize', function () { clearTimeout(vt); vt = setTimeout(function () { layoutVine(board); }, 120); });
    if (document.fonts && document.fonts.load) document.fonts.load('400 20px "Beth Ellen"').then(function () { layoutVine(board); });
    renderReel(list, cat);
    if (cat === 'produccion') renderNewsletter(board);
  }

  /* ---------- Enredadera del tablero (v25) ----------
     En compu: filas horizontales parejas (13 = 4·3·3·3, nunca queda una foto sola al final), cada una colgada de una
     rama con rulos y hojitas en los huecos. En el celu: una rama que baja por el medio con las fotos a un lado y al otro.
     La rama va con doble trazo, como los adornos caligráficos de Sol. */
  function layoutVine(board) {
    var cards = $$('.vc', board), n = cards.length, W = board.clientWidth, svg = $('.vine', board);
    if (!n || !W) return;
    var mobile = W < 600, cw = mobile ? Math.min(W * .43, 220) : Math.min(186, W / 5.4);
    cards.forEach(function (c) { c.style.width = cw.toFixed(1) + 'px'; });
    var ch = Math.max.apply(null, cards.map(function (c) { return c.offsetHeight; }));
    var P = [], rows = [], stems = [], curls = [], leaves = [], H, top0 = mobile ? 62 : 88;
    function f(v) { return v.toFixed(1); }
    function smooth(pts) {   // curva suave que pasa por todos los puntos (Catmull-Rom)
      var d = 'M' + f(pts[0][0]) + ' ' + f(pts[0][1]);
      for (var i = 0; i < pts.length - 1; i++) {
        var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        d += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
      }
      return d;
    }
    function curl(x, y, R, side, dir) {   // rulo que sale de la rama y se enrosca
      var cy = y + side * R * 1.25, a0 = Math.atan2(y - cy, 0), pts = [[x, y]];
      for (var t = 0; t <= 1.001; t += .04) { var a = a0 + dir * t * Math.PI * 2.3, r = R * (1 - .8 * t); pts.push([x + r * Math.cos(a), cy + r * Math.sin(a)]); }
      return 'M' + pts.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join('L');
    }
    function leaf(x, y, deg) { leaves.push('<path class="lf" transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + deg + ')" d="M0 0C5-6 13-6 18 0C13 6 5 6 0 0Z"/>'); }
    if (!mobile) {
      var cols = W >= 820 ? 4 : 3, nr = Math.ceil(n / cols), base = Math.floor(n / nr), extra = n % nr, i = 0, gapY = Math.max(44, ch * .17);
      for (var r = 0; r < nr; r++) {
        var k = base + (r < extra ? 1 : 0), row = [];
        for (var j = 0; j < k; j++, i++) {
          var up = (j + r) % 2 ? 1 : -1;
          P[i] = [(j + .5) * W / k, top0 + r * (ch + gapY) + ch / 2 + up * ch * .06, up]; row.push(P[i]);
        }
        // la rama de la fila pasa por detrás de los arcos y ondula en cada hueco
        var sy = function (p) { return p[1] - ch * .1; }, pts = [[-30, sy(row[0])]];
        row.forEach(function (p, j) {
          if (j) {
            var q = row[j - 1], mx = (q[0] + p[0]) / 2, my = (sy(q) + sy(p)) / 2 + (j % 2 ? 1 : -1) * ch * .08, gap = p[0] - q[0] - cw;
            pts.push([mx, my]);
            if (gap > 34) curls.push(curl(mx, my, Math.min(26, gap * .3), j % 2 ? -1 : 1, j % 2 ? 1 : -1));
            if (gap > 20) { leaf(q[0] + cw / 2 + 4, sy(q) + 2, 30); leaf(p[0] - cw / 2 - 4, sy(p) - 2, 210); }
          }
          pts.push([p[0], sy(p)]);
        });
        pts.push([W + 30, sy(row[row.length - 1])]);
        stems.push(smooth(pts));
        var margin = row[0][0] - cw / 2;   // en los extremos de la fila, si hay lugar, otro rulo
        if (margin > 40) { curls.push(curl(margin / 2, sy(row[0]) + 4, Math.min(22, margin * .3), 1, -1)); curls.push(curl(W - margin / 2, sy(row[row.length - 1]) + 4, Math.min(22, margin * .3), -1, 1)); }
        rows.push(row);
      }
      H = top0 + nr * (ch + gapY) - gapY + 40;
    } else {
      var stepY = ch * .54, mid = [];
      for (var m = 0; m < n; m++) { P[m] = [m % 2 ? W * .75 : W * .25, top0 + m * stepY + ch / 2, m % 2 ? 1 : -1]; mid.push([W / 2 + (m % 2 ? 7 : -7), P[m][1]]); }
      stems.push(smooth([[W / 2, top0 - 40]].concat(mid, [[W / 2, P[n - 1][1] + ch * .6]])));
      mid.forEach(function (q, m) { leaf(q[0], q[1] - stepY * .5, m % 2 ? 300 : 240); });
      curls.push(curl(W / 2, top0 - 40, 16, -1, 1));
      H = top0 + (n - 1) * stepY + ch + 40;
    }
    cards.forEach(function (c, i) {
      c.style.left = f(P[i][0] - cw / 2) + 'px'; c.style.top = f(P[i][1] - ch / 2) + 'px';
      c.style.setProperty('--rot', f(P[i][2] * (1 + (i % 3) * .45)) + 'deg');
    });
    board.style.height = Math.ceil(H) + 'px';
    svg.setAttribute('viewBox', '0 0 ' + Math.round(W) + ' ' + Math.ceil(H));
    svg.innerHTML = stems.concat(curls).map(function (d) { return '<path class="st" d="' + d + '"/><path class="st2" d="' + d + '"/>'; }).join('') + leaves.join('');
  }

  /* ---------- Disco View-Master con todos los proyectos de la categoría ----------
     Pedido de Sol: llegar rápido a cualquier proyecto sin bajar por todo el tablero (refs "The Crux" y "this is my memory").
     Las portadas van en las ventanitas de un disco de visor; la que pasa arriba, bajo la flecha, es la elegida
     y su nombre aparece en el centro. v25: gira solo y despacito todo el tiempo (sin flechas), se frena con el mouse
     encima y se puede arrastrar con inercia; el nombre se achica solo para que nunca se salga del centro. */
  function renderReel(list, cat) {
    var host = $('#reel');
    if (!host || list.length < 3) return;
    var n = list.length, step = 360 / n;
    host.innerHTML =
      '<div class="vm"><div class="vm__disc">' +
        list.map(function (p, i) {
          var r = 'rotate(' + (i * step).toFixed(3) + 'deg)';
          return '<a class="vm__win" href="' + projectUrl(p) + '" data-i="' + i + '" draggable="false" style="--r:' + r + '">' +
              imgTag(p.slug, p.portada || photos(p)[0], { size: 'sm', sizes: '160px', alt: p.titulo, lazy: false }) + '</a>' +
            '<span class="vm__no" aria-hidden="true" style="--r:' + r + '">' + (i + 1) + '</span>' +
            '<span class="vm__slot" aria-hidden="true" style="--r:rotate(' + ((i + .5) * step).toFixed(3) + 'deg)"></span>';
        }).join('') +
        '<span class="vm__hole" aria-hidden="true"></span>' +
      '</div>' +
      // el disco sale de su sobre de papel (refs "Charm" y "Staff Picks"): así el corte de abajo tiene sentido
      // v25: impreso en el sobre, algo que se entienda (antes decía "Reel 01 · 13 views" y no se entendía)
      '<div class="vm__sleeve"><div class="vm__pocket">' +
        '<svg class="vm__folds" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="vm__edge" d="M0 0L50 37L100 0"/><path d="M0 100L30 60M100 100L70 60"/></svg>' +
        '<span class="trace trace--heart vm__heart" aria-hidden="true"></span>' +
        '<span class="vm__print"><b>' + n + ' projects</b><i>elegí una foto para verla</i></span>' +
      '</div></div>' +
      '<div class="vm__center">' +
        '<svg class="vm__arrow" viewBox="0 0 24 60" aria-hidden="true"><path d="M12 58V10M5 20l7-16 7 16z"/></svg>' +
        '<a class="vm__title" href="#"></a>' +
      '</div></div>';
    host.parentNode.classList.add('has-reel');
    // borde de encaje negro que cae sobre el tablero rosa (como en las otras uniones negro/rosa del sitio)
    host.parentNode.insertAdjacentHTML('afterend', '<div class="reel-hem" aria-hidden="true"><span class="hem hem--dark"></span></div>');

    var vm = $('.vm', host), disc = $('.vm__disc', host), wins = $$('.vm__win', host), title = $('.vm__title', host);
    var theta = 0, active = -1, hover = false, drag = null, moved = false, onScreen = true, raf = 0, last = 0;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var CRUISE = -step / 4.5;   // grados por segundo: pasa un proyecto por la flecha cada 4,5 s
    var speed = reduce ? 0 : CRUISE;

    function norm(a) { a %= 360; return a > 180 ? a - 360 : a < -180 ? a + 360 : a; }
    // el nombre se achica hasta entrar en dos renglones dentro del centro del disco
    // (cuenta los renglones de verdad: la Beth Ellen tiene trazos tan altos que el alto de la caja engaña)
    function lines() {
      var rg = document.createRange(), tops = {};
      rg.selectNodeContents(title);
      Array.prototype.forEach.call(rg.getClientRects(), function (q) { tops[Math.round(q.top)] = 1; });
      return Object.keys(tops).length;
    }
    function fit() {
      title.style.fontSize = '';
      var fs = parseFloat(getComputedStyle(title).fontSize);
      while (fs > 12 && (title.scrollWidth > title.clientWidth + 1 || lines() > 2)) { fs *= .92; title.style.fontSize = fs.toFixed(1) + 'px'; }
    }
    function setActive() {
      var f = ((Math.round(-theta / step) % n) + n) % n;
      if (f === active) return;
      if (active >= 0) wins[active].classList.remove('is-active');
      active = f; wins[f].classList.add('is-active');
      title.textContent = list[f].titulo; title.href = projectUrl(list[f]);
      fit();
      if (title.animate && !reduce) title.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: 'ease-out' });
    }
    function paint() { disc.style.transform = 'rotate(' + theta.toFixed(3) + 'deg)'; setActive(); }
    // gira todo el tiempo; con el mouse encima se frena suave y al irse vuelve a arrancar
    function tick(t) {
      var dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
      if (!drag) {
        var want = hover || reduce ? 0 : CRUISE;
        speed += (want - speed) * Math.min(1, dt * 1.8);
        theta += speed * dt;
      }
      paint();
      raf = onScreen ? requestAnimationFrame(tick) : 0;
    }
    function start() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }

    vm.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
    vm.addEventListener('pointerleave', function () { hover = false; });
    // arrastrar: el disco sigue al dedo alrededor de su centro y al soltar sigue girando por inercia hasta volver a su ritmo
    function ang(e) { var r = disc.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; }
    vm.addEventListener('pointerdown', function (e) {
      moved = false;
      if (e.button) return;
      drag = { x: e.clientX, y: e.clientY, a: ang(e), t: performance.now() };
    });
    vm.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) { moved = true; try { vm.setPointerCapture(e.pointerId); } catch (err) {} vm.classList.add('is-drag'); drag.a = ang(e); drag.t = performance.now(); return; }
      if (!moved) return;
      var a = ang(e), tn = performance.now(), d = norm(a - drag.a);
      theta += d;
      speed = speed * .5 + d / Math.max(.012, (tn - drag.t) / 1000) * .5;
      drag.a = a; drag.t = tn;
    });
    function endDrag() {
      if (!drag) return;
      drag = null; vm.classList.remove('is-drag');
      speed = Math.max(-step * 2.5, Math.min(step * 2.5, speed));   // inercia, sin que salga disparado
    }
    vm.addEventListener('pointerup', endDrag);
    vm.addEventListener('pointercancel', endDrag);
    // si fue un arrastre, no abre el proyecto que quedó bajo el dedo
    vm.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    // con teclado: la foto enfocada sube a la flecha
    wins.forEach(function (w, i) { w.addEventListener('focus', function () { theta += norm(-i * step - theta); speed = 0; paint(); }); });

    paint(); start();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 150); });
    // medir de nuevo cuando carga la Beth Ellen (con la letra de reemplazo, que es más ancha, se achicaba de más)
    if (document.fonts && document.fonts.load) document.fonts.load('400 32px "Beth Ellen"').then(fit, fit);
    window.addEventListener('load', fit);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; if (onScreen) start(); }).observe(host);
  }
  /* ==========================================================================
     PÁGINA DE PROYECTO (v18): cada proyecto tiene su propio diseño (window.DISENOS en proyectos.js)
     refs "REFERENCIAS 3/PROYECTOS REFERENCIA": the cure · Flavia Romano · @i8heart · download 98 y 99
     ========================================================================== */
  // los videos de Adobe arrancan solos, en silencio y en loop (con los controles se les puede dar sonido)
  function autoplayUrl(u) { return u.replace(/&?lazyLoading=true/, '') + '&autoplay=true&muted=true&loop=true'; }
  function orient(slug, n) { var r = ratio(slug, n); return r > 1.15 ? 'L' : r < .87 ? 'P' : 'S'; }

  var BUILD = {
    // pantalla con el video andando + tira de película con las fotos
    film: function (X) {
      var frames = X.ph.map(function (n, k) {
        return '<li>' + X.shot(n, { cls: 'pj-film__frame', sizes: '(max-width: 760px) 70vw, 28vw' }) + '<span class="pj-film__no" aria-hidden="true">' + pad(k + 1) + 'A</span></li>';
      }).join('');
      return '<header class="pj-film__head">' + X.crumbs + X.title() + X.div + X.meta + '</header>' +
        '<div class="pj-film__stage">' +
          '<div class="pj-film__screen">' + (X.video ? '<div class="pj-film__video"><iframe data-src="' + esc(autoplayUrl(X.video.video)) + '" title="Video — ' + esc(X.p.titulo) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>' : '') +
            '<p class="pj-film__rec label" aria-hidden="true"><i></i>Now playing</p></div>' +
          '<aside class="pj-film__side">' + X.env + X.desc + X.credits + X.textos + '</aside>' +
        '</div>' +
        (frames ? '<ol class="pj-film__strip">' + frames + '</ol>' : '');
    },

    // hoja de expediente: anillos, fotos pinchadas y un hilo que las une (ref "the cure")
    dossier: function (X) {
      // [columna desde, columna hasta, giro, margen arriba %] y fila de cada lugar
      // v28 · la información va intercalada con las fotos (pedido de la profe): en cada renglón de la hoja,
      // una foto de un lado y un texto del otro, alternando; lo que sobra se acomoda de a dos
      var text = X.desc || X.env, notes = (X.desc ? X.env : '') + X.credits + X.textos, T = [];
      if (text) T.push('<div class="pj-dossier__text">' + text + '</div>');
      if (notes) T.push('<div class="pj-dossier__notes">' + notes + '</div>');
      X.takeSecs().forEach(function (s) { T.push('<div class="pj-dossier__sec">' + s + '</div>'); });
      var L = [1, 7], Rr = [7, 13], rots = [-3, 2.5, -2, 2, 1.5, -2.5], body = '', row = 2, pi = 0, ti = 0, k = 0;
      function ph(side, r) {
        var n = X.ph[pi], c = side ? Rr : L, P = orient(X.p.slug, n) === 'P';
        if (P) c = side ? [8, 12] : [2, 7];   // las verticales, un poco más angostas
        pi++;
        return X.shot(n, { cls: 'pj-dossier__ph', sizes: '(max-width: 760px) 90vw, 40vw',
          style: 'grid-area:' + r + ' / ' + c[0] + ' / auto / ' + c[1] + ';--r:' + rots[(pi - 1) % 6] + 'deg', before: '<span class="pin" aria-hidden="true"></span>' });
      }
      function tx(side, r) { var c = side ? [8, 13] : [1, 6]; return T[ti++].replace('>', ' style="grid-area:' + r + ' / ' + c[0] + ' / auto / ' + c[1] + '">'); }
      while (pi < X.ph.length || ti < T.length) {
        var side = k % 2;   // de qué lado va la foto en este renglón
        if (pi < X.ph.length && ti < T.length) body += ph(side, row) + tx(1 - side, row);
        else if (pi < X.ph.length) { body += ph(0, row); if (pi < X.ph.length) body += ph(1, row); }
        else { body += tx(0, row); if (ti < T.length) body += tx(1, row); }
        row++; k++;
      }
      return '<div class="pj-dossier__bg" aria-hidden="true">' + imgTag(X.p.slug, X.cover, { size: 'md', sizes: '100vw' }) + '</div>' +
        '<div class="pj-dossier__sheet pj-dossier__sheet--weave">' +
          '<span class="pj-dossier__rings" aria-hidden="true"><i></i><i></i></span>' +
          '<svg class="pj-thread" aria-hidden="true"><defs><radialGradient id="pinG" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fffafc"/><stop offset=".35" stop-color="#f4c2d7"/><stop offset="1" stop-color="#8d5f72"/></radialGradient></defs><path/><g class="pj-thread__pins"></g></svg>' +
          '<header class="pj-dossier__head" style="grid-area:1 / 1 / auto / -1">' + X.crumbs + '<p class="pj-type">Project file · Nº ' + pad(X.no) + '</p>' + X.title() + X.meta + '</header>' +
          body +
        '</div>';
    },

    // collage: fotos grandes sobre papeles de color, empapelado de adornos y nota con los créditos (ref "Flavia Romano")
    scrap: function (X) {
      var backs = { noir: ['var(--c2)', 'var(--c1)', 'var(--c3)'], rosa: ['var(--c1)', 'var(--c5)', 'var(--cream)'], crema: ['var(--c2)', 'var(--ink)', 'var(--c3)'], malva: ['var(--c1)', 'var(--ink)', 'var(--c2)'] }[X.tone];
      // v19 · compacto: fotos más chicas, de a tres o cuatro por fila, para verlo entero de un paneo
      var offs = [0, 7, -3, 5, -5, 3], rots = [-1.5, 1.2, -.8, 1.8, -1.2, .6];
      var items = X.ph.map(function (n, k) {
        var span = orient(X.p.slug, n) === 'P' ? 3 : 4;
        return X.shot(n, { cls: 'pj-scrap__ph', sizes: '(max-width: 760px) 92vw, ' + (span === 3 ? 22 : 30) + 'vw',
          style: 'grid-column:span ' + span + ';margin-top:' + offs[k % 6] + '%;--r:' + rots[k % 6] + 'deg;--back:' + backs[k % 3],
          before: k % 4 === 1 ? '<span class="clip" aria-hidden="true" style="top:-22px;left:28px"></span>' : '' });
      });
      // v28 · los textos van entre las fotos: la descripción y cada bloque de información, repartidos parejo
      var T = (X.desc ? ['<div class="pj-scrap__in pj-scrap__in--desc">' + X.desc + '</div>'] : []).concat(X.takeSecs().map(function (s) { return '<div class="pj-scrap__in">' + s + '</div>'; }));
      for (var t = T.length - 1; t >= 0; t--) items.splice(Math.min(items.length, Math.max(1, Math.round((t + 1) * X.ph.length / (T.length + 1)))), 0, T[t]);
      var shots = items.join('');
      var info = X.env + X.textos;
      return '<div class="pj-scrap__grid">' +
          '<div class="pj-scrap__card"><span class="pj-scrap__patch" aria-hidden="true"></span>' +
            '<div class="pj-scrap__note torn">' + X.crumbs + X.title() + X.div + X.meta + X.credits + '</div></div>' +
          shots +
        '</div>' +
        (info ? '<div class="pj-scrap__info">' + info + '</div>' : '');
    },

    // una foto gigante de fondo y las demás chiquitas encima, numeradas (ref "@i8heart"); al pasar por una, pasa al fondo
    feature: function (X) {
      var n = X.ph.length, letters = X.tone === 'malva', big = X.hero;
      var thumbs = X.ph.map(function (m, k) {
        var x = n > 1 ? 8 + 82 * k / (n - 1) : 50, y = n > 7 ? (k % 2 ? 74 : 54) + 4 * Math.sin(k * 1.7) : 64 + 9 * Math.sin(k * 1.3);
        return '<li class="pj-feat__t" style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%;--r:' + (((k * 37) % 9) - 4) + 'deg">' +
          X.shot(m, { cls: 'pj-feat__shot', size: 'sm', sizes: '140px', after: letters ? '<span class="pj-feat__x" aria-hidden="true"></span>' : '' }) +
          '<span class="pj-feat__tag' + (n > 7 && !(k % 2) ? ' is-up' : '') + '" aria-hidden="true">[' + (letters ? 'abcdefghijklmnopqrst'[k] : k + 1) + ']</span></li>';
      }).join('');
      var index = [X.cat, X.p.anio].concat(X.p.creditos || []).map(esc).join(' <i>○</i> ');
      var info = X.desc + X.env + X.textos;
      return '<div class="pj-feat__hero' + (n > 10 ? ' is-many' : '') + '">' +
          '<div class="pj-feat__bg" aria-hidden="true">' + imgTag(X.p.slug, big, { cls: 'is-on', size: 'lg', sizes: '100vw', eager: true }) + '<img alt=""></div>' +
          '<div class="pj-feat__veil" aria-hidden="true"></div>' +
          '<div class="pj-feat__head">' + X.crumbs + '<div class="pj-feat__tt">' + firulete('rulos', 'color:var(--white)') + X.title() + firulete('rulos', 'color:var(--white);transform:scaleX(-1)') + '</div>' + X.meta + '</div>' +
          '<ol class="pj-feat__thumbs">' + thumbs + '</ol>' +
          '<p class="pj-feat__index">' + index + '</p>' +
        '</div>' +
        (info ? '<div class="pj-feat__info">' + info + '</div>' : '');
    },

    // pliego con fotos de esquinas redondeadas en escalera, una más alta (ref "download 98")
    gallery: function (X) {
      var total = X.ph.length;
      // banda de 9 fotos en 6 columnas: arriba 4 + una alta; abajo 3 corridas + una suelta (las bandas se espejan)
      var B = [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5, 1], [2, 2], [2, 3], [2, 4], [2, 6]];
      function grid(list, flip) {
        var n = list.length, row = n <= 4;
        var tiles = list.map(function (m, k) {
          if (!row) {
            var band = Math.floor(k / 9), j = k % 9, full = n - band * 9 >= 9, b = B[j];
            var col = full ? b[1] : (n - band * 9 <= 2 ? 3 + j : b[1]), tall = full && b[2];
            if ((band + flip) % 2) col = 7 - col;
            var r = band * 2 + b[0];
            return X.shot(m, { cls: 'pj-gal__tile' + (tall ? ' is-tall' : ''), sizes: '(max-width: 760px) 33vw, 18vw', style: 'grid-area:' + r + ' / ' + col + ' / ' + (r + (tall ? 2 : 1)) + ' / ' + (col + 1) });
          }
          return X.shot(m, { cls: 'pj-gal__tile', sizes: '(max-width: 760px) 90vw, 30vw' });
        }).join('');
        return '<div class="pj-gal__grid' + (row ? ' is-row' : '') + '" style="--n:' + n + '">' + tiles + '</div>';
      }
      // v28 · si hay bloques de información, las fotos se reparten en tandas y cada bloque va entre dos tandas
      var secs = X.takeSecs(), G = secs.length + 1, sheet = '', at = 0;
      for (var g = 0; g < G; g++) {
        var to = Math.round((g + 1) * total / G);
        sheet += grid(X.ph.slice(at, to), g) + (secs[g] ? '<div class="pj-gal__sec pj-gal__sec--' + (g % 2) + '">' + secs[g] + '</div>' : '');
        at = to;
      }
      var n = total;
      return '<header class="pj-gal__head"><div>' + X.crumbs + X.title() + X.div + X.meta + '</div><div class="pj-gal__about">' + X.desc + X.credits + X.textos + '</div>' + X.env + '</header>' +
        '<div class="pj-gal__sheet">' +
          '<span class="trace trace--esq-tl" aria-hidden="true"></span><span class="trace trace--esq-br" aria-hidden="true"></span>' +
          sheet +
          '<p class="pj-gal__ed" aria-hidden="true">' + X.p.anio + ' · ' + n + (n === 1 ? ' photo' : ' photos') + '</p>' +
          '<span class="pj-gal__sig" aria-hidden="true">' + LOGO + '</span>' +
        '</div>';
    },

    // las fotos hacen de marco alrededor del texto (ref "download 99")
    frame: function (X) {
      var n = X.ph.length, C = n >= 16 ? 7 : 5, R = Math.max(3, 2 + Math.ceil((n - 2 * C) / 2));
      var ring = [], c, r;
      for (c = 1; c <= C; c++) ring.push([1, c]);
      for (r = 2; r < R; r++) ring.push([r, C]);
      for (c = C; c >= 1; c--) ring.push([R, c]);
      for (r = R - 1; r > 1; r--) ring.push([r, 1]);
      var P = ring.length;
      var tiles = X.ph.map(function (m, k) {
        var at = ring[Math.floor(k * P / n)], s = (.68 + ((k * 37) % 30) / 100).toFixed(2);
        return X.shot(m, { cls: 'pj-frame__ph', sizes: '(max-width: 760px) 33vw, 14vw',
          style: 'grid-area:' + at[0] + ' / ' + at[1] + ';--s:' + s + ';--js:' + ['start', 'center', 'end'][k % 3] + ';--as:' + ['end', 'center', 'start'][(k * 2) % 3] });
      }).join('');
      return '<div class="pj-frame__sheet" style="--c:' + C + '">' + tiles +
          '<div class="pj-frame__center" style="grid-area:2 / 2 / ' + R + ' / ' + C + '">' + X.crumbs + X.title() + X.div + X.meta + X.desc + X.credits + X.textos +
            // v28 · la información queda en el centro, rodeada por las fotos
            X.takeSecs().map(function (s) { return '<div class="pj-frame__sec">' + s + '</div>'; }).join('') + '</div>' +
        '</div>' + (X.env ? '<div class="pj-frame__env">' + X.env + '</div>' : '');
    },

    // doble página de revista (ref "download 91"): foto grande en arco con el título, y las demás numeradas con esquinas redondeadas
    editorial: function (X) {
      var portraits = X.ph.filter(function (n) { return orient(X.p.slug, n) === 'P'; }).sort(function (a, b) { return dims(X.p.slug, b)[0] - dims(X.p.slug, a)[0]; });
      var arch = portraits[0] || X.cover, rest = X.ph.filter(function (n) { return n !== arch; }), num = 0, folio = 0;
      function page(inner, cls) { folio++; return '<div class="pj-ed__page' + (cls ? ' ' + cls : '') + '">' + inner + '<span class="pj-ed__folio" aria-hidden="true">' + (folio % 2 ? folio + ' · ' + esc(X.p.titulo) : esc(X.p.titulo) + ' · ' + folio) + '</span></div>'; }
      function grid(list) {
        return '<div class="pj-ed__grid">' + list.map(function (n, j) {
          num++;
          return '<figure class="pj-ed__item pj-ed__item--' + j + '"><span class="pj-ed__no" aria-hidden="true">' + num + '</span>' + X.shot(n, { cls: 'pj-ed__ph', sizes: '(max-width: 760px) 45vw, 20vw' }) + '</figure>';
        }).join('') + '</div>';
      }
      var groups = []; for (var i = 0; i < rest.length; i += 6) groups.push(rest.slice(i, i + 6));
      var titlePage = page('<div class="pj-ed__arch">' + X.shot(arch, { cls: 'pj-ed__archph', size: 'lg', sizes: '(max-width: 760px) 90vw, 36vw' }) + '</div>' +
        '<div class="pj-ed__titleblock">' + X.crumbs + X.title() + X.div + X.meta + '</div>' +
        (X.credits ? '<div class="pj-ed__box">' + X.credits + '</div>' : '') + X.desc + X.env + X.textos, 'pj-ed__page--title');
      var pages = [page(grid(groups[0] || [])), titlePage];
      for (var g = 1; g < groups.length; g++) pages.push(page(grid(groups[g])));
      var out = '';
      for (var s = 0; s < pages.length; s += 2) out += '<div class="pj-ed__spread">' + pages[s] + (pages[s + 1] || '<div class="pj-ed__page pj-ed__page--blank"></div>') + '</div>';
      return out;
    },

    // revista de papel que se hojea (El plumero)
    revista: function (X) {
      return '<header class="pj-mag__head">' + X.crumbs + X.title() + X.div + X.meta + X.desc + X.credits + '</header>' +
        '<div class="pj-mag">' +
          '<div class="pj-mag__book" role="group" aria-roledescription="revista" aria-label="' + esc(X.p.titulo) + '" tabindex="0"></div>' +
          '<div class="pj-mag__ui">' +
            '<button class="nb-btn pj-mag__prev" type="button" aria-label="Página anterior">←</button>' +
            '<span class="pj-mag__count label" aria-live="polite"></span>' +
            '<button class="nb-btn pj-mag__next" type="button" aria-label="Página siguiente">→</button>' +
            '<button class="btn pj-mag__zoom" type="button" data-index="0">Zoom ⤢</button>' +
          '</div>' +
          '<p class="pj-mag__hint">Tocá la página, usá las flechas o deslizá para pasar las hojas</p>' +
        '</div>';
    },

    // una sola obra enmarcada, con su cartelito de museo
    single: function (X) {
      return '<div class="pj-single__wall">' +
          '<figure class="pj-single__frame"><span class="clip" aria-hidden="true" style="top:-26px;left:50%;margin-left:-9px"></span><span class="pj-single__mat">' + X.shot(X.ph[0], { sizes: '(max-width: 760px) 80vw, 40vw' }) + '</span></figure>' +
          '<div class="pj-single__label">' + X.crumbs + X.title() + X.div + X.meta + X.desc + X.credits + X.env + X.textos + '</div>' +
        '</div>';
    }
  };

  function renderProject() {
    var root = $('#project');
    if (!root) return;
    var p = bySlug(new URLSearchParams(location.search).get('p'));
    if (!p) { location.replace('404.html'); return; }
    var siblings = PROYECTOS.filter(function (x) { return x.categoria === p.categoria; });
    var next = siblings[(siblings.indexOf(p) + 1) % siblings.length];
    var ph = photos(p), cat = CATEGORIAS[p.categoria] || '', catUrl = CAT_PAGES[p.categoria];
    var dis = (window.DISENOS || {})[p.slug] || ['scrap', 'rosa'];
    document.title = p.titulo + ' — Sol Di Gaeta';
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', ((p.descripcion && p.descripcion[0]) || (cat + ' · ' + p.anio + ' · Sol Di Gaeta')).slice(0, 160));

    // Sobre ya abierto: la carta asoma con el título y el comienzo del texto; al pasar el mouse sube
    var s0 = p.carta && p.carta.secciones && p.carta.secciones[0];
    var env = p.carta ? '<div class="envelope">' +
        '<button class="env" type="button" aria-haspopup="dialog" aria-label="Leer la carta: ' + esc(p.carta.titulo) + '">' +
          '<span class="env__flap"><span class="trace trace--heart"></span></span><span class="env__back"></span>' +
          '<span class="env__letter">' + adorno(5, 'color:var(--c5)') +
            '<span class="env__title">' + esc(p.carta.titulo) + '</span>' +
            (s0 ? (s0.t && s0.t !== p.carta.titulo ? '<span class="env__sub">' + esc(s0.t) + '</span>' : '') + '<span class="env__text">' + esc(s0.p[0].replace(/\*\*/g, '')) + '</span>' : '') +
          '</span>' +
          // bolsillo impreso como sello (ref "download 96"): letra chica a los costados y el título en script cortado por el borde
          '<span class="env__front"><span class="env__type">Read<br>the<br>letter</span>' +
            '<span class="env__type env__type--r">By<br>' + esc(p.carta.firma || 'Sol Di Gaeta').replace(/, /g, '<br>') + '</span>' +
            '<span class="env__script' + (p.carta.titulo.length > 12 ? ' is-long' : '') + '">' + esc(p.carta.titulo) + '</span></span>' +
        '</button></div>' : '';
    var longT = p.titulo.split(' ').some(function (w) { return w.length > 9; }) || p.titulo.length > 16;
    // la foto grande: la apaisada de mejor calidad (o la portada)
    var hero = ph.filter(function (n) { return orient(p.slug, n) === 'L'; }).sort(function (a, b) { return dims(p.slug, b)[0] - dims(p.slug, a)[0]; })[0] || p.portada || ph[0];
    var X = {
      p: p, ph: ph, cat: cat, tone: dis[1], no: siblings.indexOf(p) + 1, cover: p.portada || ph[0], hero: hero,
      video: p.medios.filter(function (m) { return typeof m !== 'string'; })[0],
      crumbs: '<nav class="crumbs label" aria-label="Ubicación"><a class="link-underline" href="index.html">Home</a><span aria-hidden="true">/</span><a class="link-underline" href="' + catUrl + '">' + esc(cat) + '</a></nav>',
      title: function () { return (p.bajada ? '<p class="pj-kicker">' + esc(p.bajada) + '</p>' : '') + '<h1 class="pj-title' + (longT ? ' is-long' : '') + '">' + esc(p.titulo) + '</h1>'; },
      div: adorno(17, ''),
      // sin la categoría: ya está en las migas de arriba
      meta: '<p class="pj-meta label"><span>' + p.anio + '</span><span>' + ph.length + (dis[0] === 'revista' ? ' pages' : ph.length === 1 ? ' photo' : ' photos') + '</span></p>',
      // texto compacto como en About: alineado a la izquierda, con las ideas clave en negrita
      desc: (p.descripcion && p.descripcion.length) ? '<div class="pj-desc' + (p.descripcion.join(' ').length > 600 ? ' is-long' : '') + '">' + p.descripcion.map(function (t) { return '<p>' + rich(t) + '</p>'; }).join('') + '</div>' : '',
      credits: (p.creditos && p.creditos.length) ? '<dl class="pj-credits"><dt>Credits</dt>' + p.creditos.map(function (c) { return '<dd>' + esc(c) + '</dd>'; }).join('') + '</dl>' : '',
      textos: (p.textos || []).map(function (t) { return '<p class="pj-note">' + esc(t) + '</p>'; }).join(''),
      env: env,
      // bloques de información del proyecto: el diseño que los intercala entre las fotos se los lleva; si nadie los pide, van al final
      secs: infoBlocks(p), secsUsed: false,
      takeSecs: function () { this.secsUsed = true; return this.secs; },
      shot: function (n, o) {
        o = o || {};
        var i = ph.indexOf(n);
        return '<button type="button" class="shot' + (o.cls ? ' ' + o.cls : '') + '" data-index="' + i + '" data-o="' + orient(p.slug, n) + '"' + (o.style ? ' style="' + o.style + '"' : '') + ' aria-label="Ampliar foto ' + (i + 1) + ' de ' + ph.length + '">' +
          (o.before || '') + imgTag(p.slug, n, { size: o.size || 'md', sizes: o.sizes || '50vw', alt: p.titulo + ' — foto ' + (i + 1) + ' de ' + ph.length }) + (o.after || '') + '</button>';
      }
    };
    var built = BUILD[dis[0]](X);
    root.innerHTML =
      '<div class="pj pj--' + dis[0] + ' pj-t--' + dis[1] + '">' + built + (X.secsUsed ? '' : moreInfo(X.secs)) + '</div>' +
      '<nav class="project-nav" aria-label="Más proyectos">' +
        '<a class="next" href="' + projectUrl(next) + '"><span class="label">Next project</span>' +
          '<span class="next__media polaroid">' + imgTag(next.slug, next.portada || photos(next)[0], { size: 'sm', sizes: '220px' }) + '</span>' +
          '<span class="next__title">' + esc(next.titulo) + '</span></a>' +
        '<div class="project-nav__links"><a class="btn" href="' + catUrl + '">← ' + esc(cat) + '</a></div>' +
      '</nav>';
    initLightbox(p, ph);
    if (p.carta) initLetter(p.carta, $('.env'));
    initVideos(root);
    initThread($('.pj-dossier__sheet', root));
    initFeature(root, p, ph);
    initMagazine(root, p, ph);
  }

  /* ---------- Más info del proyecto (de sus presentaciones): bloques numerados como en una revista,
     recortes de papel con datos, frases clave en globitos y la paleta de color ---------- */
  function infoBlocks(p) {
    var out = (p.info || []).map(function (s, k) {
      // el papel va rasgado abajo y la sombra la pone el contenedor (así sigue la forma del recorte)
      return '<article class="pj-sec pj-sec--' + (k % 3) + '"><div class="pj-sec__paper torn">' +
        '<h2 class="pj-sec__head"><span class="pj-sec__no" aria-hidden="true">' + (k + 1) + '</span><span class="pj-sec__t">' + esc(s.t) + '</span></h2>' +
        s.p.map(function (t) { return '<p>' + rich(t) + '</p>'; }).join('') +
        (s.paleta ? '<p class="pj-sec__palette" aria-label="Paleta de color">' + s.paleta.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</p>' : '') +
      '</div></article>';
    });
    if (p.datos) out.push('<div class="pj-sec pj-sec--data"><dl class="pj-data torn">' + p.datos.map(function (d) { return '<div><dt>' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd></div>'; }).join('') + '</dl></div>');
    // (los globitos con frases clave se sacaron: a Sol no le gustaron)
    return out;
  }
  function moreInfo(blocks) {
    if (!blocks.length) return '';
    return '<section class="pj-more" aria-label="Más sobre el proyecto"><span class="cut cut--divisor inflow pj-more__cut" aria-hidden="true"><i></i></span><div class="pj-more__grid">' + blocks.join('') + '</div></section>';
  }

  /* ---------- Revista que se hojea (El plumero): doble página en compu, una página en el celu ---------- */
  function initMagazine(root, p, ph) {
    var book = $('.pj-mag__book', root);
    if (!book) return;
    var prev = $('.pj-mag__prev', root), next = $('.pj-mag__next', root), count = $('.pj-mag__count', root), zoom = $('.pj-mag__zoom', root);
    var mq = window.matchMedia('(max-width: 860px)'), single, leaves, state = 0, max;
    function face(i, side) {
      if (i == null || i >= ph.length) return '<div class="pj-mag__face pj-mag__face--' + side + ' is-blank"></div>';
      return '<div class="pj-mag__face pj-mag__face--' + side + '"><img data-src="' + src(p.slug, ph[i], 'md') + '" alt="' + esc(p.titulo) + ' — página ' + (i + 1) + '" width="1400" height="1981"></div>';
    }
    function build(keep) {
      single = mq.matches;
      var n = single ? ph.length : Math.ceil(ph.length / 2), html = '';
      for (var i = 0; i < n; i++) html += '<div class="pj-mag__leaf">' + (single ? face(i, 'front') + face(null, 'back') : face(2 * i, 'front') + face(2 * i + 1, 'back')) + '</div>';
      book.innerHTML = html;
      book.classList.toggle('is-single', single);
      leaves = $$('.pj-mag__leaf', book);
      // con cantidad impar de páginas, la última queda a la derecha y ahí termina
      max = single ? leaves.length - 1 : leaves.length - (ph.length % 2);
      state = Math.max(0, Math.min(max, keep || 0));
      update(true);
    }
    // página visible (la de la derecha en compu)
    function pageNow() { return single ? state : Math.min(ph.length - 1, Math.max(0, 2 * state - (state === leaves.length ? 1 : 0))); }
    function update(instant) {
      leaves.forEach(function (l, i) {
        var flipped = i < state, was = l.classList.contains('is-flipped');
        l.classList.toggle('is-flipped', flipped);
        var z = flipped ? i + 1 : leaves.length - i;
        if (was !== flipped && !instant) { l.style.zIndex = 200; setTimeout(function () { l.style.zIndex = z; }, 800); } else l.style.zIndex = z;
        // sólo se cargan las hojas cercanas
        if (Math.abs(i - state) <= 2) $$('img[data-src]', l).forEach(function (img) { img.src = img.getAttribute('data-src'); img.removeAttribute('data-src'); });
      });
      book.classList.toggle('is-start', !single && state === 0);
      book.classList.toggle('is-end', !single && state === leaves.length);
      prev.disabled = state === 0; next.disabled = state === max;
      var a = single ? state : 2 * state - 1, b = single ? -1 : 2 * state;
      var shown = [a, b].filter(function (x) { return x >= 0 && x < ph.length; }).map(function (x) { return pad(x + 1); });
      count.textContent = shown.join('–') + ' / ' + ph.length;
      zoom.setAttribute('data-index', pageNow());
    }
    function go(s) { s = Math.max(0, Math.min(max, s)); if (s === state) return; state = s; update(false); }
    prev.addEventListener('click', function () { go(state - 1); });
    next.addEventListener('click', function () { go(state + 1); });
    var swiped = false;
    book.addEventListener('click', function (e) {
      if (swiped) { swiped = false; return; }
      var r = book.getBoundingClientRect();
      go(state + (single || e.clientX - r.left > r.width / 2 ? 1 : -1));
    });
    book.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(state + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(state - 1); e.preventDefault(); }
    });
    var x0 = null;
    book.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    book.addEventListener('pointerup', function (e) { if (x0 !== null && Math.abs(e.clientX - x0) > 40) { swiped = true; go(state + (e.clientX < x0 ? 1 : -1)); } x0 = null; });
    mq.addEventListener('change', function () { build(single ? Math.ceil(state / 2) : state * 2); });
    build(0);
  }

  /* ---------- Video: se carga (y arranca) al acercarse a la pantalla ---------- */
  function initVideos(ctx) {
    var fr = $$('iframe[data-src]', ctx);
    function load(f) { if (!f.getAttribute('src')) f.src = f.getAttribute('data-src'); }
    if (!fr.length) return;
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); o.unobserve(e.target); } }); }, { rootMargin: '300px' });
      fr.forEach(function (f) { o.observe(f); });
    }
    setTimeout(function () { fr.forEach(function (f) { if (f.getBoundingClientRect().top < window.innerHeight * 1.5) load(f); }); }, 700);
  }

  /* ---------- Expediente: hilo que pasa por los alfileres de cada foto, con un rulito en algunos ---------- */
  function initThread(sheet) {
    if (!sheet) return;
    var svg = $('.pj-thread', sheet), path = $('path', svg), pinsG = $('.pj-thread__pins', svg), queued = false;
    function pos(el) { var x = el.offsetWidth / 2, y = el.offsetHeight / 2; while (el && el !== sheet) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return [x, y]; }
    function draw() {
      queued = false;
      var pts = $$('.pin', sheet).map(pos), w = sheet.offsetWidth, h = sheet.offsetHeight;
      if (!pts.length || !w) return;
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      var prev = [w * .3, -40], d = 'M' + prev.join(' ');
      pts.forEach(function (q, k) {
        var s = k % 2 ? 1 : -1;
        d += ' Q' + ((prev[0] + q[0]) / 2 + s * 110).toFixed(1) + ' ' + ((prev[1] + q[1]) / 2).toFixed(1) + ' ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
        if (k % 2 === 0) d += ' c34 -10 46 28 16 34 c-22 4 -28 -22 -16 -34';
        prev = q;
      });
      d += ' Q' + (prev[0] - 140).toFixed(1) + ' ' + ((prev[1] + h) / 2).toFixed(1) + ' ' + (w * .62).toFixed(1) + ' ' + (h + 40);
      path.setAttribute('d', d);
      pinsG.innerHTML = pts.map(function (q) { return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="8.5"/>'; }).join('');
      svg.style.setProperty('--len', Math.ceil(path.getTotalLength()));
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
    draw();
    $$('img', sheet).forEach(function (img) { if (!img.complete) img.addEventListener('load', queue); });
    window.addEventListener('resize', queue);
    window.addEventListener('load', queue);
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { svg.classList.add('is-drawn'); o.disconnect(); } }, { threshold: .15 });
      o.observe(sheet);
    } else svg.classList.add('is-drawn');
    setTimeout(function () { if (sheet.getBoundingClientRect().top < window.innerHeight) svg.classList.add('is-drawn'); }, 900);
  }

  /* ---------- Foto gigante: al pasar por una miniatura, se funde de fondo ---------- */
  function initFeature(root, p, ph) {
    var bg = $('.pj-feat__bg', root);
    if (!bg) return;
    var imgs = $$('img', bg), on = 0, want = null;
    $$('.pj-feat__shot', root).forEach(function (b) {
      function go() {
        var n = ph[+b.getAttribute('data-index')], url = src(p.slug, n, 'md');
        if (want === url) return;
        want = url;
        var nx = imgs[1 - on];
        nx.onload = function () { if (want !== url) return; nx.classList.add('is-on'); imgs[on].classList.remove('is-on'); on = 1 - on; };
        nx.sizes = '100vw'; nx.srcset = srcset(p.slug, n); nx.src = url;
      }
      b.addEventListener('pointerenter', go);
      b.addEventListener('focus', go);
    });
  }

  /* ---------- About: trabajos como lista de un disco (lado A producción, lado B modelaje) ---------- */
  function renderAboutPage() {
    var box = $('#ab-tracklist');
    if (!box) return;
    var n = 0;
    box.innerHTML = Object.keys(CATEGORIAS).map(function (cat, k) {
      var list = PROYECTOS.filter(function (p) { return p.categoria === cat; });
      return '<p class="ab-cd__side">Side ' + 'AB'[k] + ' · ' + esc(CATEGORIAS[cat]) + '</p><ol class="ab-cd__tracks">' + list.map(function (p) {
        n++; return '<li><span class="no">' + n + '</span><a href="' + projectUrl(p) + '">' + esc(p.titulo) + '</a><span class="yr">' + p.anio + '</span></li>';
      }).join('') + '</ol>';
    }).join('');
    var years = PROYECTOS.map(function (p) { return p.anio; });
    var y = $('#ab-years'); if (y) y.textContent = Math.min.apply(null, years) + ' — ' + Math.max.apply(null, years);
  }

  /* ---------- Sobre mí: "Read more" abre el What i do completo como carta ---------- */
  function renderAbout() {
    var btn = $('.js-read-more'), tpl = $('#whatido-full');
    if (!btn || !tpl) return;
    var ps = $$('p', tpl.content).map(function (p) { return p.textContent && p.innerHTML.replace(/<\/?b>/g, '**').replace(/\s+/g, ' ').trim(); });
    initLetter({ titulo: 'What i do?', secciones: [{ p: ps }], firma: 'Xoxo, Sol' }, btn);
  }

  /* ---------- Carta: se abre y se lee entera (referencias "TEXTOS REFERENCIA") ---------- */
  function initLetter(c, btn) {
    var box = document.createElement('div');
    function rich(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
    box.className = 'letter-box';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', c.titulo); box.setAttribute('hidden', '');
    box.innerHTML =
      '<article class="letter" tabindex="0">' +
        '<span class="lace letter__lace" aria-hidden="true"></span>' +
        '<button class="letter__close link-underline" type="button">Close ✕</button>' +
        '<div class="letter__body">' +
          firulete('esquina', 'width:clamp(60px,9vw,96px);left:14px;top:10px;color:var(--c5)') +
          firulete('esquina', 'width:clamp(60px,9vw,96px);right:14px;top:78px;color:var(--c5)', 'fl-tr') +
          adorno(5, 'color:var(--c5)') +
          '<h2 class="letter__title">' + esc(c.titulo) + '</h2>' +
          (c.secciones || []).map(function (s) {
            return '<section>' + (s.t ? '<h3>' + esc(s.t) + '</h3>' : '<span class="ad ad-17" aria-hidden="true" style="color:var(--c4)"></span>') +
              s.p.map(function (t) { return '<p>' + rich(t) + '</p>'; }).join('') + '</section>';
          }).join('') +
          (c.firma ? '<p class="letter__sign">' + esc(c.firma) + '</p>' : '') +
        '</div>' +
        '<span class="lace letter__lace letter__lace--b" aria-hidden="true"></span>' +
      '</article>';
    document.body.appendChild(box);
    var close = $('.letter__close', box), timer;
    function open() {
      clearTimeout(timer);
      btn.classList.add('is-open');
      timer = setTimeout(function () {
        box.removeAttribute('hidden'); document.body.classList.add('no-scroll');
        setTimeout(function () { box.classList.add('is-open'); $('.letter', box).scrollTop = 0; close.focus(); }, 20);
      }, 380);
    }
    function shut() {
      clearTimeout(timer);
      box.classList.remove('is-open'); document.body.classList.remove('no-scroll');
      timer = setTimeout(function () { box.setAttribute('hidden', ''); btn.classList.remove('is-open'); }, 400);
      btn.focus();
    }
    btn.addEventListener('click', open);
    close.addEventListener('click', shut);
    box.addEventListener('click', function (e) { if (e.target === box) shut(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') shut();
      else if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === close ? $('.letter', box) : close).focus(); }
    });
  }

  /* ---------- Visor ampliado ---------- */
  function initLightbox(p, ph) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Fotos de ' + p.titulo); box.setAttribute('hidden', '');
    box.innerHTML =
      '<div class="lightbox__bar"><span class="t-title">' + esc(p.titulo) + '</span><button class="lightbox__close link-underline" type="button">Close ✕</button></div>' +
      '<div class="lightbox__stage"><img class="lightbox__img" alt="">' +
        '<button class="lightbox__prev" type="button" aria-label="Foto anterior"><span>←</span></button>' +
        '<button class="lightbox__next" type="button" aria-label="Foto siguiente"><span>→</span></button></div>' +
      '<div class="lightbox__foot" aria-live="polite"></div>' +
      (ph.length > 1 ? '<div class="lightbox__thumbs">' + ph.map(function (n, k) {
        return '<button type="button" data-go="' + k + '" aria-label="Ver foto ' + (k + 1) + '"><img src="' + src(p.slug, n, 'sm') + '" alt="" loading="lazy" decoding="async"></button>';
      }).join('') + '</div>' : '');
    document.body.appendChild(box);
    var img = $('.lightbox__img', box), foot = $('.lightbox__foot', box), stage = $('.lightbox__stage', box), thumbs = $$('.lightbox__thumbs button', box);
    var current = 0, lastFocus = null, single = ph.length < 2, timer;
    // la foto se va hacia un costado y la nueva entra desde el otro; se precargan las vecinas
    function show(i, dir) {
      var to = (i + ph.length) % ph.length;
      clearTimeout(timer);
      function swap() {
        current = to;
        var n = ph[current];
        img.style.transition = 'none';
        img.classList.remove('is-out-l', 'is-out-r');
        img.classList.add('is-loading', dir > 0 ? 'is-in-r' : dir < 0 ? 'is-in-l' : 'is-in');
        void img.offsetWidth; img.style.transition = '';
        img.onload = function () { img.classList.remove('is-loading', 'is-in-r', 'is-in-l', 'is-in'); };
        img.sizes = '100vw'; img.srcset = srcset(p.slug, n); img.src = src(p.slug, n, 'lg');
        if (img.complete && img.naturalWidth) img.onload();
        img.alt = p.titulo + ' — foto ' + (current + 1) + ' de ' + ph.length;
        foot.textContent = pad(current + 1) + ' / ' + pad(ph.length);
        thumbs.forEach(function (t, k) { t.setAttribute('aria-current', String(k === current)); });
        if (thumbs[current]) thumbs[current].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
        [1, -1].forEach(function (s) { var pre = new Image(); pre.sizes = '100vw'; pre.srcset = srcset(p.slug, ph[(current + s + ph.length) % ph.length]); });
      }
      if (dir && box.classList.contains('is-open')) { img.classList.add(dir > 0 ? 'is-out-l' : 'is-out-r'); timer = setTimeout(swap, 200); } else swap();
    }
    function open(i, trigger) { lastFocus = trigger || document.activeElement; box.removeAttribute('hidden'); document.body.classList.add('no-scroll'); show(i); requestAnimationFrame(function () { box.classList.add('is-open'); $('.lightbox__close', box).focus(); }); }
    function close() { box.classList.remove('is-open'); document.body.classList.remove('no-scroll'); setTimeout(function () { box.setAttribute('hidden', ''); }, 300); if (lastFocus) lastFocus.focus(); }
    if (single) { $('.lightbox__prev', box).hidden = true; $('.lightbox__next', box).hidden = true; }
    document.addEventListener('click', function (e) { var b = e.target.closest('#project [data-index]'); if (b) open(+b.getAttribute('data-index'), b); });
    $('.lightbox__close', box).addEventListener('click', close);
    $('.lightbox__prev', box).addEventListener('click', function () { show(current - 1, -1); });
    $('.lightbox__next', box).addEventListener('click', function () { show(current + 1, 1); });
    thumbs.forEach(function (t, k) { t.addEventListener('click', function () { if (k !== current) show(k, k > current ? 1 : -1); }); });
    stage.addEventListener('click', function (e) { if (e.target === stage) close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight' && !single) show(current + 1, 1);
      else if (e.key === 'ArrowLeft' && !single) show(current - 1, -1);
      else if (e.key === 'Tab') { var f = $$('button', box).filter(function (x) { return !x.hidden; }); var k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    });
    var x0 = null, y0 = null;
    stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    stage.addEventListener('pointerup', function (e) { if (x0 === null || single) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
  }

  /* ---------- Uniones entre franjas negras y rosas ----------
     Pedido de Sol: que los cambios de color no queden cortados en seco. Recorre las franjas de la página en orden
     y donde una oscura da paso a una clara (o al revés) y no hay encaje, pone uno del color de la franja de arriba. */
  function seams() {
    var main = $('main');
    if (!main) return;
    var seq = [];
    Array.prototype.forEach.call(main.children, function (el) {
      if (el.id === 'project') Array.prototype.push.apply(seq, el.children); else seq.push(el);
    });
    if ($('#contacto')) seq.push($('#contacto'));
    function bgOf(el) {
      for (var e = el; e; e = e.parentElement) {
        var c = getComputedStyle(e).backgroundColor, m = c.match(/[\d.]+/g);
        if (m && !(m.length > 3 && +m[3] < .5)) return { css: c, dark: (.299 * m[0] + .587 * m[1] + .114 * m[2]) / 255 < .3 };
      }
      return { css: 'var(--c1)', dark: false };
    }
    seq = seq.filter(function (el) { return el.offsetHeight > 0 || el.classList.contains('reel-hem'); });
    for (var i = 1; i < seq.length; i++) {
      var a = seq[i - 1], b = seq[i];
      if (a.classList.contains('reel-hem') || b.classList.contains('reel-hem')) continue;   // el disco ya trae el suyo
      var A = bgOf(a), B = bgOf(b);
      if (A.dark === B.dark || $(':scope > .hem', b)) continue;
      var s = document.createElement('div');
      s.className = 'seam'; s.setAttribute('aria-hidden', 'true');
      s.innerHTML = '<span class="hem' + (A.dark ? ' hem--dark' : '') + '" style="--hem-c:' + A.css + '"></span>';
      b.parentNode.insertBefore(s, b);
    }
  }

  /* ---------- Inicio ---------- */
  $$('[data-logo]').forEach(function (el) { el.innerHTML = LOGO; });
  renderHeader();
  renderContact();
  if (PAGE === 'home') { renderIndex(); renderNotebook(); renderPlayPop(); renderAbout(); }
  if (PAGE === 'about') renderAboutPage();
  if (PAGE === 'categoria') renderCategory();
  if (PAGE === 'proyecto') renderProject();
  watchImages();
  seams();

  // Al llegar con un ancla (ej. index.html#what-i-do) desde otra página, baja a la sección una vez armada la página
  if (location.hash.length > 1) {
    var goHash = function () { var el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' }); };
    if (document.readyState === 'complete') setTimeout(goHash, 0); else window.addEventListener('load', function () { setTimeout(goHash, 0); }, { once: true });
  }
})();
