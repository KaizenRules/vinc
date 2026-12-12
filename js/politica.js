/* =========================================================
   Portafolio de marketing político. Solo datos documentados:
   no agregar cargos, cifras ni tareas sin fuente o sin que Vincent lo confirme.
   Videos propios: scripts/preparar_carretes.py (id = carrete).
   Fotos y piezas: scripts/preparar_politica.py.
   Reels: enlaces enviados por Vincent (2026-12-10).
   Resultados verificados en la web oficial de la ONPE el 2026-12-11.
   La ONPE no tiene enlace directo por distrito: por eso va la ruta a elegir.
   ========================================================= */
const reel = (n) => `https://www.facebook.com/reel/${n}`;
const ONPE_MUNICIPAL = "https://resultadohistorico-erm2026.onpe.gob.pe/";
const ONPE_REGIONAL = "https://resultadoelectoral.onpe.gob.pe/";

export const CASOS = [
  {
    id: "mallma", nombre: "Arnoldo Mallma", cargo: "Gobernador regional de Junín",
    resultado: "Ganador", rol: "Marketing",
    hice: ["Guionización y desarrollo audiovisual", "Desarrollo de piezas audiovisuales y gráficas secundarias", "Piezas gráficas para la última recta de la campaña"],
    reels: ["2240759643517835", "1209996651698306", "1625967485493997", "2379992686149058"].map(reel),
    vistas: ["19 mil", "77 mil", "71 mil", "7 484"],
    audiencia: { total: 380000, texto: "visualizaciones de mis videos", detalle: [["204 340", "en Facebook"], ["175 660", "en TikTok"]] },
    res: {
      votos: 353708, pct: 54.19, rival: 45.81, ventaja: 54669, partido: "Alianza para el Progreso", otro: "Podemos Perú",
      nota: "Segunda vuelta del 6 de diciembre de 2026. Conteo de la ONPE al 11 de diciembre, con el 99,5 % de actas.",
      onpe: ONPE_REGIONAL, ruta: ["Junín", "Gobernador y vicegobernador"],
    },
  },
  {
    id: "neko", nombre: "Neko · J. C. Inga Barrera", cargo: "Alcalde provincial de Chupaca",
    resultado: "Ganador", rol: "Jefe de marketing",
    hice: ["Cobertura de foto y video de las actividades de campaña", "Difusión y plan de marketing digital para la última recta de la campaña", "Plan semanal de contenidos", "Asesoría en comunicación visual y desarrollo de proyectos"],
    reels: ["1976975017017148", "1344769207732720", "2296268947881149", "2076949806278551"].map(reel),
    otraFoto: "-2",
    vistas: ["12 mil", "8 648", "14 mil", "22 mil"],
    audiencia: { total: 557758, texto: "visualizaciones de mis videos en toda la campaña" },
    panel: { img: "panel-neko", titulo: "Su página de Facebook, del 9 de septiembre al 6 de octubre", cifras: [["1 325 061", "visualizaciones"], ["103 446", "interacciones"], ["63", "conversaciones por mensaje"]] },
    res: {
      votos: 10129, pct: 26.43, rival: 24.19, ventaja: 860, partido: "Renovación Popular", otro: "Alianza para el Progreso",
      nota: "Elecciones del 4 de octubre de 2026. Conteo de la ONPE al 100 %.",
      onpe: ONPE_MUNICIPAL, ruta: ["Junín", "Chupaca", "Chupaca", "Municipal provincial"],
    },
  },
  {
    id: "augusto", nombre: "Augusto López Campos", cargo: "Alcalde distrital de San Agustín de Cajas",
    resultado: "Ganador", rol: "Jefe de marketing",
    hice: ["Cobertura de foto y video de las actividades de campaña", "Video resumen y fotos editadas por actividad, el mismo día o en 24 horas",
      "Plan semanal de contenidos", "Asesoría de imagen y comunicación visual"],
    reels: ["1103331509309877", "1049987611207973", "1482793383657857", "2324468035031041"].map(reel),
    vistas: ["9 352", "14 mil", "12 mil", "13 mil"],
    audiencia: { total: 307580, texto: "visualizaciones de videos en toda la campaña, entre ambas redes", detalle: [["1 202 507", "visualizaciones de su página en los 3 meses de campaña"]] },
    panel: { img: "panel-augusto", titulo: "Su página de Facebook, del 7 de septiembre al 4 de octubre", cifras: [["300 202", "visualizaciones"], ["117 399", "reproducciones de 3 segundos"], ["14 058", "reproducciones de 1 minuto"], ["71 días", "de tiempo de reproducción"]] },
    res: {
      votos: 3407, pct: 39.25, rival: 26.93, ventaja: 1069, partido: "Alianza para el Progreso", otro: "Podemos Perú",
      nota: "Elecciones del 4 de octubre de 2026. Conteo de la ONPE al 100 %.",
      onpe: ONPE_MUNICIPAL, ruta: ["Junín", "Huancayo", "San Agustín", "Municipal distrital"],
    },
  },
  {
    id: "kenyi", nombre: "Kenyi Tumialán", cargo: "Alcalde distrital de Marco, Jauja",
    resultado: "Ganador", rol: "Jefe de marketing",
    hice: ["Calendario de contenidos", "Cobertura en video de las actividades de pre-campaña", "Videos con inteligencia artificial de los proyectos a desarrollarse", "Perspectiva audiovisual del distrito al que postula", "Asesoría de imagen"],
    reels: ["1706227390457247", "4430965380495686", "4607359292914902", "2797808790602992"].map(reel),
    vistas: ["1 346", "4 571", "2 893", "5 882"],
    audiencia: { total: 46109, texto: "visualizaciones durante mi campaña, entre ambas redes" },
    res: {
      votos: 354, pct: 34.5, rival: 29.63, ventaja: 50, partido: "Perú Primero", otro: "Alianza para el Progreso",
      nota: "Elecciones del 4 de octubre de 2026. Conteo de la ONPE al 100 %.",
      onpe: ONPE_MUNICIPAL, ruta: ["Junín", "Jauja", "Marco", "Municipal distrital"],
    },
  },
  {
    id: "quispe", nombre: "Guillermo Quispe", cargo: "Candidato a la alcaldía provincial de Huancavelica",
    resultado: "2.º lugar", rol: "Creador audiovisual",
    hice: ["Perspectiva digital de proyectos para la región", "Cobertura en video de las actividades de pre-campaña", "Videos de marketing", "Plan semanal de contenidos", "Asesoría de imagen"],
    reels: ["2786211031780439", "1549697059800649", "1556038972452149", "1411636167056234"].map(reel),
    vistas: ["5 648", "9 927", "12 mil", "9 326"],
    audiencia: { total: 308775, texto: "visualizaciones de los 10 videos que hice, entre ambas redes", detalle: [["≈ 4 millones", "de visualizaciones de su página, que trabajamos en equipo (aproximado)"]] },
    res: {
      votos: 23724, pct: 32.89, rival: 32.98, diferencia: 68, partido: "Perú Primero", otro: "Alianza para el Progreso",
      nota: "Elecciones del 4 de octubre de 2026. Conteo de la ONPE al 100 %. Quedó a 68 votos del primer lugar.",
      onpe: ONPE_MUNICIPAL, ruta: ["Huancavelica", "Huancavelica", "Huancavelica", "Municipal provincial"],
    },
  },
];

