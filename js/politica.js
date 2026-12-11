/* =========================================================
   Portafolio de marketing político. Solo datos documentados:
   no agregar cargos, cifras ni tareas sin fuente o sin que Vincent lo confirme.
   Videos propios: scripts/preparar_carretes.py (id = carrete).
   Fotos y piezas: scripts/preparar_politica.py.
   Reels: enlaces enviados por Vincent (2026-12-10).
   Resultados consultados el 2026-12-10; la fuente va junto a cada uno.
   ========================================================= */
const reel = (n) => `https://www.facebook.com/reel/${n}`;

export const CASOS = [
  {
    id: "mallma", nombre: "Arnoldo Mallma", cargo: "Gobernador regional de Junín",
    resultado: "Ganador", rol: "Marketing",
    reels: ["2240759643517835", "1209996651698306", "1625967485493997", "2379992686149058"].map(reel),
    res: {
      votos: 348908, pct: 54.0, rival: 45.98, ventaja: 51878,
      nota: "Segunda vuelta del 6 de diciembre de 2026. Conteo de la ONPE con el 97,6 % de actas.",
      fuente: ["La República", "https://larepublica.pe/politica/2026/12/07/resultados-de-la-segunda-vuelta-regional-en-junin-dante-mallma-auqui-es-el-virtual-gobernador-segun-onpe-hnews-387226"],
    },
  },
  {
    id: "neko", nombre: "Neko · J. C. Inga Barrera", cargo: "Alcalde provincial de Chupaca",
    resultado: "Ganador", rol: "Jefe de marketing",
    reels: ["1976975017017148", "1344769207732720", "2296268947881149", "2076949806278551"].map(reel),
    res: {
      votos: 10129, pct: 26.4, rival: 24.18, ventaja: 860,
      nota: "Elecciones del 4 de octubre de 2026, entre 7 candidaturas. Proclamado por el Jurado Electoral.",
      fuente: ["Trámites Perú", "https://tramitesperu.com/elecciones-2026/resultados-municipales/distrito/chupaca/"],
    },
  },
  {
    id: "augusto", nombre: "Augusto López Campos", cargo: "Alcalde distrital de San Agustín de Cajas",
    resultado: "Ganador", rol: "Jefe de marketing",
    hice: ["Cobertura de foto y video de las actividades de campaña", "Video resumen y fotos editadas por actividad, el mismo día o en 24 horas",
      "Plan semanal de contenidos", "Asesoría de imagen y comunicación visual"],
    reels: ["1103331509309877", "1049987611207973", "1482793383657857", "2324468035031041"].map(reel),
    res: {
      votos: 3407, pct: 39.25, rival: 26.93, ventaja: 1069,
      nota: "Elecciones del 4 de octubre de 2026. Proclamado por el Jurado Electoral.",
      fuente: ["Trámites Perú", "https://tramitesperu.com/elecciones-2026/resultados-municipales/distrito/san-agustin/"],
    },
  },
  {
    id: "kenyi", nombre: "Kenyi Tumialán", cargo: "Alcalde distrital de Marco, Jauja",
    resultado: "Ganador", rol: "Jefe de marketing",
    reels: ["1706227390457247", "4430965380495686", "4607359292914902", "2797808790602992"].map(reel),
    res: {
      votos: 354, pct: 34.5, rival: 29.63, ventaja: 50,
      nota: "Elecciones del 4 de octubre de 2026. Proclamado por el Jurado Electoral.",
      fuente: ["Trámites Perú", "https://tramitesperu.com/elecciones-2026/resultados-municipales/distrito/marco/"],
    },
  },
  {
    id: "quispe", nombre: "Guillermo Quispe", cargo: "Candidato a la alcaldía provincial de Huancavelica",
    resultado: "2.º lugar", rol: "Creador audiovisual",
    reels: ["2786211031780439", "1549697059800649", "1556038972452149", "1411636167056234"].map(reel),
    res: {
      votos: 23724, pct: 32.89, rival: 32.98,
      nota: "Elecciones del 4 de octubre de 2026, entre 10 candidaturas. Quedó a menos de 100 votos del primer lugar.",
      fuente: ["Wikipedia", "https://es.wikipedia.org/wiki/Elecciones_municipales_de_Huancavelica_de_2026"],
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
