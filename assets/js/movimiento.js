/* Movimiento: apariciÃƒÂ³n con resorte, garabatos que se dibujan, inclinaciÃƒÂ³n al pasar el mouse,
   botones "magnÃƒÂ©ticos", cursor con etiqueta y parallax suave.
   Va despuÃƒÂ©s de main.js (necesita la pÃƒÂ¡gina ya armada). Respeta "reducir movimiento". */
(function () {
  'use strict';
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.documentElement.classList.add('mv');

  /* ---------- 1 Ã‚Â· ApariciÃƒÂ³n al entrar en pantalla (escalonada) ---------- */
  var REVEAL = '.hero__center > *, .sec__head, .idcard, .whatido__frame, .whatido-mini, .nb-stage, .nb-ui, .go__title, .go__card, ' +
    '.contact__card, .contact__polaroid, .cat-intro > :not(.cat-intro__ghost), .cluster__card, .cluster__pol, .cluster__print, ' +
    '.project-head__card, .project-head__photos, .project-head__notes > *, .seq-row, .next, .project-nav__links, .scrawl, ' +
    '.ab-stamp-wrap, .ab-intro, .ab-cd__case, .ab-facts__paper, ' +
    // v18 · páginas de proyecto
    '.pj .shot:not(.pj-feat__shot), .pj-feat__t, .pj-film__head, .pj-film__screen, .pj-film__side, .pj-film__strip, .pj-dossier__sheet, .pj-scrap__card, .pj-scrap__info, ' +
    '.pj-feat__head, .pj-feat__info > *, .pj-gal__head, .pj-gal__sheet, .pj-frame__center, .pj-single__frame, .pj-single__label, ' +
    '.pj-sec, .pj-more__cut, .pj-ed__titleblock, .pj-ed__box, .pj-mag__head, .pj-mag, ' +
    // v25 · tablero con enredadera
    '.vc';
  function setupReveal(root) {
    var els = $$(REVEAL, root).filter(function (el) { return !el.classList.contains('rv'); });
    els.forEach(function (el) {
      el.classList.add('rv');
      var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.setProperty('--d', Math.min(sib, 6) * 70 + 'ms');
    });
    var dds = $$('.dd', root).filter(function (el) { return !el.classList.contains('drw'); });
    dds.forEach(function (el) { el.classList.add('drw'); });
    if (reduce || !('IntersectionObserver' in window)) { els.concat(dds).forEach(function (el) { el.classList.add('in'); }); return; }
    els.concat(dds).forEach(function (el) { io.observe(el); pending.push(el); });
    setTimeout(sweep, 60);
  }
  var pending = [];
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  // respaldo por si el navegador demora el aviso: lo que ya estÃƒÂ¡ en pantalla aparece igual
  function sweep() {
    var vh = window.innerHeight;
    pending = pending.filter(function (el) {
      if (el.classList.contains('in')) return false;
      var r = el.getBoundingClientRect();
      if (r.top < vh * .94 && r.bottom > 0) { el.classList.add('in'); if (io) io.unobserve(el); return false; }
      return true;
    });
  }
  var sweepQueued = false;
  window.addEventListener('scroll', function () { if (!sweepQueued) { sweepQueued = true; setTimeout(function () { sweepQueued = false; sweep(); }, 120); } }, { passive: true });
  window.addEventListener('load', sweep);
  setupReveal(document);
  // lo que se arma despuÃƒÂ©s (cuaderno al girar, cartas) tambiÃƒÂ©n aparece
  if ('MutationObserver' in window) new MutationObserver(function (ms) {
    ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) setupReveal(n.parentNode || n); }); });
  }).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });

  /* ---------- v26 · el menú baja con vos: al scrollear se achica y se vuelve translúcido ---------- */
  var head = document.querySelector('.site-header');
  if (head) {
    var setHead = function () { head.classList.toggle('is-down', window.scrollY > 90); };
    window.addEventListener('scroll', setHead, { passive: true }); setHead();
  }

  if (reduce) return;

  /* ---------- v30 · el logo se escribe con lapicera: un solo hilo que arranca en el firulete de la S ----------
     window.LOGO_PEN (logo-trazo.js, lo genera herramientas\trazo-logo.ps1) es la línea central del logo en orden de escritura.
     Esa línea, gruesa y blanca, es la máscara del logo: al avanzar va destapando las letras como una lapicera, a velocidad pareja. */
  var penN = 0, NS = 'http://www.w3.org/2000/svg';
  function penWrite(svg, dur, wait) {
    var P = window.LOGO_PEN;
    if (!svg || !svg.animate || !P || !svg.querySelector('path')) return;
    var defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(NS, 'defs'), svg.firstChild);
    var id = 'pen' + (++penN), m = document.createElementNS(NS, 'mask'), g = document.createElementNS(NS, 'g');
    m.setAttribute('id', id); m.setAttribute('maskUnits', 'userSpaceOnUse');
    m.setAttribute('x', '0'); m.setAttribute('y', '0'); m.setAttribute('width', '400'); m.setAttribute('height', '200');
    // cada tramo (entre levantadas de lapicera) es su propio trazo y arranca cuando termina el anterior,
    // con la misma velocidad para todo; así se ve un solo hilo que avanza
    var parts = P.d.match(/M[^M]+/g), tmp = document.createElementNS(NS, 'path');
    var lens = parts.map(function (d) { tmp.setAttribute('d', d); return Math.max(tmp.getTotalLength(), .6); });
    var total = lens.reduce(function (a, b) { return a + b; }, 0), t = wait;
    parts.forEach(function (d, i) {
      var s = document.createElementNS(NS, 'path'), len = dur * lens[i] / total;
      s.setAttribute('d', d); s.setAttribute('pathLength', '1'); s.setAttribute('stroke-dasharray', '1 1'); s.setAttribute('stroke-dashoffset', '1');
      s.style.cssText = 'fill:none;stroke:#fff;stroke-width:' + P.w + 'px;stroke-linecap:round;stroke-linejoin:round;animation:none';   // estilo en línea: el CSS de los logos no lo pisa
      m.appendChild(s);
      // antes de arrancar va transparente (un trazo de largo cero con punta redonda igual dejaría un puntito)
      s.animate([{ strokeDashoffset: 1, strokeOpacity: 0 }, { strokeDashoffset: .999, strokeOpacity: 1, offset: .01 }, { strokeDashoffset: 0, strokeOpacity: 1 }],
        { duration: Math.max(len, 60), delay: t, fill: 'both', easing: 'linear' });
      t += len;
    });
    defs.appendChild(m);
    $$(':scope > :not(defs)', svg).forEach(function (el) { g.appendChild(el); });
    g.setAttribute('mask', 'url(#' + id + ')'); svg.appendChild(g);
  }
  // v31: arranca cuando la página ya se acomodó (al cargar, o como mucho al segundo), así no compite con las fotos y las letras
  // y sale pareja; el del menú se escribe sólo la primera vez que se abre el sitio (no en cada cambio de página)
  var heroLogo = $$('.hero__logo svg'), firstVisit = true;
  try { firstVisit = !sessionStorage.getItem('logo-escrito'); sessionStorage.setItem('logo-escrito', '1'); } catch (e) {}
  heroLogo.forEach(function (s) { penWrite(s, 2800, 0); s.getAnimations({ subtree: true }).forEach(function (a) { a.pause(); }); });
  if (!heroLogo.length && firstVisit) $$('.site-header .brand svg').forEach(function (s) { penWrite(s, 1600, 0); s.getAnimations({ subtree: true }).forEach(function (a) { a.pause(); }); });
  var penGo = false;
  function penStart() {
    if (penGo) return; penGo = true;
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      $$('.hero__logo svg, .site-header .brand svg').forEach(function (s) { s.getAnimations({ subtree: true }).forEach(function (a) { if (a.playState === 'paused') a.play(); }); });
    }); });
  }
  if (document.readyState === 'complete') setTimeout(penStart, 150);
  else { window.addEventListener('load', function () { setTimeout(penStart, 120); }); setTimeout(penStart, 1100); }

  /* (v31: se sacó el scroll suave hecho a mano: el del navegador va por la placa de video y no se traba) */

  /* ---------- 2 Ã‚Â· Parallax suave (elementos con data-par) ---------- */
  var par = $$('[data-par]');

  // v31: sólo se recalcula cuando la página se mueve (antes corría todo el tiempo)
  var parQ = false;
  function onFrame() {
    parQ = false;
    var vh = window.innerHeight;
    par.forEach(function (el) {
      var r = el.parentNode.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var k = parseFloat(el.getAttribute('data-par')) || 0.1;
      el.style.translate = '0 ' + ((r.top + r.height / 2 - vh / 2) * -k).toFixed(1) + 'px';
    });
  }
  if (par.length) {
    window.addEventListener('scroll', function () { if (!parQ) { parQ = true; requestAnimationFrame(onFrame); } }, { passive: true });
    requestAnimationFrame(onFrame);
  }

  if (!fine) return;

  /* ---------- 4 Ã‚Â· InclinaciÃƒÂ³n 3D + brillo al pasar el mouse (fotos y papeles) ---------- */
  var TILT = '.print, .polaroid, .go__card, .cluster__card, .note, .idcard, .media, .env, .oval, .pj-scrap__ph, .pj-dossier__ph, .pj-single__frame';
  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest && e.target.closest(TILT);
    if (!el || el.closest('.lightbox, .letter-box')) return;
    var r = el.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
    var max = el.classList.contains('idcard') ? 3 : 7;
    el.style.rotate = (-dy).toFixed(3) + ' ' + dx.toFixed(3) + ' 0 ' + (Math.hypot(dx, dy) * max * 2).toFixed(2) + 'deg';
    el.style.setProperty('--mx', (dx + .5) * 100 + '%'); el.style.setProperty('--my', (dy + .5) * 100 + '%');
    el.classList.add('is-tilt');
  }, { passive: true });
  document.addEventListener('pointerout', function (e) {
    var el = e.target.closest && e.target.closest(TILT);
    if (el && !el.contains(e.relatedTarget)) { el.style.rotate = ''; el.classList.remove('is-tilt'); }
  });

  /* ---------- 5 Ã‚Â· Botones magnÃƒÂ©ticos ---------- */
  $$('.btn, .nb-btn, .idcard__tab, .idcard__index a, .contact__row').forEach(function (b) {
    var k = b.classList.contains('contact__row') ? .08 : .3;
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.translate = ((e.clientX - r.left - r.width / 2) * k).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * k).toFixed(1) + 'px';
    });
    b.addEventListener('pointerleave', function () { b.style.translate = ''; });
  });

  /* ---------- 6 Ã‚Â· Cursor que sigue al mouse con etiqueta escrita a mano ---------- */
  var cur = document.createElement('div');
  cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<span class="cursor__blob"></span><span class="cursor__txt"></span>';
  document.body.appendChild(cur);
  var txt = cur.lastChild, tx = -100, ty = -100, cx = -100, cy = -100;
  function label(t) {
    if (!t || !t.closest) return '';
    if (t.closest('.env')) return 'read me';
    if (t.closest('.nb.is-closed')) return 'open me';
    if (t.closest('.media button, .shot')) return 'zoom';
    if (t.closest('.nb .page[data-go]') && !t.closest('a')) return 'flip';
    if (t.closest('.cluster a, .go__card, .next, .print[href], .pg__go, .cluster__pol, .vm__win, .vm__title, .pc, .vc')) return 'see';
    return '';
  }
  // la etiqueta no cambia al toque: espera un momento a que el mouse se quede en la zona nueva
  // (así no parpadea entre "flip" y "see" cuando las zonas están pegadas, pedido de Sol)
  var shown = '', pend = '', pendAt = 0, wantLink = false, CALM = 170;
  function apply(l) {
    shown = l; txt.textContent = l;
    cur.classList.toggle('is-label', !!l);
    cur.classList.toggle('is-link', !l && wantLink);
  }
  document.addEventListener('pointermove', function (e) {
    tx = e.clientX; ty = e.clientY;
    var l = label(e.target);
    wantLink = !!(e.target.closest && e.target.closest('a, button'));
    if (l !== pend) { pend = l; pendAt = performance.now(); }
    if (!shown && !l) cur.classList.toggle('is-link', wantLink);
    cur.classList.add('is-on');
  }, { passive: true });
  document.addEventListener('pointerleave', function () { cur.classList.remove('is-on'); });
  document.addEventListener('pointerdown', function () { cur.classList.add('is-down'); });
  document.addEventListener('pointerup', function () { cur.classList.remove('is-down'); });
  // v31: el bucle corre sólo mientras el cursor está llegando a su lugar o falta cambiar la etiqueta
  var curRaf = 0;
  function loop() {
    if (pend !== shown && performance.now() - pendAt > CALM) apply(pend);
    cx += (tx - cx) * 0.24; cy += (ty - cy) * 0.24;
    if (Math.abs(tx - cx) < .3 && Math.abs(ty - cy) < .3) { cx = tx; cy = ty; }
    cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    curRaf = (cx !== tx || cy !== ty || pend !== shown) ? requestAnimationFrame(loop) : 0;
  }
  document.addEventListener('pointermove', function () { if (!curRaf) curRaf = requestAnimationFrame(loop); }, { passive: true });
})();
