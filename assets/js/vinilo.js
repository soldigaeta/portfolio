/* v43 · Vinilo con la playlist, que suena en el sitio (fragmentos de 30 s de Apple Music, la búsqueda se hace al tocar play)
   y estrellitas chiquitas para jugar, en la sección del cuaderno.
   Canciones 1-3: las de los capítulos de Star (posteo de Instagram). El resto, del mismo clima (elegidas por Claude, a revisar por Sol). */
(function () {
  'use strict';
  var EN = window.LANG === 'en';
  var CANCIONES = [
    ['Lucky', 'Britney Spears'],
    ['Erase/Rewind', 'The Cardigans'],
    ['White Flag', 'Dido'],
    ['Playground Love', 'Air'],
    ['Hello It’s Me', 'Todd Rundgren'],
    ['Love to Love You Baby', 'Donna Summer'],
    ['Kiss Me', 'Sixpence None the Richer'],
    ['Lovefool', 'The Cardigans'],
    ['Torn', 'Natalie Imbruglia'],
    ['A Thousand Miles', 'Vanessa Carlton'],
    ['Everywhere', 'Michelle Branch'],
    ['Cherry-coloured Funk', 'Cocteau Twins'],
    ['Teardrop', 'Massive Attack'],
    ['Just a Girl', 'No Doubt'],
    ['Complicated', 'Avril Lavigne']
  ];

  /* ---------- vinilo + reproductor ---------- */
  var v = document.getElementById('vinilo');
  if (v) {
    var i = 0, sonando = false, pedido = 0, cache = {};
    var $ = function (s) { return v.querySelector(s); };
    var song = $('.vinyl__song'), artist = $('.vinyl__artist'), n = $('.vinyl__n'), side = $('.vinyl__side'),
      link = $('.vinyl__play'), disc = $('.vinyl__disc'), bPlay = $('[data-v="play"]'), bar = $('.vinyl__bar i'), estado = $('.vinyl__state');
    var audio = new Audio(); audio.preload = 'none';
    var TXT = EN ? { play: 'Play', pause: 'Pause', load: 'Loading…', err: 'Not available, try the next one', prev: '30-second preview', full: 'full song on Spotify' }
                 : { play: 'Reproducir', pause: 'Pausar', load: 'Cargando…', err: 'No está disponible, probá la siguiente', prev: 'Fragmento de 30 segundos', full: 'entera en Spotify' };
    var lt = $('.vinyl__play-t'); if (lt) lt.textContent = TXT.full;
    var pad = function (x) { return (x < 10 ? '0' : '') + x; };

    function pintar(on) {
      sonando = on;
      v.classList.toggle('is-playing', on);
      bPlay.setAttribute('aria-label', on ? TXT.pause : TXT.play);
      bPlay.innerHTML = on ? '<span class="i-pause"></span>' : '<span class="i-play"></span>';
    }
    function buscar(k) {   // devuelve una promesa con la URL del fragmento
      if (cache[k] !== undefined) return Promise.resolve(cache[k]);
      var c = CANCIONES[k], q = encodeURIComponent(c[0].replace('’', "'") + ' ' + c[1]);
      return fetch('https://itunes.apple.com/search?term=' + q + '&entity=song&limit=5&country=AR')
        .then(function (r) { return r.json(); })
        .then(function (j) {
          var ap = c[1].toLowerCase().split(' ').pop();
          var m = (j.results || []).filter(function (x) { return x.previewUrl && x.artistName.toLowerCase().indexOf(ap) > -1; })[0];
          cache[k] = m ? m.previewUrl : null; return cache[k];
        })
        .catch(function () { return null; });
    }
    function tocar() {
      var k = i, yo = ++pedido;
      estado.textContent = TXT.load;
      buscar(k).then(function (url) {
        if (yo !== pedido) return;                 // ya pasaron a otra canción
        if (!url) { estado.textContent = TXT.err; pintar(false); return; }
        if (audio.src !== url) audio.src = url;
        audio.play().then(function () { estado.textContent = TXT.prev; pintar(true); })
          .catch(function () { estado.textContent = TXT.prev; pintar(false); });
      });
    }
    function pausar() { pedido++; audio.pause(); pintar(false); }
    function poner(k, dir, seguir) {
      i = (k + CANCIONES.length) % CANCIONES.length;
      var c = CANCIONES[i];
      song.textContent = c[0]; artist.textContent = c[1];
      n.textContent = pad(i + 1) + ' / ' + pad(CANCIONES.length);
      side.textContent = i < Math.ceil(CANCIONES.length / 2) ? 'Side A' : 'Side B';
      link.href = 'https://open.spotify.com/search/' + encodeURIComponent(c[0] + ' ' + c[1]);
      bar.style.width = '0%';
      if (dir) { disc.classList.remove('is-skip'); void disc.offsetWidth; disc.classList.add('is-skip'); }
      audio.pause(); audio.removeAttribute('src'); audio.load();
      if (seguir) tocar(); else { pedido++; pintar(false); estado.textContent = TXT.prev; }
      buscar((i + 1) % CANCIONES.length);         // deja lista la siguiente
    }

    audio.addEventListener('timeupdate', function () { if (audio.duration) bar.style.width = (audio.currentTime / audio.duration * 100) + '%'; });
    audio.addEventListener('ended', function () { poner(i + 1, 1, true); });   // al terminar, sigue con la próxima
    audio.addEventListener('pause', function () { if (sonando && !audio.ended) pintar(false); });

    v.addEventListener('click', function (e) {
      var b = e.target.closest('[data-v]'); if (!b) return;
      var a = b.getAttribute('data-v');
      if (a === 'play') { if (sonando) pausar(); else tocar(); return; }
      poner(i + (a === 'next' ? 1 : -1), a === 'next' ? 1 : -1, sonando);
    });
    // tocar el disco: play / pausa. Deslizarlo: cambia de canción
    var x0 = null;
    disc.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    disc.addEventListener('pointerup', function (e) {
      if (x0 === null) return; var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 30) poner(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1, sonando);
      else if (sonando) pausar(); else tocar();
    });
    disc.style.cursor = 'pointer';
    poner(0);
  }

  /* ---------- estrellitas: chiquitas, se arrastran, giran al tocarlas y se tiran tocando el fondo ---------- */
  var sec = document.getElementById('destacados'), capa = sec && sec.querySelector('.stars');
  if (!capa) return;
  var STAR = '<svg viewBox="0 0 100 100"><defs><linearGradient id="SG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd0e6"/><stop offset=".35" stop-color="#e3589d"/><stop offset=".55" stop-color="#b8336f"/><stop offset=".8" stop-color="#f07ab6"/><stop offset="1" stop-color="#8f2457"/></linearGradient></defs>' +
    '<path fill="url(#SG)" d="M50 4l13.2 30.6 33.1 3.1-25 22 7.4 32.4L50 75.2 21.3 92.1l7.4-32.4-25-22 33.1-3.1z"/>' +
    '<path fill="rgba(255,255,255,.35)" d="M50 4l13.2 30.6L50 50 36.7 34.6z"/></svg>';
  var MAX = 60, reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function estrella(xp, yp, tam, rot, nueva) {
    var s = document.createElement('span');
    s.className = 'star' + (nueva ? ' is-new' : '');
    s.innerHTML = STAR;
    s.style.left = xp + '%'; s.style.top = yp + '%'; s.style.width = tam + 'px'; s.style.rotate = rot + 'deg';
    capa.appendChild(s);
    var arr = capa.querySelectorAll('.star'); if (arr.length > MAX) arr[0].remove();
  }
  // caminitos de estrellitas en los costados (como la referencia)
  [[6, 14, 16, -12], [9, 18, 12, 18], [12, 23, 18, 4], [10, 29, 11, -20], [14, 33, 14, 10], [7, 40, 10, 30],
   [86, 62, 16, 10], [89, 67, 12, -8], [93, 72, 17, 22], [90, 79, 11, -15], [95, 84, 14, 8], [24, 90, 12, -6], [76, 12, 13, 16], [80, 17, 10, -10]]
    .forEach(function (p) { estrella(p[0], p[1], p[2], p[3]); });

  var drag = null;
  capa.addEventListener('pointerdown', function (e) {
    var s = e.target.closest('.star'); if (!s) return;
    e.preventDefault(); s.setPointerCapture(e.pointerId);
    drag = { s: s, r: sec.getBoundingClientRect(), moved: false, x: e.clientX, y: e.clientY };
    s.classList.add('is-drag');
  });
  capa.addEventListener('pointermove', function (e) {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 4) drag.moved = true;
    drag.s.style.left = ((e.clientX - drag.r.left) / drag.r.width * 100) + '%';
    drag.s.style.top = ((e.clientY - drag.r.top) / drag.r.height * 100) + '%';
  });
  capa.addEventListener('pointerup', function () {
    if (!drag) return;
    var s = drag.s; s.classList.remove('is-drag');
    if (!drag.moved && !reducir) { s.classList.remove('is-pop'); void s.offsetWidth; s.classList.add('is-pop'); }
    drag = null;
  });
  sec.addEventListener('click', function (e) {
    if (e.target !== sec && !e.target.classList.contains('nb-stage')) return;
    var r = sec.getBoundingClientRect();
    estrella((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100, 10 + Math.random() * 9, Math.random() * 60 - 30, true);
  });
})();
