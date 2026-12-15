/* v46 · Vestime / Dress me up: minijuego para vestir a la muñeca de Sol.
   Dibujos de Sol: personaje base sin ropa, en ropa interior blanca y descalza (assets/img/juego/sol-base.jpg) y su ropa recortada de su hoja (assets/img/juego/ropa/*.png).
   sol-pelo.png = mechones de adelante sacados del mismo dibujo, para que el pelo quede por encima de los tops.
   Cada prenda suma puntos a un rol; al terminar sale el rol: modelo, estilista, productora, directora creativa o content creator.
   (La versión anterior con dibujos de Claude quedó en juego-dress-up/_juego-version-dibujo-claude.js) */
(function () {
  'use strict';
  var EN = window.LANG === 'en';
  if (EN) document.title = 'Dress me up — Sol Di Gaeta';
  var IMG = 'assets/img/juego/', W = 864, H = 1152, VB = '250 46 364 1080';

  /* ---------- placard ----------
     p: [archivo, x, y, ancho, alto, capa] en coordenadas del dibujo base (864 × 1152).
     roles: mo modelo · es estilista · pr productora · di directora creativa · cc content creator */
  var CATS = [
    { id: 'top', es: 'Tops', en: 'Tops' },
    { id: 'bottom', es: 'Abajo', en: 'Bottoms' },
    { id: 'shoes', es: 'Zapatos', en: 'Shoes' },
    { id: 'hair', es: 'Pelo', en: 'Hair' },
    { id: 'extra', es: 'Extras', en: 'Extras' }
  ];
  var ITEMS = [
    { id: 'babydoll', cat: 'top', es: 'Babydoll con moño', en: 'Bow babydoll', r: { mo: 3, es: 1 }, p: [['babydoll', 322, 280, 220, 239, 'top']] },
    { id: 'corset', cat: 'top', es: 'Corset negro', en: 'Black corset', r: { di: 3, es: 1 }, p: [['corset', 344, 290, 176, 224, 'top']] },
    { id: 'tee', cat: 'top', es: 'Baby tee pretty', en: '"pretty" baby tee', r: { cc: 3, mo: 1 }, p: [['tee', 317, 278, 230, 218, 'top']] },
    { id: 'blazer', cat: 'top', es: 'Blazer corto', en: 'Cropped blazer', r: { pr: 3, di: 1 }, p: [['blazer', 314, 276, 235, 292, 'top']] },
    { id: 'lunares', cat: 'top', es: 'Top de lunares', en: 'Polka dot top', r: { es: 3, cc: 1 }, p: [['lunares', 335, 262, 194, 214, 'top']] },

    { id: 'tableada', cat: 'bottom', es: 'Mini tableada', en: 'Pleated mini', r: { es: 2, mo: 2 }, p: [['tableada', 327, 461, 210, 163, 'bottom']] },
    { id: 'jean', cat: 'bottom', es: 'Jean oxford', en: 'Flared jeans', r: { cc: 3, pr: 1 }, p: [['jean', 332, 462, 200, 616, 'long']] },
    { id: 'volados', cat: 'bottom', es: 'Falda de volados', en: 'Ruffle skirt', r: { di: 2, mo: 2 }, p: [['volados', 320, 457, 225, 201, 'bottom']] },
    { id: 'cargo', cat: 'bottom', es: 'Cargo negro', en: 'Black cargo pants', r: { pr: 3 }, p: [['cargo', 331, 464, 202, 608, 'long']] },
    { id: 'tutu', cat: 'bottom', es: 'Mini de lunares', en: 'Polka dot mini', r: { mo: 3, di: 1 }, p: [['tutu', 320, 460, 225, 165, 'bottom']] },

    { id: 'botas-blancas', cat: 'shoes', es: 'Botas altas blancas', en: 'White knee boots', r: { di: 2, mo: 1 }, p: [['botas-blancas', 361, 798, 153, 312, 'shoes']] },
    { id: 'ballerinas', cat: 'shoes', es: 'Ballerinas rosas', en: 'Pink ballet flats', r: { mo: 3 }, p: [['ballerinas', 373, 1030, 128, 70, 'shoes']] },
    { id: 'zapatillas', cat: 'shoes', es: 'Zapatillas negras', en: 'Black high-tops', r: { cc: 2, pr: 2 }, p: [['zapatillas', 367, 980, 140, 128, 'shoes']] },
    { id: 'medias', cat: 'shoes', es: 'Medias y guillerminas', en: 'Socks & mary janes', r: { es: 3, mo: 1 }, p: [['medias', 363, 832, 148, 278, 'shoes']] },
    { id: 'botas-negras', cat: 'shoes', es: 'Botas negras', en: 'Black boots', r: { pr: 2, di: 1, cc: 1 }, p: [['botas-negras', 356, 827, 160, 284, 'shoes']] },

    { id: 'hebillas', cat: 'hair', es: 'Hebillitas', en: 'Hair clips', r: { cc: 2, mo: 1 }, p: [['hebillas', 462, 96, 48, 42, 'hair']] },
    { id: 'vincha', cat: 'hair', es: 'Vincha rosa', en: 'Pink headband', r: { mo: 2, es: 1 }, p: [['vincha', 351, 64, 152, 98, 'hair']] },
    { id: 'mono', cat: 'hair', es: 'Moño negro', en: 'Black bow', r: { di: 2, es: 1 }, p: [['mono', 442, 72, 78, 70, 'hair']] },
    { id: 'lily', cat: 'hair', es: 'Lily rosa', en: 'Pink lily', r: { es: 3 }, p: [['lily', 467, 106, 62, 64, 'hair']] },
    { id: 'auris', cat: 'hair', es: 'Auriculares', en: 'Headphones', r: { pr: 2, cc: 1 }, p: [['auris', 334, 60, 196, 168, 'hair']] },

    { id: 'camara', cat: 'extra', es: 'Cámara digital', en: 'Digicam', r: { cc: 4 }, p: [['camara', 503, 584, 78, 67, 'hand']] },
    { id: 'clipboard', cat: 'extra', es: 'Clipboard y walkie', en: 'Clipboard & walkie', r: { pr: 4 }, p: [['clipboard', 309, 584, 54, 66, 'hand'], ['walkie', 519, 598, 21, 43, 'hand']] },
    { id: 'cinta', cat: 'extra', es: 'Cinta métrica', en: 'Measuring tape', r: { es: 4 }, p: [['cinta', 394, 262, 76, 262, 'chest']] },
    { id: 'moodboard', cat: 'extra', es: 'Cuaderno de mood', en: 'Moodboard notebook', r: { di: 4 }, p: [['moodboard', 507, 556, 66, 113, 'hand']] },
    { id: 'lentes', cat: 'extra', es: 'Lentes y cartera', en: 'Sunglasses & bag', r: { mo: 4 }, p: [['lentes', 382, 150, 100, 36, 'face'], ['cartera', 462, 282, 88, 196, 'hand']], thumb: 'cartera' }
  ];
  var BY = {}; ITEMS.forEach(function (it) { BY[it.id] = it; });
  var ORDEN = ['shoes', 'long', 'bottom', 'top', 'chest', 'pelo', 'hair', 'face', 'hand'];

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
    var piezas = [], out = [['sol-base.jpg', 0, 0, W, H]];
    Object.keys(puesto).forEach(function (c) { var it = BY[puesto[c]]; if (it) it.p.forEach(function (p) { piezas.push(p); }); });
    ORDEN.forEach(function (capa) {
      if (capa === 'long' && puesto.bottom) out.push(['sol-sinshort.png', 0, 0, W, H]);   // el short blanco pasa a piel debajo de polleras y pantalones
      if (capa === 'shoes' && puesto.shoes) out.push(['sol-pies.png', 0, 0, W, H]);   // papel encima de los deditos, para que no asomen entre los zapatos
      if (capa === 'pelo') { if (puesto.top || puesto.extra === 'cinta') out.push(['sol-pelo.png', 0, 0, W, H]); return; }
      piezas.forEach(function (p) { if (p[5] === capa) out.push(['ropa/' + p[0] + '.png', p[1], p[2], p[3], p[4]]); });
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
  doll.setAttribute('viewBox', '0 46 864 1080'); doll.setAttribute('preserveAspectRatio', 'xMidYMid slice');   // el papel del dibujo llena todo el escenario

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
      b.innerHTML = '<span class="du-item__c"><img src="' + IMG + 'ropa/' + (it.thumb || it.p[0][0]) + '.png" alt=""></span><span class="du-item__n">' + T(it) + '</span>';
      grid.appendChild(b);
    });
  }
  function pintar(pop) {
    var s = capas();
    doll.innerHTML = s;
    face.innerHTML = '<svg viewBox="345 62 175 207" aria-hidden="true">' + s + '</svg>';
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
  var precarga = ['sol-pelo.png', 'sol-pies.png', 'sol-sinshort.png'];
  ITEMS.forEach(function (it) { it.p.forEach(function (p) { precarga.push('ropa/' + p[0] + '.png'); }); });
  window.addEventListener('load', function () { precarga.forEach(function (s) { var im = new Image(); im.src = IMG + s; }); });

  pintarFound(); pintarTabs(); pintar();
})();
