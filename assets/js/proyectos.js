/*
  CONTENIDO DEL PORTFOLIO
  =======================
  Este es el único archivo que hay que editar para agregar, quitar o reordenar proyectos.

  Cada proyecto:
    slug         nombre de la carpeta en assets/img/proyectos/ (sin espacios ni tildes)
    titulo       tal como se muestra
    anio         año
    categoria    "produccion" (Producción de moda) o "modelaje" (Modelaje)
    descripcion  lista de párrafos (opcional)
    textos       lista de párrafos que se intercalan entre las fotos, como notas (opcional)
    carta        texto del proyecto que se lee abriendo un sobre (opcional):
                   { titulo, firma, secciones: [{ t: 'Subtítulo', p: ['párrafo', ...] }] }   (**así** = negrita)
    creditos     lista de líneas de créditos (opcional)
    portada      número de la foto que se usa como portada en las grillas
    medios       secuencia de la página del proyecto, en orden:
                   "01", "02"...            → fotos (assets/img/proyectos/<slug>/01-sm.jpg, -md.jpg, -lg.jpg)
                   { video: "https://..." } → video embebido (16:9)

  Los textos y créditos están copiados textualmente de soldigaeta.myportfolio.com.
  El orden de los proyectos (dentro de cada categoría) y de las fotos respeta el portfolio original.
*/

window.CATEGORIAS = {
  produccion: 'Fashion production',
  modelaje: 'Modeling'
};

// CUADERNO de la home (trabajos destacados), en orden de páginas.
//   firma:     foto pegada en la página izquierda, junto al cartel con el título
//   derecha:   fotos de la página derecha (1 vertical = a sangre; varias = pegadas)
//   palabras:  las dos palabras gigantes que acompañan la doble página (arriba / abajo)
window.CUADERNO = [
  { slug: 'pretty-ghosts',         firma: '04', derecha: ['02', '07'], palabras: ['Lindas', 'y buenas'] },
  { slug: 'dulce-castigo',         firma: '02', derecha: ['04', '06'], palabras: ['Dulce', 'castigo'] },
  { slug: 'humdrumstadt-lookbook', firma: '06', derecha: ['05'],       palabras: ['Humdrumstadt', 'lookbook'] },
  { slug: 'aftertouch',            firma: '01', derecha: ['07'],       palabras: ['After', 'touch'] },
  { slug: 'mater-muta-back',       firma: '02', derecha: ['01'],       palabras: ['Mater muta', 'back'] }
];
// Los destacados aparecen primero en su categoría
window.DESTACADOS = window.CUADERNO.map(function (c) { return c.slug; });

// DISEÑO de cada página de proyecto (refs "REFERENCIAS 3/PROYECTOS REFERENCIA"): [estructura, tono]
//   film     pantalla con el video andando + tira de película con las fotos        (fashion films)
//   dossier  hoja de expediente con anillos, fotos pinchadas y un hilo que las une  (ref "the cure")
//   scrap    collage de fotos grandes con papeles de color y nota de créditos     (ref "Flavia Romano")
//   feature  una foto gigante de fondo y las demás chiquitas encima, numeradas     (ref "@i8heart")
//   gallery  pliego con fotos de esquinas redondeadas en escalera                  (ref "download 98")
//   frame    las fotos hacen de marco alrededor del texto                          (ref "download 99")
//   single   una sola obra enmarcada con su cartelito de museo
//   editorial doble página de revista: foto en arco, fotos numeradas con esquinas redondeadas (ref "download 91")
//   revista  revista de papel que se hojea (para trabajos editoriales)
//   tonos: noir · rosa · crema · malva
window.DISENOS = {
  'el-plumero':               ['revista', 'malva'],
  'antimoda':                 ['film', 'noir'],
  'fashion-film':             ['film', 'rosa'],
  'mater-muta-back':          ['dossier', 'noir'],
  'la-cosmetica-del-futuro':  ['dossier', 'rosa'],
  'diseno-de-objetualidades': ['dossier', 'crema'],
  'pretty-ghosts':            ['scrap', 'rosa'],
  'dulce-castigo':            ['scrap', 'noir'],
  'the-other-woman':          ['scrap', 'crema'],
  'a-veces-kill-flora':       ['scrap', 'malva'],
  'aftertouch':               ['editorial', 'rosa'],
  'capsula-ultravioleta':     ['feature', 'noir'],
  'static-angel':             ['feature', 'crema'],
  'left-on-read':             ['feature', 'malva'],
  'humdrumstadt-lookbook':    ['gallery', 'rosa'],
  'dex-creative':             ['gallery', 'noir'],
  'look-book-002':            ['gallery', 'malva'],
  'membrana':                 ['frame', 'crema'],
  'the-office':               ['frame', 'noir'],
  'tecnologia-digital':       ['single', 'rosa']
};

