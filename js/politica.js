/* =========================================================
   Portafolio de marketing político. Solo datos documentados:
   no agregar cargos, cifras ni tareas que Vincent no haya confirmado.
   Videos propios: scripts/preparar_carretes.py (id = carrete).
   ========================================================= */
export const CASOS = [
  {
    id: "mallma", nombre: "Arnoldo Mallma", lugar: "Junín", cargo: "Gobernador regional",
    resultado: "Ganador", rol: "Marketing",
    reel: "https://www.facebook.com/reel/1625967485493997",
  },
  {
    id: "neko", nombre: "Neko · J. C. Inga Barrera", lugar: "Chupaca", cargo: "Elecciones 2026",
    resultado: "Ganador", rol: "Jefe de marketing",
    reel: "https://www.facebook.com/reel/1976975017017148",
  },
  {
    id: "augusto", nombre: "Augusto López Campos", lugar: "Cajas", cargo: "Elecciones municipales 2026",
    resultado: "Ganador", rol: "Jefe de marketing",
    hice: ["Cobertura de foto y video de las actividades de campaña", "Video resumen y fotos editadas por actividad, el mismo día o en 24 horas",
      "Plan semanal de contenidos", "Asesoría de imagen y comunicación visual"],
    reel: "https://www.facebook.com/reel/1103331509309877",
  },
  {
    id: "kenyi", nombre: "Kenyi Tumialán", lugar: "Jauja", cargo: "Elecciones 2026",
    resultado: "Ganador", rol: "Jefe de marketing",
    reel: "https://www.facebook.com/reel/1706227390457247",
  },
  {
    id: "quispe", nombre: "Guillermo Quispe", lugar: "Huancavelica", cargo: "Elecciones 2026",
    resultado: "2.º lugar, a 49 votos", rol: "Creador audiovisual",
    reel: "https://www.facebook.com/reel/1109408071806325",
  },
];

/* plan de campaña: 45 días. El precio NO va en la web (va en el PDF que Vincent envía). */
export const PLAN = [
  ["Días 1 a 7", "Diagnóstico y estrategia", ["Recorrido del territorio y escucha a la gente", "Mapa de votantes y temas por zona", "Mensaje central y calendario de 45 días"]],
  ["Días 8 a 14", "Imagen del candidato", ["Sesión de fotos oficial", "Línea gráfica de campaña", "Primer video de presentación", "Redes y WhatsApp ordenados"]],
  ["Días 15 a 35", "Calle y redes", ["Cobertura de las actividades con mis equipos", "Video resumen y fotos de cada actividad en 24 horas", "Plan de contenidos cada semana", "Dirección de la pauta por zona y público"]],
  ["Días 36 a 45", "Cierre", ["Piezas de cierre y llamado al voto", "Cobertura del mitin final", "Respeto del silencio electoral", "Entrega ordenada de todo el material"]],
];