/* lo que recibe quien contrata */
export const RECIBE = [
  ["Dirección de marketing", "Una sola cabeza para el mensaje, la imagen y la pauta durante toda la campaña."],
  ["Cobertura con equipos propios", "Cámaras, dron, audio y luces. No dependes de terceros para grabar."],
  ["Entrega en 24 horas", "Video resumen y fotos editadas de cada actividad, listos para publicar."],
  ["Plan semanal de contenidos", "Qué se publica, dónde y para quién, según la agenda y la coyuntura."],
  ["Imagen del candidato", "Fotos oficiales, línea gráfica y asesoría para cámara."],
  ["Pauta dirigida", "Anuncios segmentados por zona y público."],
];

/* plan de campaña: 45 días. El precio NO va en la web (va en el PDF que Vincent envía). */
export const PLAN = [
  ["Días 1 a 7", "Diagnóstico y estrategia", ["Recorrido del territorio y escucha a la gente", "Mapa de votantes y temas por zona", "Mensaje central y calendario de 45 días"]],
  ["Días 8 a 14", "Imagen del candidato", ["Sesión de fotos oficial", "Línea gráfica de campaña", "Primer video de presentación", "Redes y WhatsApp ordenados"]],
  ["Días 15 a 35", "Calle y redes", ["Cobertura de las actividades con mis equipos", "Video resumen y fotos de cada actividad en 24 horas", "Plan de contenidos cada semana", "Dirección de la pauta por zona y público"]],
  ["Días 36 a 45", "Cierre", ["Piezas de cierre y llamado al voto", "Cobertura del mitin final", "Respeto del silencio electoral", "Entrega ordenada de todo el material"]],
];
