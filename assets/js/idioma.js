/* Idioma del sitio: todo en castellano o todo en inglés, con el botón ES / EN del menú (pedido de Sol).
   Va después de proyectos.js y antes de main.js.
   - La elección se guarda en el navegador. Por defecto, castellano.
   - PARES: rótulos y frases sueltas [castellano, inglés]. Se cambian solos en cualquier texto que aparezca en la página.
   - data-es / data-en en el HTML: para títulos y párrafos con negritas o resaltador adentro.
   - EN: los textos largos de cada proyecto en inglés (descripción, info, carta, créditos). */
(function () {
  'use strict';
  var LANG = 'es';
  try { if (localStorage.getItem('idioma') === 'en') LANG = 'en'; } catch (e) {}
  window.LANG = LANG;
  document.documentElement.lang = LANG;

  var PARES = [
    ['Producción', 'Production'], ['Vestime', 'Dress me up'], ['Modelaje', 'Modeling'], ['Sobre mí', 'About me'], ['Contacto', 'Contact'], ['Producción de moda', 'Fashion production'],
    ['de', 'of'], ['Directora creativa & productora de moda', 'Creative director & Fashion producer'], ['Directora creativa & productora de moda', 'Creative director & fashion producer'],
    ['abrime!', 'open me!'], ['pasá las hojas!', 'flip the pages!'],
    ['Tocá el diario para abrirlo', 'Tap the diary to open it'],
    ['Tocá las páginas, usá las flechas o deslizá para pasar las hojas', 'Tap the pages, use the arrows or swipe to flip through'],
    ['Tocá la página, usá las flechas o deslizá para pasar las hojas', 'Tap the page, use the arrows or swipe to flip through'],
    ['Ver proyecto →', 'See project →'], ['Ver proyecto', 'See project'], ['Créditos', 'Credits'], ['Próximo proyecto', 'Next project'], ['Inicio', 'Home'],
    ['Leé', 'Read'], ['la', 'the'], ['carta', 'letter'], ['Por', 'By'], ['Cerrar ✕', 'Close ✕'], ['Reproduciendo', 'Now playing'],
    ['Nombre', 'Name'], ['Estudios', 'Studies'], ['Idiomas', 'Languages'], ['Español · Inglés C1 · Japonés', 'Spanish · English C1 · Japanese'],
    ['Diseño y Gestión de Estéticas para la Moda ·', 'Fashion Aesthetics Design & Management ·'], ['Diseño y Gestión de Estéticas para la Moda · UADE', 'Fashion Aesthetics Design & Management · UADE'],
    ['Buenos Aires · Válido:', 'Buenos Aires · Valid:'], ['para siempre', 'forever'],
    ['¿Qué hago?', 'What i do?'], ['Sobre mí →', 'About me →'], ['CV creativo ↗', 'Creative CV ↗'],
    ['Producciones · fashion films · estilismo', 'Productions · fashion films · styling'], ['Campañas · lookbooks · e-commerce', 'Campaigns · lookbooks · e-commerce'],
    ['Teléfono', 'Phone'], ['Descargar PDF', 'Download PDF'],
    ['Si te gusta lo que ves, contáctame, proponé tus ideas y te ayudo a concretarlas.', 'If you like what you see, hit me up, pitch me your ideas and I\'ll help you make them happen.'],
    ['Archivo', 'Archive'], ['Ver Modelaje →', 'See Modeling →'], ['Ver Producción de moda →', 'See Fashion production →'], ['elegí una foto para verla', 'pick a photo to see it'],
    ['Sobre', 'About'], ['mí', 'me'], ['Trabajos seleccionados', 'Selected works'], ['Lo básico', 'The basics'], ['Vivo en', 'Based in'],
    ['Locación', 'Location'], ['Horas totales', 'Total hours'], ['Días', 'Days'], ['Personas en set', 'People on set'],
    ['Concepto', 'Concept'], ['Paleta de color', 'Color palette'], ['Tema', 'Theme'], ['Premisa', 'Premise'], ['Morfología', 'Morphology'], ['Estilismo', 'Styling'],
    ['El aroma del tiempo', 'The scent of time'], ['Arte y referencias', 'Art & references'], ['Sinopsis', 'Synopsis'],
    ['Revista', 'Magazine'], ['Campaña', 'Campaign'], ['Campaña de moda · Simone Rocha × H&M', 'Fashion campaign · Simone Rocha × H&M'], ['Fotonovela', 'Photo story'],
    ['ver', 'see'], ['pasar', 'flip'], ['leeme', 'read me'], ['abrime', 'open me'],
    ['Ir al contenido', 'Skip to content'], ['Página no encontrada', 'Page not found'], ['Volver al inicio', 'Back home']
  ];
  // con números adentro: [expresión, reemplazo] para cada sentido
  var REGLAS = LANG === 'es'
    ? [[/^(\d+) projects$/, '$1 proyectos'], [/^(\d+) photos$/, '$1 fotos'], [/^(\d+) photo$/, '$1 foto'], [/^(\d+) pages$/, '$1 páginas'], [/^Side ([AB]) · /, 'Lado $1 · '], [/^Project file · /, 'Expediente · '], [/^Portfolio · (\d)/, 'Portfolio · $1']]
    : [];
  var MAPA = {}, de = LANG === 'es' ? 1 : 0, a = LANG === 'es' ? 0 : 1;
  PARES.forEach(function (p) { if (!(p[de] in MAPA)) MAPA[p[de]] = p[a]; });

  function texto(n) {
    var v = n.nodeValue, k = v.trim();
    if (!k) return;
    var out = MAPA.hasOwnProperty(k) ? MAPA[k] : null;
    if (out === null) for (var i = 0; i < REGLAS.length; i++) if (REGLAS[i][0].test(k)) { out = k.replace(REGLAS[i][0], REGLAS[i][1]); break; }
    if (out !== null && out !== k) n.nodeValue = v.replace(k, out);
  }
  function traducir(root) {
    if (!root) return;
    if (root.nodeType === 3) return texto(root);
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.tagName)) return;
    var attr = 'data-' + LANG, els = root.querySelectorAll ? Array.prototype.slice.call(root.querySelectorAll('[' + attr + ']')) : [];
    if (root.hasAttribute && root.hasAttribute(attr)) els.push(root);
    els.forEach(function (el) { if (el.getAttribute('data-hecho') !== LANG) { el.innerHTML = el.getAttribute(attr); el.setAttribute('data-hecho', LANG); } });
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) if (!/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) list.push(n);
    list.forEach(texto);
  }
  window.traducir = traducir;
  traducir(document.body);
  if ('MutationObserver' in window) new MutationObserver(function (ms) {
    ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, traducir); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  // botón del menú: cambia el idioma y vuelve a armar la página
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-idioma]');
    if (!b) return;
    try { localStorage.setItem('idioma', LANG === 'en' ? 'es' : 'en'); } catch (err) {}
    location.reload();
  });

  /* ---------- nombres de las categorías ---------- */
  window.CATEGORIAS = LANG === 'en' ? { produccion: 'Fashion production', modelaje: 'Modeling' } : { produccion: 'Producción de moda', modelaje: 'Modelaje' };
  if (LANG !== 'en') return;

  /* ---------- los proyectos en inglés ---------- */
  var EN = {
    'el-plumero': { descripcion: ['Inspired by the Argentine magazine **El Plumero**.'] },
    'antimoda': {
      descripcion: ['An experimental fashion film where **Muay Thai** meets the female body.'],
      carta: { titulo: 'Antimoda', firma: 'Acuña, Cols, Di Gaeta', secciones: [
        { t: 'Muay Thai', p: [
          'During wartime, Thai soldiers needed techniques that worked without weapons. That is how Muay Boran (“ancient boxing”) was born, later evolving into modern Muay Thai. Beyond the fight itself, Muay Thai teaches respect, discipline, humility and self-control. The Wai Kru Ram Muay (the ritual dance before a fight) expresses gratitude towards the master, the family and the tradition.',
          'Traditionally, Muay Thai was male territory in Thailand: women could not step into the ring or touch certain sacred elements such as the mongkon (the ritual headband), because they were believed to “taint” the space. That idea came from old Buddhist and animist beliefs about the feminine and the sacred. Even so, many women trained in secret or outside the temples. From the 90s on, and even more in the 2000s, they started competing professionally, earning respect in Thailand and around the world.'
        ] },
        { t: 'The female body', p: [
          'In Muay Thai the female body works as a device of resignification. It does not just imitate tradition, it shifts it: it brings in new sensibilities, new narratives about power, endurance and violence. Where the warrior\'s body stood as a symbol of domination, the body of the woman fighter embodies autonomy and defiance.'
        ] },
        { t: 'What is fashion and what isn\'t?', p: [
          'What counts as clothing and what stops being it? In a liquid modernity, where meanings blur and identities are reinvented with every gesture, clothes stop being a simple wrapping. They become a language, an extension of thought. Every garment is a shifting sign that can be resignified and carry a personal philosophy. Getting dressed is building a morphology of the self: a visible picture of strength, wisdom and inner power.',
          'Here the Muay Thai gloves turn into a symbol of endurance and discipline. It starts as an aesthetic choice: out on the street, in everyday life, they no longer speak of physical fighting but of the inner fight, of the balance between vulnerability and firmness. They are a silent manifesto: a reminder that strength can also be delicate, and that defence can be a form of beauty.'
        ] }
      ] }
    },
    'mater-muta-back': {
      descripcion: ['Behind-the-scenes photos from the shoot of the fashion film Mater Muta, capturing how the piece was built aesthetically and performatively. Featuring models Martina Morbelli and Diamela Viani, whose bodies work as an active support for the proposal.'],
      info: [
        { t: 'Theme', p: ['Perverse mania'] },
        { t: 'Premise', p: ['Time does not move forward, it just repeats and rots. The woman orchestrates it all: disgust and ecstasy blur together, and the depraved becomes family, ritual.'] },
        { t: 'Storyline', p: [
          '**Setup.** A woman arrives at a big old mansion.',
          '**Development.** As she moves through the rooms of the house, the walk turns into an ever denser, more ambiguous exploration.',
          '**Conflict.** Along the way she meets the people who live there; each encounter reveals intimate stories and a way of living together that is as strange as it is disturbing.',
          '**Ending.** Little by little, the house and those who once seemed to be its victims end up absorbing her, folding her completely into their logic and their fate.'
        ] }
      ],
      creditos: ['Direction · Gabriel Cols, Guillermina Acuña', 'Assistant director · Valentina Schulz Vera, Victoria Sánchez Toscano', 'Script · Guillermina Acuña', 'Production · Victoria Sánchez Toscano', 'Art direction · Sol Di Gaeta', 'Art and wardrobe assistant · Valentina Schulz Vera', 'Director of photography · Malena Casale (FUC)', '1AC · Charo Martinez', 'Gaffer · Alejo Soria', 'Electricians · Lara Volnovich, Matina Rosales, Ezequiel Ferrando', 'Camera · Santiago Doval', 'Sound · Gabriel Cols, Guillermina Acuña', 'Editing · Gabriel Cols']
    },
    'fashion-film': {
      carta: { titulo: 'What is fashion to us?', secciones: [
        { t: 'Concept', p: [
          'Fashion is approached as an unstable construction of identity, a system shaped by the cultural, the social and the emotional. It is not just clothing: it is self-design, a need to express and a search for validation.',
          'The bedroom appears as an intimate territory, a mental space where the subject retreats and builds herself. A wonderland of her own, full of objects, rituals and signs that work as extensions of the body. There, the protagonist exists without being watched.'
        ] },
        { t: 'Narrative and mood', p: [
          'The film sits on the threshold: the moment right before stepping out into the world. A suspended time in which the body gets ready to be seen, read and judged. Getting dressed stops being an everyday act and becomes exposure.',
          'The inner world breaks through the surface with dreamlike, fragmented resources: projections on the body, erratic voices, overlays and discontinuous images. Reality gets distorted. The body becomes a screen, a support for everything that cannot be said.'
        ] }
      ] }
    },
    'pretty-ghosts': {
      creditos: ['Production, styling and photo assistance by me', 'Photography by @guillotinha'],
      info: [
        { t: 'Concept', p: ['The proposal explores the brand\'s **deconstructed femininity**, mixing traditional elements with an avant-garde, contemporary aesthetic. It aims to reflect familiarity, warmth and everything that points to the homiest kind of bond, in an isolated sense, drawing on Rocha\'s cultural heritage, both Irish and Chinese.', 'Textures, elements of femininity and masculinity, and organic, layered silhouettes let **fragility and strength** live on the same plane.'] },
        { t: 'Color palette', p: ['For the colour story we used warm tones like **pink**, traditionally tied to femininity and romance, and **nude**, a versatile neutral base that feels timeless. These tones are balanced with **black**, used strategically as a contrast colour to add visual depth and give the aesthetic a punk sensibility.'], paleta: ['#f4b6c4', '#0d0b0c', '#fbfaf7', '#e3c6a8'] }
      ]
    },
    'dulce-castigo': {
      bajada: 'Photo story',
      descripcion: ['Three friends meet in a park to enjoy an idyllic picnic day. But the harmony breaks when one of them gives in to temptation and devours the only two cupcakes of the feast, and ends up getting her **sweet punishment**.'],
      info: [{ t: 'Art & references', p: ['It takes on traits of the **Rococo** period, such as pastel colours, exuberance, outdoor activities and fantasy blended with reality, and mixes them with present-day elements like the wardrobe, the props and the premise, resulting in a contemporary piece. References: “Pearl” by Ti West and “Marie Antoinette” by Sofia Coppola.'] }],
      creditos: ['By Guillermina Acuña, Carmina Lenarduzzi, Josefina Possetti, Sol Garcia Di Gaeta and Tomás Lara']
    },
    'membrana': {
      descripcion: ['A design of unconventional three-dimensional accessories built from vectorised shapes, treating the object as an **expressive device** rather than a functional one. The proposal revolves around the idea of **skin as a membrane**, a sensitive border between inside and outside that records the body\'s experience and makes it visible.'],
      info: [
        { t: 'Premise', p: ['**Living exposure**'] },
        { t: 'Morphology', p: ['The piece is organised as a modular structure in **enveloping expansion**, made with soft materials through repetition, layering and interlocking; **repetition** sets a diagonal visual path that sparks an **organic** tension. Its **irregular** volumes, rough in texture and pulsing red, evoke an organism in the **middle of mutating**, swinging between dynamic **asymmetries** and moments of formal balance. The build-up of modules on the shoulders concentrates the **point of tension**, heightening the sense of **growth** and **weight**. Like a second skin in **transformation**, the accessory clings to the body to make visible the intimate things beating under the surface.'] }
      ],
      creditos: ['Design of Complementary Objects and Hybrid Artefacts', 'Levy, Garibaldi, Di Gaeta, Sabbag']
    },
    'humdrumstadt-lookbook': {
      info: [
        { t: 'Concept', p: ['A bold fusion between the imagery of **summer** (sun, tanned skin, nature, freshness) and the aesthetic of **winter** (warm clothes, heavy textures, layers). It is a visual dialogue between seasons, where sun-kissed, laid-back bodies wear pieces usually linked to the cold. The contrast creates an aesthetic tension that is provocative, sensual and contemporary.'] },
        { t: 'Styling', p: ['Winter looks with a wide palette of **saturated colours**, clashing prints and layered pieces that add up to something out of the ordinary, next to beach elements like pools and inflatables.'] }
      ]
    },
    'diseno-de-objetualidades': {
      carta: { titulo: 'Euphoria', firma: 'Levy, Garibaldi, Sabbag, Di Gaeta', secciones: [
        { t: 'Euphoria', p: [
          'A state of visual and sensory intensity that breaks with neutrality. It is an exaltation that overflows the limits of the everyday; an energy that expands body and mind, a vibration that speeds things up and turns the perception of the present into an instant of absolute intensity.',
          'In psychology, euphoria is defined as a positive affective shift that can range from intense joy to a state of extreme excitement.'
        ] },
        { t: 'Where it lives in the body', p: [
          '**Spine.** The structural and energetic axis of the body → euphoria can be felt as a rush that climbs from the base upwards, like a burst of energy running vertebra by vertebra. A feeling of expansion; of wanting to “straighten up” or grow taller.',
          '**Shoulders.** A zone of tension and release. They express an energetic discharge, the physical overflow that cannot be held back (they rise, shake, join the expansive movement).'
        ] },
        { t: 'Conceptual approach', p: ['Climax (theme) / Frenzy (premise)'] },
        { t: 'Morphological approach', p: ['The multiple escapes towards an outside that cannot be contained. The form does not close: it insists, vibrates, repeats itself like an echo that overflows its origin. There is no fixed centre, just a pulse that interrupts and multiplies. Accumulation does not tidy things up: it unleashes. It grows in progression, climbing until it gets out of control.'] },
        { t: 'Materials', p: ['EVA foam. Organic supermodules in 2 sizes, folded into cylinders at the tips. Geometric module folded diagonally over its own back.', 'Module sizes: 10 cm and 7 cm.'] }
      ] }
    },
    'tecnologia-digital': { descripcion: ['Vector illustration for a cover, made in Adobe Illustrator.'] },
    'aftertouch': { creditos: ['Photography by @locenteno.ph', 'Production, styling and photo assistance by me'] },
    'la-cosmetica-del-futuro': {
      carta: { titulo: 'Mycozen', secciones: [
        { t: 'Narrative', p: [
          'In the year 2070, humanity faces an unprecedented climate crisis, made worse by phenomena like extreme humidity. In this scenario, the unstoppable spread of fungi and mould has forced people to adapt, developing strategies to make the most of these organisms. Fungi do not just invade the physical environment, they also take over the human body, which becomes new fertile ground for their symbiotic expansion.',
          'This scenario has led to a new appreciation of how ecosystems are interconnected, where living alongside non-human forms of life has encouraged a deeper understanding of nature. The presence of fungus on the skin and inside the human habitat is no longer seen as a threat, but as a chance to rethink the limits between the human and the non-human.'
        ] },
        { t: 'Statements', p: [
          'In 2024, the European Union warned about the risks of solar geoengineering. Altering the atmosphere with aerosols could cause irregular rainfall, biodiversity loss and humidity imbalances that favour the spread of fungi. (The Verge, 2024)',
          'In 2025, mycelium is explored as a regenerative material, able to form a symbiosis with human skin. This anticipates products that grow on the body, like living organisms that are both aesthetic and functional. (Dezeen, 2025)'
        ] },
        { t: 'Conceptual approach', p: ['**Theme.** Interconnected ecosystems', '**Premise.** Fungal abundance'] },
        { t: 'Morphological approach', p: ['Natural symbiosis is valued over functionality. Fungal abundance is embraced through a philosophy of care based on letting the fungus spread on the self. Secretion happens within one single ecosystem that encourages the build-up of organisms, which keep growing both in their habitat and on the dermis.'] }
      ] },
      info: [
        { t: 'The scent of time', p: [
          'MYCOZENE connects with The Scent of Time by Byung-Chul Han because it proposes a new way of inhabiting time. Han says that today the problem is not speed, but that time is fragmented: everything is present, with no depth or meaning.',
          'MYCOZENE imagines a mycotic future where, instead of speeding up, we learn to **linger**. Mycelium stands for a slow, organic, damp kind of time. A time that does not run, but **grows and branches out**.'
        ] },
        { t: 'Sporae', p: ['A sponge that grows living fungi. It is a small dermal device that fits on the finger (like a thimble or a skin capsule), where bioactive fungi chosen for their regenerative, moisturising or symbolic properties thrive. It works as a **living brush**: it does not just apply, it interacts with the surface of the skin, leaving it pigmented, moisturised or marked with temporary biological signals.'] },
        { t: 'Micelium veil', p: ['An organic cosmetic device made of living mycelium that is placed over the face. As it clings on, it creates a fertile environment where mould thrives in symbiosis with the dermis, promoting a cell regeneration that is not about “looking younger” but about becoming part of nature. The result is a **living skin**, contaminated on purpose, where the body turns into fertile soil.'] }
      ]
    },
    'the-office': { descripcion: ['E-commerce for @hey.blackkstore'] },
    'static-angel': { creditos: ['Photos by @locenteno.ph', 'Produ by me'] },
    'left-on-read': { creditos: ['Photos by @locenteno.ph', 'Produ by me'] },
    'look-book-002': { creditos: ['Production made with:', '@ph_valper'] }
  };
  (window.PROYECTOS || []).forEach(function (p) { var e = EN[p.slug]; if (e) for (var k in e) p[k] = e[k]; });
})();
