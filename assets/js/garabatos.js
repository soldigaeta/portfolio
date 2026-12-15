/* Garabatos a mano (referencias "MAS IDEAS VISUALES"): moños, tréboles, flores, cerezas, corazones,
   perlas, mariposas, flechas, espirales y botones de costura, dibujados con trazo de tinta.
   Sin estrellas ni destellos. Se usan siempre pegados a una foto, un papel o un título.

   Uso:  window.dd('bow', 'width:90px;left:-20px;top:-30px;color:var(--ink)', 'sticker')
         o en HTML  <span class="dd" data-dd="bow" style="..."></span>  (se completa solo)  */
(function () {
  'use strict';

  // Filtros SVG: "ink" engrosa y hace temblar el trazo (adornos y garabatos); ink2/ink3 sirven para que "hierva" al pasar el mouse
  function filters() {
    if (document.getElementById('dd-filters')) return;
    var f = function (id, seed, dil) {
      return '<filter id="' + id + '" x="-10%" y="-10%" width="120%" height="120%">' +
        (dil ? '<feMorphology in="SourceGraphic" operator="dilate" radius="' + dil + '" result="g"/>' : '') +
        '<feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="' + seed + '" result="n"/>' +
        '<feDisplacementMap in="' + (dil ? 'g' : 'SourceGraphic') + '" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter>';
    };
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'dd-filters'; svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    // "stamp": tinta de sello de goma, con puntitos sin tinta (calcados, sobre, letras impresas)
    var stamp = '<filter id="stamp" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 1.75" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>' +
      // versión suave para letras grandes: casi sólida, con apenas algún poro de tinta y el borde gastado
      '<filter id="stamp-soft" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="8" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.9" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="s"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3" result="w"/><feDisplacementMap in="s" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter>';
    svg.innerHTML = '<defs>' + f('ink', 2, .9) + f('ink2', 7, .9) + f('ink3', 13, .9) + f('hand', 3) + f('hand2', 9) + f('hand3', 21) + stamp + '</defs>';
    document.body.insertBefore(svg, document.body.firstChild);
  }

  function rot(paths, n, cx, cy) {
    var out = '';
    for (var i = 0; i < n; i++) out += '<g transform="rotate(' + (360 / n * i) + ' ' + cx + ' ' + cy + ')">' + paths + '</g>';
    return out;
  }
  function loops(w) { // línea de rulitos (subrayado a mano)
    var d = 'M4 20', x = 4;
    while (x < w - 30) { d += ' C' + (x + 14) + ' 4 ' + (x + 26) + ' 4 ' + (x + 26) + ' 15 C' + (x + 26) + ' 25 ' + (x + 15) + ' 24 ' + (x + 18) + ' 14'; x += 22; }
    return d + ' C' + (x + 8) + ' 6 ' + (x + 20) + ' 10 ' + (w - 4) + ' 16';
  }
  function pearls(n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1), x = 8 + t * 184, y = 10 + Math.sin(Math.PI * t) * 26, r = 5.2 - Math.abs(t - .5) * 2;
      s += '<circle class="f" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '"/><path class="hi" d="M' + (x - r * .45).toFixed(1) + ' ' + (y - r * .2).toFixed(1) + 'q1 -2 3 -2"/>';
    }
    return s;
  }

  var P = 'pathLength="1"';
  var LIB = {
    bow: [100, 100,
      '<path class="f" ' + P + ' d="M50 44C38 26 14 22 12 38C10 52 32 56 50 46"/><path class="f" ' + P + ' d="M50 44C62 26 86 22 88 38C90 52 68 56 50 46"/>' +
      '<path ' + P + ' d="M47 43C38 34 24 32 22 39"/><path ' + P + ' d="M53 43C62 34 76 32 78 39"/>' +
      '<path class="f" ' + P + ' d="M44 40C42 48 50 52 56 47C59 42 54 37 47 39Z"/>' +
      '<path ' + P + ' d="M46 50C42 62 36 74 26 88L34 86L36 94"/><path ' + P + ' d="M54 50C58 62 64 74 74 88L66 86L64 94"/>'],
    clover: [100, 100,
      '<path ' + P + ' d="M57 58C62 70 63 82 72 95"/>' +
      rot('<path class="f" ' + P + ' d="M50 48C44 44 34 36 36 26C38 18 48 18 50 27C52 18 62 18 64 26C66 36 56 44 50 48Z"/>', 4, 50, 50)],
    flower: [100, 100,
      rot('<path class="f" ' + P + ' d="M50 45C40 36 40 16 50 13C60 16 60 36 50 45Z"/>', 5, 50, 50) +
      '<circle class="f2" ' + P + ' cx="50" cy="50" r="7"/><path d="M47 49h.1M52 52h.1M51 47h.1"/>'],
    cherries: [100, 100,
      '<path ' + P + ' d="M33 61C38 42 50 24 62 12"/><path ' + P + ' d="M65 65C63 46 62 28 62 12"/>' +
      '<path class="f2" ' + P + ' d="M62 12C70 4 86 6 90 14C80 20 68 18 62 12Z"/><path d="M65 12C72 12 80 13 87 14"/>' +
      '<circle class="f" ' + P + ' cx="32" cy="74" r="13"/><circle class="f" ' + P + ' cx="66" cy="78" r="13"/>' +
      '<path d="M25 70C26 66 29 64 32 63M59 74C60 70 63 68 66 67"/>'],
    heart: [100, 100,
      '<path class="f" ' + P + ' d="M50 86C24 66 10 46 20 30C30 16 46 22 50 34C54 22 70 16 80 30C90 46 76 66 50 86Z"/>' +
      '<path ' + P + ' d="M47 80C27 64 16 47 23 33"/>'],
    butterfly: [100, 100,
      '<path class="f" ' + P + ' d="M50 48C40 24 14 18 14 34C14 48 34 52 50 50Z"/><path class="f" ' + P + ' d="M50 48C60 24 86 18 86 34C86 48 66 52 50 50Z"/>' +
      '<path class="f2" ' + P + ' d="M50 52C38 56 24 70 32 80C40 88 48 70 50 56Z"/><path class="f2" ' + P + ' d="M50 52C62 56 76 70 68 80C60 88 52 70 50 56Z"/>' +
      '<path ' + P + ' d="M50 38V66M50 38C46 28 42 24 37 22M50 38C54 28 58 24 63 22"/>'],
    arrow: [120, 60, '<path ' + P + ' d="M6 46C30 56 72 50 104 20"/><path ' + P + ' d="M89 17L105 19L100 34"/>'],
    swirl: [100, 100, '<path ' + P + ' d="M50 50C50 46 56 46 56 50C56 58 44 58 44 50C44 38 62 38 62 50C62 66 38 66 38 50C38 30 70 30 70 50C70 74 30 74 30 50C30 24 78 22 80 46"/>'],
    loops: [240, 30, '<path ' + P + ' d="' + loops(240) + '"/>'],
    pearls: [200, 50, '<path ' + P + ' d="M6 8C60 52 140 52 194 8" style="stroke-width:1.2"/>' + pearls(17)],
    button: [40, 40,
      '<circle class="b" cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="12.5" style="stroke-width:1.2;opacity:.55"/>' +
      '<circle class="h" cx="15.5" cy="15.5" r="2.3"/><circle class="h" cx="24.5" cy="15.5" r="2.3"/><circle class="h" cx="15.5" cy="24.5" r="2.3"/><circle class="h" cx="24.5" cy="24.5" r="2.3"/>' +
      '<path class="th" d="M15.5 15.5L24.5 24.5M24.5 15.5L15.5 24.5"/>']
  };

  // todos los trazos con pathLength=1 (para que se dibujen al aparecer)
  Object.keys(LIB).forEach(function (k) { if (k !== 'button') LIB[k][2] = LIB[k][2].replace(/<(path|circle)(?![^>]*pathLength)/g, '<$1 pathLength="1"'); });

  window.dd = function (name, style, extra) {
    var g = LIB[name];
    if (!g) return '';
    return '<span class="dd dd--' + name + (extra ? ' ' + extra : '') + '" aria-hidden="true"' + (style ? ' style="' + style + '"' : '') + '>' +
      '<svg viewBox="0 0 ' + g[0] + ' ' + g[1] + '" style="aspect-ratio:' + g[0] + '/' + g[1] + '">' + g[2] + '</svg></span>';
  };

  filters();
  Array.prototype.forEach.call(document.querySelectorAll('.dd[data-dd]'), function (el) {
    var g = LIB[el.getAttribute('data-dd')];
    if (!g) return;
    el.classList.add('dd--' + el.getAttribute('data-dd'));
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg viewBox="0 0 ' + g[0] + ' ' + g[1] + '" style="aspect-ratio:' + g[0] + '/' + g[1] + '">' + g[2] + '</svg>';
  });
})();
