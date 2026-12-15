/* v51 · Vestime / Dress me up: minijuego para vestir a la muñeca de Sol.
   Personaje base nuevo (assets/img/juego/sol-base-ia.jpg, 1086 × 1448) y la ropa ya puesta sobre el cuerpo
   (v53: assets/img/juego/ropa/*.svg = contorno vectorial + la acuarela original adentro; antes puesta/*.png), sacadas de las imágenes que Sol generó con IA a partir de sus dibujos.
   Cada prenda se recortó con herramientas/juego/armar-ropa-ia.ps1 y ya tapa lo que tiene que tapar (el top blanco, el short, los pies).
   (Las capas de la v49, con los recortes de su hoja, quedaron en juego-dress-up/_capas-juego-v49) 
   Cada prenda suma puntos a un rol; al terminar sale el rol: modelo, estilista, productora, directora creativa o content creator.
   (La versión anterior con dibujos de Claude quedó en juego-dress-up/_juego-version-dibujo-claude.js) */
(function () {
  'use strict';
  var EN = window.LANG === 'en';
  if (EN) document.title = 'Dress me up — Sol Di Gaeta';
  var IMG = 'assets/img/juego/', BASE = 'sol-base-ia.jpg', W = 1086, H = 1448, VB = '316 140 458 1220';

  /* ---------- placard ----------
     p: [archivo, x, y, ancho, alto, capa] en coordenadas del dibujo base (1086 × 1448); las cajas salen de juego-dress-up/ia/cajas.txt.
     roles: mo modelo · es estilista · pr productora · di directora creativa · cc content creator */
  var CATS = [
    { id: 'top', es: 'Tops', en: 'Tops' },
    { id: 'bottom', es: 'Abajo', en: 'Bottoms' },
    { id: 'shoes', es: 'Zapatos', en: 'Shoes' },
    { id: 'hair', es: 'Pelo', en: 'Hair' },
    { id: 'extra', es: 'Extras', en: 'Extras' }
  ];
  var ITEMS = [
    { id: 'babydoll', cat: 'top', es: 'Babydoll con moño', en: 'Bow babydoll', r: { mo: 3, es: 1 }, p: [['babydoll', 402, 390, 293, 285, 'top']] },
    { id: 'corset', cat: 'top', es: 'Corset negro', en: 'Black corset', r: { di: 3, es: 1 }, p: [['corset', 458, 388, 172, 248, 'top']] },
    { id: 'tee', cat: 'top', es: 'Baby tee pretty', en: '"pretty" baby tee', r: { cc: 3, mo: 1 }, p: [['tee', 407, 388, 286, 224, 'top']] },
    { id: 'blazer', cat: 'top', es: 'Blazer corto', en: 'Cropped blazer', r: { pr: 3, di: 1 }, p: [['blazer', 392, 382, 314, 332, 'top']] },
    { id: 'lunares', cat: 'top', es: 'Top de lunares', en: 'Polka dot top', r: { es: 3, cc: 1 }, p: [['lunares', 462, 389, 164, 239, 'top']] },

    { id: 'tableada', cat: 'bottom', es: 'Mini tableada', en: 'Pleated mini', r: { es: 2, mo: 2 }, p: [['tableada', 417, 613, 265, 219, 'bottom']] },
    { id: 'jean', cat: 'bottom', es: 'Jean oxford', en: 'Flared jeans', r: { cc: 3, pr: 1 }, p: [['jean', 441, 608, 213, 672, 'bottom']] },
    { id: 'volados', cat: 'bottom', es: 'Falda de volados', en: 'Ruffle skirt', r: { di: 2, mo: 2 }, p: [['volados', 409, 618, 285, 391, 'bottom']] },
    { id: 'cargo', cat: 'bottom', es: 'Cargo negro', en: 'Black cargo pants', r: { pr: 3 }, p: [['cargo', 438, 608, 228, 652, 'bottom']] },
    { id: 'tutu', cat: 'bottom', es: 'Mini de lunares', en: 'Polka dot mini', r: { mo: 3, di: 1 }, p: [['tutu', 428, 617, 248, 229, 'bottom']] },

    { id: 'botas-blancas', cat: 'shoes', es: 'Botas altas blancas', en: 'White knee boots', r: { di: 2, mo: 1 }, p: [['botas-blancas', 455, 911, 192, 427, 'shoes']] },
    { id: 'ballerinas', cat: 'shoes', es: 'Ballerinas rosas', en: 'Pink ballet flats', r: { mo: 3 }, p: [['ballerinas', 477, 1233, 143, 105, 'shoes']] },
    { id: 'zapatillas', cat: 'shoes', es: 'Zapatillas negras', en: 'Black high-tops', r: { cc: 2, pr: 2 }, p: [['zapatillas', 473, 1170, 153, 168, 'shoes']] },
    { id: 'medias', cat: 'shoes', es: 'Medias y guillerminas', en: 'Socks & mary janes', r: { es: 3, mo: 1 }, p: [['medias', 462, 956, 181, 382, 'shoes']] },
    { id: 'botas-negras', cat: 'shoes', es: 'Botas negras', en: 'Black boots', r: { pr: 2, di: 1, cc: 1 }, p: [['botas-negras', 452, 956, 199, 382, 'shoes']] },

    { id: 'hebillas', cat: 'hair', es: 'Hebillitas', en: 'Hair clips', r: { cc: 2, mo: 1 }, p: [['hebillas', 469, 231, 166, 43, 'hair']] },
    { id: 'vincha', cat: 'hair', es: 'Vincha rosa', en: 'Pink headband', r: { mo: 2, es: 1 }, p: [['vincha', 457, 173, 171, 100, 'hair']] },
    { id: 'mono', cat: 'hair', es: 'Moño negro', en: 'Black bow', r: { di: 2, es: 1 }, p: [['mono', 426, 154, 235, 184, 'hair']] },
    { id: 'lily', cat: 'hair', es: 'Lily rosa', en: 'Pink lily', r: { es: 3 }, p: [['lily', 592, 211, 73, 85, 'hair']] },
    { id: 'auris', cat: 'hair', es: 'Auriculares', en: 'Headphones', r: { pr: 2, cc: 1 }, p: [['auris', 438, 161, 214, 200, 'hair']] },

    { id: 'camara', cat: 'extra', es: 'Cámara digital', en: 'Digicam', r: { cc: 4 }, p: [['camara', 374, 436, 96, 264, 'hand']] },
    { id: 'clipboard', cat: 'extra', es: 'Clipboard y walkie', en: 'Clipboard & walkie', r: { pr: 4 }, p: [['clipboard', 370, 556, 250, 180, 'hand']] },
    { id: 'cinta', cat: 'extra', es: 'Cinta métrica', en: 'Measuring tape', r: { es: 4 }, p: [['cinta', 467, 394, 149, 310, 'chest']] },
    { id: 'moodboard', cat: 'extra', es: 'Cuaderno de mood', en: 'Moodboard notebook', r: { di: 4 }, p: [['moodboard', 386, 640, 136, 100, 'hand']] },
    { id: 'lentes', cat: 'extra', es: 'Lentes y cartera', en: 'Sunglasses & bag', r: { mo: 4 }, p: [['lentes', 474, 260, 229, 468, 'hand']] }
  ];
  var BY = {}; ITEMS.forEach(function (it) { BY[it.id] = it; });
  var ORDEN = ['shoes', 'bottom', 'top', 'chest', 'hair', 'hand'];

  /* ---------- roles (textos redactados por Claude, a revisar por Sol) ---------- */
  var ROLES = {
    mo: { es: 'Modelo', en: 'Model', t: { es: 'Hoy posás vos. Frente a cámara, la ropa cuenta la historia.', en: 'Today you are the one posing. In front of the camera, the clothes tell the story.' }, href: 'modelaje.html', b: { es: 'Ver modelaje', en: 'See modeling' } },
    es: { es: 'Estilista', en: 'Stylist', t: { es: 'Mezclás texturas, largos y colores hasta que el look dice algo.', en: 'You mix textures, lengths and colors until the look says something.' }, href: 'produccion.html', b: { es: 'Ver producción', en: 'See production' } },
    pr: { es: 'Productora de moda', en: 'Fashion producer', t: { es: 'Locaciones, percheros, horarios y equipo. Que todo pase el día del shoot.', en: 'Locations, racks, call times and crew. Making the shoot day happen.' }, href: 'produccion.html', b: { es: 'Ver producción', en: 'See production' } },
    di: { es: 'Directora creativa', en: 'Creative director', t: { es: 'Pensás el concepto, el mood y cada imagen antes de que exista.', en: 'You think up the concept, the mood and every image before it exists.' }, href: 'journal.html', b: { es: 'Ver el journal', en: 'See the journal' } },
    cc: { es: 'Content creator', en: 'Content creator', t: { es: 'Cámara en mano, el detrás de escena también es parte del trabajo.', en: 'Camera in hand, the behind the scenes is part of the work too.' }, href: 'https://www.instagram.com/myprettyremains/', b: { es: 'Ver Instagram', en: 'See Instagram' }, ext: true }
  };
  var T = function (o) { return EN ? o.en : o.es; };

  /* ---------- capas de la muñeca ---------- */
  var puesto = { top: null, bottom: null, shoes: null, hair: null, extra: null }, ultimo = null;
  // lista ordenada de capas: [archivo, x, y, w, h]
  function lista() {
    var piezas = [], out = [[BASE, 0, 0, W, H]];
    Object.keys(puesto).forEach(function (c) { var it = BY[puesto[c]]; if (it) it.p.forEach(function (p) { piezas.push(p); }); });
    ORDEN.forEach(function (capa) {
      piezas.forEach(function (p) { if (p[5] === capa) out.push(['ropa/' + p[0] + '.svg', p[1], p[2], p[3], p[4]]); });
    });
    return out;
  }
  function capas() {
    return lista().map(function (l) {
        return '<image href="' + IMG + l[0] + '" x="' + l[1] + '" y="' + l[2] + '" width="' + l[3] + '" height="' + l[4] + '" preserveAspectRatio="none"/>';
      }).join('');
  }
  function rol() {
    var pts = { mo: 0, es: 0, pr: 0, di: 0, cc: 0 }, n = 0;
    Object.keys(puesto).forEach(function (c) { var it = BY[puesto[c]]; if (!it) return; n++; for (var k in it.r) pts[k] += it.r[k]; });
    if (!n) return null;
    var best = null;
    Object.keys(pts).forEach(function (k) { if (best === null || pts[k] > pts[best] || (pts[k] === pts[best] && ultimo && BY[ultimo].r[k])) best = k; });
    return best;
  }
  /* muñeca en HTML: cada capa es un <img> que se crea una sola vez y después sólo se muestra u oculta
     (antes se rearmaba todo el SVG en cada toque y el celular tenía que volver a pintar todas las imágenes) */
  function Muneca(el, vb) {
    var v = vb.split(' ').map(Number), box = document.createElement('div'), capasImg = {};
    box.className = 'du-doll__in'; el.appendChild(box);
    function capa(l, z) {
      var key = l[0], im = capasImg[key];
      if (!im) {
        im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false;
        im.style.left = ((l[1] - v[0]) / v[2] * 100) + '%'; im.style.top = ((l[2] - v[1]) / v[3] * 100) + '%';
        im.style.width = (l[3] / v[2] * 100) + '%'; im.style.height = (l[4] / v[3] * 100) + '%';
        im.style.zIndex = z; im.hidden = true; im.src = IMG + key;
        capasImg[key] = im; box.appendChild(im);
      }
      return im;
    }
    function ajustar() {   // como preserveAspectRatio slice: llena el escenario sin deformar
      var w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
      var s = Math.max(w / v[2], h / v[3]);
      box.style.width = (v[2] * s) + 'px'; box.style.height = (v[3] * s) + 'px';
    }
    if (window.ResizeObserver) new ResizeObserver(ajustar).observe(el); else window.addEventListener('resize', ajustar);
    ajustar();
    var actual = {};
    return {
      mostrar: function (ls) {
        var on = {};
        ls.forEach(function (l, i) {
          var im = capa(l, i); on[l[0]] = 1; im.style.zIndex = i;
          if (im.hidden) {
            if (im.complete && im.naturalWidth) im.hidden = false;
            else im.onload = function () { if (actual[l[0]]) im.hidden = false; };   // aparece recién cuando terminó de cargar
          }
        });
        actual = on;
        Object.keys(capasImg).forEach(function (k) { if (!on[k]) capasImg[k].hidden = true; });
      }
    };
  }

  // para revisar las posiciones (herramientas/_juego-prueba.html)
  window.duItems = ITEMS; window.duVB = VB;
  window.duMuneca = function (o) { Object.keys(puesto).forEach(function (c) { puesto[c] = (o && o[c]) || null; }); return capas(); };

  /* ---------- interfaz ---------- */
  var app = document.getElementById('dressup');
  if (!app) return;
  var $ = function (s) { return app.querySelector(s); };
  var doll = $('.du-doll'), tabs = $('.du-tabs'), grid = $('.du-items'), job = $('.du-job'), count = $('.du-count'), face = $('.du-face'), dots = $('.du-dots');
  var cat = 'top';

  /* roles descubiertos (quedan guardados en el navegador) */
  var found = {};
  try { found = JSON.parse(localStorage.getItem('du-found') || '{}') || {}; } catch (e) {}
  var foundL = $('.du-found__l');
  function pintarFound() {
    foundL.innerHTML = Object.keys(ROLES).map(function (k) {
      return '<li class="' + (found[k] ? 'is-found' : '') + '">' + (found[k] ? T(ROLES[k]) : '? ? ?') + '</li>';
    }).join('');
  }
  function cuantos() { return Object.keys(ROLES).filter(function (k) { return found[k]; }).length; }
  var divDoll = document.createElement('div'); divDoll.className = 'du-doll'; divDoll.setAttribute('role', 'img'); divDoll.setAttribute('aria-label', doll.getAttribute('aria-label') || '');
  doll.parentNode.replaceChild(divDoll, doll); doll = divDoll;
  var munDoll = Muneca(doll, '58 140 976 1220'), munFace = Muneca(face, '436 140 220 260');

  CATS.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'du-tab'; b.setAttribute('role', 'tab'); b.dataset.cat = c.id; b.textContent = T(c);
    tabs.appendChild(b);
    dots.appendChild(document.createElement('i'));
  });
  function pintarTabs() {
    tabs.querySelectorAll('.du-tab').forEach(function (b) { var on = b.dataset.cat === cat; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
    grid.innerHTML = '';
    ITEMS.filter(function (it) { return it.cat === cat; }).forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'du-item' + (puesto[cat] === it.id ? ' is-on' : ''); b.dataset.id = it.id;
      b.setAttribute('aria-pressed', puesto[cat] === it.id); b.title = T(it);
      b.innerHTML = '<span class="du-item__c"><img src="' + IMG + 'ropa/' + it.p[0][0] + '.svg" alt="" loading="lazy" decoding="async"></span><span class="du-item__n">' + T(it) + '</span>';
      grid.appendChild(b);
    });
  }
  function pintar(pop) {
    var ls = lista();
    munDoll.mostrar(ls); munFace.mostrar(ls);
    var r = rol(), n = Object.keys(puesto).filter(function (c) { return puesto[c]; }).length;
    job.textContent = r ? T(ROLES[r]) : '?';
    count.textContent = n + ' / 5';
    dots.querySelectorAll('i').forEach(function (d, i) { d.classList.toggle('is-on', i < n); });
    $('.du-ready').disabled = !n;
    if (pop) { doll.classList.remove('is-pop'); void doll.offsetWidth; doll.classList.add('is-pop'); }
  }
  tabs.addEventListener('click', function (e) { var b = e.target.closest('.du-tab'); if (!b) return; cat = b.dataset.cat; pintarTabs(); });
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.du-item'); if (!b) return;
    var id = b.dataset.id;
    puesto[cat] = puesto[cat] === id ? null : id;   // tocar de nuevo la saca
    if (puesto[cat]) ultimo = id;
    pintarTabs(); pintar(true);
  });
  $('.du-random').addEventListener('click', function () {
    CATS.forEach(function (c) { var op = ITEMS.filter(function (it) { return it.cat === c.id; }); puesto[c.id] = op[Math.floor(Math.random() * op.length)].id; });
    ultimo = puesto.extra; pintarTabs(); pintar(true);
  });
  $('.du-reset').addEventListener('click', function () { Object.keys(puesto).forEach(function (c) { puesto[c] = null; }); ultimo = null; pintarTabs(); pintar(true); });

  /* resultado */
  var res = document.getElementById('du-result');
  $('.du-ready').addEventListener('click', function () {
    var r = rol(); if (!r) return; var R = ROLES[r];
    var nuevo = !found[r]; found[r] = 1; try { localStorage.setItem('du-found', JSON.stringify(found)); } catch (e) {} pintarFound();
    var nf = cuantos();
    res.querySelector('.du-res__found').textContent = nf === 5 ? (EN ? 'You found all five jobs!' : '¡Encontraste los cinco roles!') :
      (EN ? (nuevo ? 'New job! ' : '') + nf + ' of 5 jobs found. Try another combination.' : (nuevo ? '¡Rol nuevo! ' : '') + 'Descubriste ' + nf + ' de 5. Probá otra combinación.');
    res.querySelector('.du-res__doll').innerHTML = '<svg viewBox="' + VB + '" aria-hidden="true">' + capas() + '</svg>';
    res.querySelector('.du-res__role').textContent = T(R);
    res.querySelector('.du-res__t').textContent = T(R.t);
    var a = res.querySelector('.du-res__go'); a.href = R.href; a.textContent = T(R.b) + ' →';
    if (R.ext) { a.target = '_blank'; a.rel = 'noopener'; } else { a.removeAttribute('target'); a.removeAttribute('rel'); }
    res.querySelector('.du-res__list').innerHTML = Object.keys(puesto).filter(function (c) { return puesto[c]; }).map(function (c) { return '<li>' + T(BY[puesto[c]]) + '</li>'; }).join('');
    res.hidden = false; res.classList.remove('is-in'); void res.offsetWidth; res.classList.add('is-in');
    res.querySelector('.du-res__win').scrollTop = 0;
    res.querySelector('.du-res__again').focus({ preventScroll: true });
  });
  res.addEventListener('click', function (e) {
    if (e.target === res || e.target.closest('.du-res__again') || e.target.closest('.du-x')) res.hidden = true;
    if (e.target.closest('.du-res__save')) guardar();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') res.hidden = true; });

  // descargar el look como imagen (las mismas capas dibujadas en un canvas)
  function guardar() {
    var vb = VB.split(' ').map(Number), k = 2, c = document.createElement('canvas');
    c.width = vb[2] * k; c.height = vb[3] * k;
    var g = c.getContext('2d'), ls = lista(), n = 0;
    var ims = ls.map(function (l) { var im = new Image(); im.onload = listo; im.onerror = listo; im.src = IMG + l[0]; return im; });
    function listo() {
      if (++n < ims.length) return;
      g.scale(k, k); g.translate(-vb[0], -vb[1]);
      ls.forEach(function (l, i) {
        if (ims[i].naturalWidth) g.drawImage(ims[i], l[1], l[2], l[3], l[4]);
      });
      var a = document.createElement('a'); a.download = 'look-sol-di-gaeta.png'; a.href = c.toDataURL('image/png'); a.click();
    }
  }

  /* pop de entrada */
  var intro = document.getElementById('du-intro');
  if (intro) {
    intro.querySelector('.du-play').addEventListener('click', function () {
      intro.classList.add('is-out');
      setTimeout(function () { intro.hidden = true; }, 450);
    });
  }

  // Ayuda: vuelve a abrir las instrucciones
  var help = $('.du-help');
  if (help && intro) help.addEventListener('click', function () { intro.hidden = false; intro.classList.remove('is-out'); intro.querySelector('.du-play').focus(); });

  // precarga de todas las capas, para que al tocar una prenda aparezca al instante
  var precarga = [];
  ITEMS.forEach(function (it) { it.p.forEach(function (p) { precarga.push('ropa/' + p[0] + '.svg'); }); });
  // se bajan de a una cuando la página ya está quieta, para no competir con lo que se ve
  window.addEventListener('load', function () {
    var i = 0, ocio = window.requestIdleCallback || function (fn) { return setTimeout(fn, 120); };
    (function sig() { if (i >= precarga.length) return; var im = new Image(); im.decoding = 'async'; im.onload = im.onerror = function () { ocio(sig); }; im.src = IMG + precarga[i++]; })();
  });

  pintarFound(); pintarTabs(); pintar();
})();