// Helper: genera ["01", "02", ... "nn"]
function fotos(n, desde) {
  var out = [];
  for (var i = desde || 1; i <= n; i++) out.push((i < 10 ? '0' : '') + i);
  return out;
}

window.PROYECTOS = [
  /* ---------- Producción de moda ---------- */
  {
    // revista propia (2026). Las 71 páginas salen de la versión entregada (flipbook de Heyzine, n° 42),
    // no del PDF de "Power points", que era el archivo de trabajo con notas y piezas sueltas
    slug: 'el-plumero',
    titulo: 'El plumero',
    anio: 2026,
    categoria: 'produccion',
    bajada: 'Magazine',
    descripcion: ['Inspirada en la revista argentina **El Plumero**.'],
    portada: '01',
    medios: fotos(71)
  },
  {
    slug: 'antimoda',
    titulo: 'Antimoda',
    anio: 2025,
    categoria: 'produccion',
    descripcion: [
      'Fashion film experimental que cruza el **Muay Thai** con el cuerpo femenino.'   // los nombres ya están en la firma de la carta
    ],
    carta: {
      titulo: 'Antimoda',
      firma: 'Acuña, Cols, Di Gaeta',
      secciones: [
        { t: 'Muay Thai', p: [
          'Durante la guerra, los soldados tailandeses necesitaban técnicas efectivas sin armas. De ahí surgió el Muay Boran (“boxeo antiguo”), que luego evolucionó en el Muay Thai moderno. Más allá de la pelea, el Muay Thai enseña respeto, disciplina, humildad y autocontrol. El Wai Kru Ram Muay (la danza ritual antes del combate) expresa gratitud hacia el maestro, la familia y la tradición.',
          'Tradicionalmente, el Muay Thai fue un territorio masculino en Tailandia: las mujeres no podían subir al ring ni tocar ciertos elementos sagrados como el mongkon (la vincha ritual), porque se creía que “impurificaban” el espacio. Esa idea venía de antiguas creencias budistas y animistas sobre lo femenino y lo sagrado. Aun así, muchas mujeres entrenaban en secreto o fuera de los templos. Desde los años 90, y con más fuerza en los 2000, empezaron a competir profesionalmente, ganando respeto tanto en Tailandia como en el resto del mundo.'
        ] },
        { t: 'El cuerpo femenino', p: [
          'El cuerpo femenino en el Muay Thai actúa como dispositivo de resignificación. No se limita a imitar la tradición, sino que la desplaza: introduce nuevas sensibilidades, nuevas narrativas sobre el poder, la resistencia y la violencia. Allí donde el cuerpo del guerrero funcionaba como símbolo de dominio, el cuerpo de la mujer peleadora encarna autonomía y desafío.'
        ] },
        { t: '¿Qué es moda y qué no lo es?', p: [
          '¿Qué es indumentaria y qué deja de serlo? En una modernidad líquida, donde los significados se desdibujan y las identidades se reinventan con cada gesto, la ropa deja de ser una simple envoltura. Se convierte en un lenguaje, en una extensión del pensamiento. Cada prenda es un signo mutable, capaz de ser resignificado, de portar una filosofía personal. Vestirse es construir una morfología del yo: una representación visible de la fuerza, la sabiduría y la potencia interior.',
          'Los guantes de Muay Thai se transforman aquí en un símbolo de resistencia y disciplina. Empieza siendo una decisión estética: en la calle, en lo cotidiano, ya no hablan de lucha física, sino de la pelea interior, del equilibrio entre la vulnerabilidad y la firmeza. Son un manifiesto silencioso: un recordatorio de que la fuerza también puede ser delicadeza, y que la defensa puede ser una forma de belleza.'
        ] }
      ]
    },
    portada: '01',
    medios: [{ video: 'https://www-ccv.adobe.io/v1/player/ccv/IbWSaZSkyrE/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View' }, '01', '05', '06', '07']   // 02–04 son texto: está en la carta
  },
  {
    slug: 'mater-muta-back',
    titulo: 'Mater muta back',
    anio: 2025,
    categoria: 'produccion',
    descripcion: [
      'Fotografías del detrás de escena del rodaje del fashion film Mater Muta, que registran el proceso de construcción estética y performática de la pieza. Participan las modelos Martina Morbelli y Diamela Viani, cuyos cuerpos funcionan como soporte activo de la propuesta.'
      // arte y vestuario: ya figuran en los créditos
    ],
    // de la presentación "Power points/Mater muta.pdf" (la foto 05 también sale de ahí; Sol sacó las otras: vestuario, pasillo y escalera)
    info: [
      { t: 'Theme', p: ['Perversa manía'] },
      { t: 'Premise', p: ['El tiempo no avanza, solo se repite y se pudre. La mujer lo orquesta todo: la repulsión y el éxtasis se confunden, y lo depravado se convierte en familia, en ritual.'] },
      { t: 'Storyline', p: [
        '**Planteamiento.** Una mujer llega a una gran casona antigua.',
        '**Nudo.** A medida que avanza por los distintos espacios de la casa, el recorrido se vuelve una exploración cada vez más densa y ambigua.',
        '**Conflicto.** En ese tránsito conoce a quienes la habitan; cada encuentro revela historias íntimas y una forma de convivencia tan extraña como perturbadora.',
        '**Desenlace.** De manera progresiva, la casa y quienes antes parecían víctimas de ella terminan por absorberla, integrándola por completo a su lógica y a su destino.'
      ] }
    ],
    datos: [['Location', 'La Insólita, Almagro'], ['Total hours', '17'], ['Days', '2'], ['People on set', '20']],
    creditos: [
      'Dirección · Gabriel Cols, Guillermina Acuña',
      'Asistente de dirección · Valentina Schulz Vera, Victoria Sánchez Toscano',
      'Guion · Guillermina Acuña',
      'Producción · Victoria Sánchez Toscano',
      'Dirección de arte · Sol Di Gaeta',
      'Asistente de arte y vestuario · Valentina Schulz Vera',
      'Dirección de fotografía · Malena Casale (FUC)',
      '1AC · Charo Martinez',
      'Gaffer · Alejo Soria',
      'Eléctricos · Lara Volnovich, Matina Rosales, Ezequiel Ferrando',
      'Cámara · Santiago Doval',
      'Sonido · Gabriel Cols, Guillermina Acuña',
      'Montaje · Gabriel Cols'
    ],
    portada: '02',
    medios: fotos(5)
  },
  {
    slug: 'fashion-film',
    titulo: 'Fashion film',
    anio: 2025,
    categoria: 'produccion',
    carta: {
      titulo: '¿Qué es la moda para nosotras?',
      secciones: [
        { t: 'Concepto', p: [
          'La moda se aborda como una construcción identitaria inestable, un sistema atravesado por lo cultural, lo social y lo emocional. No es solo indumentaria: es diseño de sí, necesidad de expresión y búsqueda de validación.',
          'La habitación aparece como un territorio íntimo, un espacio mental donde el sujeto se repliega y se construye. Un wonderland propio, cargado de objetos, rituales y signos que funcionan como extensiones del cuerpo. Allí, la protagonista existe sin ser mirada.'
        ] },
        { t: 'Narrativa y clima', p: [
          'El film se sitúa en el umbral: el instante previo a salir al mundo. Un tiempo suspendido donde el cuerpo se prepara para ser visto, leído y juzgado. Vestirse deja de ser acción cotidiana para convertirse en exposición.',
          'Lo interno irrumpe sobre la superficie a través de recursos oníricos y fragmentados: proyecciones sobre el cuerpo, voces erráticas, superposiciones e imágenes discontinuas. La realidad se distorsiona. El cuerpo deviene pantalla, soporte de todo aquello que no puede decirse.'
        ] }
        // (se sacó el cierre "de lo protegido a lo expuesto": repetía el umbral y la exposición de arriba)
      ]
    },
    portada: '06',
    medios: [{ video: 'https://www-ccv.adobe.io/v1/player/ccv/TuAIMDP8R2Q/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View' }, '03', '04', '06']   // 01, 02 y 05 son texto: está en la carta
  },
  {
    slug: 'pretty-ghosts',
    titulo: 'Lindas y buenas',
    anio: 2025,
    categoria: 'produccion',
    creditos: [
      'Producción, estilismo y asistencia en fotografía por mí',
      'Fotografía por @guillotinha'
    ],
    // de la presentación "Power points/Lindas y buenas.pdf" (campaña de moda para Simone Rocha × H&M)
    bajada: 'Fashion campaign · Simone Rocha × H&M',
    info: [
      // Concept + Goal unidos (se repetían la marca, la feminidad y "la fragilidad y la fuerza/grandeza")
      { t: 'Concept', p: ['La propuesta explora la **feminidad deconstruida** de la marca, combinando elementos tradicionales con una estética vanguardista y contemporánea. Se busca reflejar la familiaridad, la calidez y aspectos que remiten a la vinculación más hogareña en un sentido aislado, inspirándose en la herencia cultural de Rocha, tanto irlandesa como china.', 'Texturas, elementos de feminidad y masculinidad y siluetas orgánicas y superpuestas hacen convivir en un mismo plano **la fragilidad y la fuerza**.'] },
      { t: 'Color palette', p: ['En la colorimetría empleamos tonalidades cálidas como el **rosa**, asociado tradicionalmente a la feminidad y el romanticismo, así como el **nude**, que actúa como una base neutra versátil que transmite atemporalidad. Estas tonalidades se equilibran mediante la incorporación del **negro**, utilizado estratégicamente como color de contraste para introducir un elemento de profundidad visual, que aporta a la estética una sensibilidad punk.'],
        paleta: ['#f4b6c4', '#0d0b0c', '#fbfaf7', '#e3c6a8'] }
    ],
    portada: '01',
    medios: fotos(9)
  },
  {
    slug: 'dulce-castigo',
    titulo: 'Dulce castigo',
    anio: 2023,
    categoria: 'produccion',
    // de la presentación original del trabajo (Google Slides): sinopsis, arte/referencias y autores
    bajada: 'Fotonovela',
    descripcion: ['Tres amigas se reúnen en un parque para disfrutar de un día de picnic idílico. Sin embargo, la armonía se quiebra cuando una de ellas sucumbe a la tentación y devora los únicos dos cupcakes del festín, por lo que termina recibiendo su **dulce castigo**.'],
    info: [{ t: 'Arte y referencias', p: ['Se incorporan características del período **rococó**, como los colores pasteles, la exuberancia, las actividades al aire libre y la fantasía fusionada con la realidad, combinándolos con elementos actuales tales como el vestuario, la utilería y la premisa, resultando así en una obra contemporánea. Referencias: “Pearl” de Ti West y “María Antonieta” de Sofia Coppola.'] }],
    creditos: ['Por Guillermina Acuña, Carmina Lenarduzzi, Josefina Possetti, Sol Garcia Di Gaeta y Tomás Lara'],
    portada: '01',
    medios: fotos(6)
  },
  {
    slug: 'membrana',
    titulo: 'Membrana',
    anio: 2025,
    categoria: 'produccion',
    descripcion: [
      'Diseño de accesorios tridimensionales no convencionales a partir de formas vectorizadas, que entiende el objeto como un **dispositivo expresivo** más que funcional. La propuesta se centra en la idea de **la piel como membrana**, un límite sensible entre el interior y el exterior, que registra y hace visible la experiencia del cuerpo.'
      // el segundo párrafo (estructura modular, segunda piel, repetición) se sacó: lo dice Morphology
    ],
    // de la presentación "Power points/Membrana.pdf"
    info: [
      { t: 'Premise', p: ['**Exposición viva**'] },   // el tema es "Membrana", que ya es el título
      { t: 'Morphology', p: ['La pieza se organiza como una estructura modular en **expansión envolvente**, hecha con materiales blandos y operaciones de repetición, superposición y encastre; la **repetición** define un recorrido visual diagonal que activa una tensión **orgánica**. Sus volúmenes **irregulares**, de textura rugosa y color rojo pulsante, evocan un organismo en **proceso de mutación**, oscilando entre **asimetrías** dinámicas y momentos de equilibrio formal. La acumulación de módulos sobre los hombros concentra el **punto de tensión**, intensificando la percepción de **crecimiento** y **carga**. Como una segunda piel en **transformación**, el accesorio se adhiere al cuerpo para hacer visible lo íntimo que late bajo la superficie.'] }
    ],
    creditos: ['Diseño de Objetualidades Complementarias y Artefactos Híbridos', 'Levy, Garibaldi, Di Gaeta, Sabbag'],
    portada: '11',
    medios: fotos(11)
  },
  {
    slug: 'humdrumstadt-lookbook',
    titulo: 'Humdrumstadt lookbook',
    anio: 2025,
    categoria: 'produccion',
    // de la presentación "Power points/humdrumstadt.pdf"
    bajada: 'Campaign',   // "lookbook" ya está en el título
    info: [
      { t: 'Concept', p: ['Se propone una fusión audaz entre el imaginario del **verano** (sol, piel bronceada, naturaleza, frescura) y la estética del **invierno** (ropa abrigada, texturas pesadas, capas). Se trata de un diálogo visual entre estaciones, donde cuerpos soleados y relajados habitan prendas que normalmente se asocian al frío. El contraste produce una tensión estética provocadora, sensual y contemporánea.'] },
      // sólo lo que no dice Concept (el contraste verano/invierno ya está arriba). Los globitos con frases clave los sacó Sol
      { t: 'Styling', p: ['Looks de invierno con una amplia paleta de **colores saturados**, mezcla de estampas y superposición de prendas que generen algo distinto a lo usual, junto a elementos de playa como piletas e inflables.'] }
    ],
    portada: '06',
    medios: fotos(15)
  },
  {
    slug: 'diseno-de-objetualidades',
    titulo: 'Diseño de objetualidades',
    anio: 2025,
    categoria: 'produccion',
    carta: {
      titulo: 'Euforia',
      firma: 'Levy, Garibaldi, Sabbag, Di Gaeta',
      secciones: [
        { t: 'Euforia', p: [
          'Estado de intensidad visual y sensorial que rompe con la neutralidad. Es una exaltación que desborda los límites de lo cotidiano; una energía que expande cuerpo y mente, una vibración que acelera y transforma la percepción del presente en un instante de intensidad absoluta.',
          'En psicología, la euforia se define como una alteración afectiva de tipo positivo, que puede ir desde la alegría intensa hasta un estado de excitación extrema.'
        ] },
        { t: 'Localización corpórea', p: [
          '**Columna vertebral.** Eje estructural y energético del cuerpo → la euforia puede sentirse como un impulso que sube desde la base hacia arriba, como un estallido de energía que recorre vértebra por vértebra. Sensación de expansión; de querer “enderezarse” o crecer más.',
          '**Hombros.** Zona de tensión y liberación. Expresan una descarga energética, el desborde físico que no puede contenerse (se levantan, agitan, participan del movimiento expansivo).'
        ] },
        // (se sacó "Idea rectora": repetía el pulso por la columna y la expansión/intensidad de las secciones de arriba)
        { t: 'Partido conceptual', p: [
          'Clímax (tema) / Frenesí (premisa)'
        ] },
        { t: 'Partido morfológico', p: [
          'Lo múltiple se fuga hacia un afuera inabarcable. La forma no se clausura: insiste, vibra, se repite como eco que desborda su origen. No hay un centro fijo, sino un pulso que interrumpe y se multiplica. La acumulación no ordena: desata. Crece en progresión, escalando hasta volverse incontrolable.'
        ] },
        { t: 'Materiales', p: [
          'Goma Eva. Supermódulos orgánicos en 2 tamaños plegados de forma cilíndrica por las puntas. Módulo geométrico plegado diagonalmente sobre el dorso del mismo.',
          'Medidas de los módulos: 10 cm y 7 cm.'
        ] }
      ]
    },
    portada: '02',
    medios: ['01', '02', '07', '08']   // 03–06 son texto: está en la carta
  },
  {
    slug: 'tecnologia-digital',
    titulo: 'Tecnología digital',
    anio: 2025,
    categoria: 'produccion',
    descripcion: ['Ilustración vectorial para una portada, realizada en Adobe Illustrator.'],
    portada: '01',
    medios: fotos(1)
  },
  {
    slug: 'aftertouch',
    titulo: 'Aftertouch',
    anio: 2025,
    categoria: 'produccion',
    creditos: [
      'Fotografía por @locenteno.ph',
      'Producción, estilismo y asistencia en fotografía por mí'
    ],
    portada: '01',
    medios: fotos(16)
  },
  {
    slug: 'la-cosmetica-del-futuro',
    titulo: 'La cosmética del futuro',
    anio: 2025,
    categoria: 'produccion',
    carta: {
      titulo: 'Mycozen',
      secciones: [
        { t: 'Narrativa', p: [
          'La humanidad, en el año 2070, se verá enfrentada a una crisis climática sin precedentes, exacerbada por fenómenos como la humedad extrema. Ante este panorama, la proliferación incontrolable de hongos y moho ha obligado a las personas a adaptarse, desarrollando estrategias para aprovechar estos organismos en beneficio propio. En este contexto, los hongos no solo invaden el entorno físico, sino también el cuerpo humano, que se convierte en un nuevo territorio fértil para su expansión simbiótica.',
          'Este escenario ha propiciado una revalorización de la interconexión de los ecosistemas, donde la coexistencia con formas de vida no humanas ha fomentado una comprensión más profunda de la naturaleza. La presencia del hongo sobre la piel y dentro del hábitat humano ya no se percibe como una amenaza, sino como una oportunidad para repensar los límites entre lo humano y lo no humano.'
        ] },
        { t: 'Enunciados', p: [
          'En 2024, la Unión Europea advirtió sobre los riesgos de la geoingeniería solar. Alterar la atmósfera con aerosoles podría generar lluvias irregulares, pérdida de biodiversidad y desequilibrios de humedad que favorecen la proliferación de hongos. (The Verge, 2024)',
          'En 2025, el micelio es explorado como material regenerativo, capaz de formar simbiosis con la piel humana. Esto anticipa productos que se desarrollan sobre el cuerpo, como organismos vivos estéticos y funcionales. (Dezeen, 2025)'
        ] },
        { t: 'Partido conceptual', p: [
          '**Tema.** Interconexión de ecosistemas',
          '**Premisa.** Abundancia fúngica'
        ] },
        { t: 'Partido morfológico', p: [
          'Se pondera la simbiosis natural por sobre la funcionalidad. Se abraza la abundancia fúngica debido a la filosofía del cuidado que se basa en la proliferación del hongo en el ser. Se da la secreción dentro de un mismo ecosistema que promueve la acumulación de organismos, los cuales se hallan en constante crecimiento tanto en su hábitat como en la dermis.'
        ] }
        // (se sacaron las "Proposiciones rectoras": repetían la Narrativa — clima húmedo, hongos, relación humano-naturaleza)
      ]
    },
    // de la presentación "Power points/MYCOZEN.pdf"
    info: [
      { t: 'The scent of time', p: [
        'MYCOZENE se vincula con El aroma del tiempo de Byung-Chul Han porque propone una nueva forma de habitar el tiempo. Han dice que hoy el problema no es la velocidad, sino que el tiempo está fragmentado: todo es presente, pero sin profundidad ni sentido.',
        'MYCOZENE imagina un futuro micótico donde, en lugar de acelerar, aprendemos a **demorarnos**. El micelio representa un tiempo lento, orgánico, húmedo. Un tiempo que no corre, sino que **crece y se ramifica**.'
      ] },
      { t: 'Sporae', p: ['Esponja cultivadora de hongos vivos. Se trata de un pequeño artefacto dérmico adaptable al dedo (como un dedal o cápsula cutánea), en el que proliferan hongos bioactivos seleccionados por sus propiedades regenerativas, hidratantes o simbólicas. Funciona como una **brocha viva**: no solo aplica, sino que interactúa con la superficie cutánea, dejándola pigmentada, humectada o marcada con señales biológicas temporales.'] },
      { t: 'Micelium veil', p: ['Dispositivo cosmético orgánico compuesto por micelio vivo que se coloca sobre el rostro. Al adherirse, genera un entorno fértil donde prolifera el moho simbiótico con la dermis, promoviendo una regeneración celular que no busca “rejuvenecer”, sino integrarse a la naturaleza. Se configura una **piel viva**, contaminada de manera intencional, donde el cuerpo se vuelva tierra fértil.'] }
    ],
    portada: '01',
    medios: fotos(6)   // 07–10 son texto: está en la carta
  },
  {
    slug: 'the-other-woman',
    titulo: 'The other woman',
    anio: 2022,
    categoria: 'produccion',
    portada: '01',
    medios: fotos(5)
  },

  /* ---------- Modelaje ---------- */
  {
    slug: 'capsula-ultravioleta',
    titulo: 'Cápsula ultravioleta',
    anio: 2026,
    categoria: 'modelaje',
    portada: '02',
    medios: fotos(7)
  },
  {
    slug: 'dex-creative',
    titulo: 'Dex creative',
    anio: 2026,
    categoria: 'modelaje',
    portada: '08',
    medios: fotos(19)
  },
  {
    slug: 'the-office',
    titulo: 'The office',
    anio: 2025,
    categoria: 'modelaje',
    descripcion: ['E-commerce para @hey.blackkstore'],
    portada: '06',
    medios: fotos(19)
  },
  {
    slug: 'static-angel',
    titulo: 'Static angel',
    anio: 2025,
    categoria: 'modelaje',
    creditos: [
      'Fotos por @locenteno.ph',
      'Produ by me'
    ],
    portada: '01',
    medios: fotos(6)
  },
  {
    slug: 'left-on-read',
    titulo: 'Left on read',
    anio: 2025,
    categoria: 'modelaje',
    creditos: [
      'Fotos por @locenteno.ph',
      'Produ by me'
    ],
    portada: '02',
    medios: fotos(9)
  },
  {
    slug: 'a-veces-kill-flora',
    titulo: 'A veces kill flora',
    anio: 2026,
    categoria: 'modelaje',
    portada: '01',
    medios: fotos(5)
  },
  {
    slug: 'look-book-002',
    titulo: 'Look book 002',
    anio: 2025,
    categoria: 'modelaje',
    creditos: ['Producción realizada con:', '@ph_valper'],
    portada: '03',
    medios: fotos(3)
  }
];
