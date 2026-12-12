/* =========================================================
   Trabajos del portafolio digital. Para cambiar textos, orden o
   enlaces, editar solo este archivo. Imágenes: scripts/preparar_trabajos.py
   Videos: scripts/preparar_videos.py (assets/videos/ y js/videos.js).
   Regla: nada de cifras, años ni resultados que no estén documentados.
   ========================================================= */

/* orden = prioridad que pidió Vincent. Solo salen los que tienen video o imágenes. */
export const PROYECTOS = [
  {
    id: "epg", titulo: "Escuela de Posgrado", cliente: "UNCP · Diseño web",
    web: "https://posgradouncp.com/",
    enlaces: [["Abrir la página", "https://posgradouncp.com/"]],
    texto: "Diseño de la experiencia y la interfaz del sitio web: portada, facultades y navegación entre programas.",
  },
  {
    id: "upg-fca", titulo: "Posgrado en Administración", posgrado: true,
    reels: [
      ["1602532170766452", "Maestría GPC", "5 911"], ["2290123168147670", "Maestría AEE", "6 465"], ["773549041984536", "Maestría FIN", "4 481"],
      ["706127055891368", "ADMI privado", "2 040"], ["4453623921567225", "ADMI público", "2 212"],
    ].map(([id, titulo, vistas], i) => ({ vistas, tipo: "fb", url: `https://www.facebook.com/reel/${id}`, titulo, mini: `assets/trabajos/upg-fca-reel-${i + 1}.webp`, vertical: true })),
    kpis: [["779 455", "personas alcanzadas en la campaña"], ["1 220", "clientes potenciales"], ["126", "postulantes en 2025-I, récord de los últimos cinco años"]],
    cliente: "UNCP · Huancayo", cuando: "2024 – 2026",
    texto: "Estrategia de marketing digital para la admisión de maestrías y doctorado: videos de campaña, pauta, brochures, calendarios y piezas para WhatsApp.",
    resultado: "Resolución de reconocimiento por récord histórico de ingresantes con trafficking digital (2024). Solo los cinco videos de abajo suman 21 109 visualizaciones orgánicas en Facebook.",
    enlaces: [["Ver la página", "https://www.facebook.com/upg.administracion.uncp"]],
  },
  {
    id: "upg-fic", titulo: "Posgrado en Ingeniería Civil", posgrado: true, cliente: "UNCP · Huancayo", cuando: "2026",
    kpis: [["761 235", "de alcance orgánico en Facebook"], ["799", "clientes potenciales"], ["111", "postulantes, +91,38 % frente al proceso anterior"]],
    texto: "Campaña de admisión de la Unidad de Posgrado en Ingeniería Civil: videos de sus programas, piezas gráficas y publicidad en redes.",
  },
  {
    id: "upg-fimm", titulo: "Posgrado en Ingeniería Metalúrgica y de Materiales", posgrado: true, cliente: "UNCP · Huancayo", cuando: "2026",
    kpis: [["73 800", "de alcance en la campaña"], ["635", "clientes potenciales desde el enlace"], ["78", "ingresantes, +34,48 % frente al proceso anterior"]],
    resultado: "21 300 espectadores y 635 clics en el enlace, que se convirtieron en clientes potenciales (informe de resultados, mayo de 2026).",
    texto: "Campaña de admisión de la Unidad de Posgrado en Ingeniería Metalúrgica y de Materiales: videos, piezas gráficas y publicidad en redes.",
  },
  {
    id: "upg-fcap", titulo: "Posgrado en Ciencias Aplicadas", posgrado: true, cliente: "UNCP · Tarma", cuando: "2026",
    reels: ["3972076143086578", "1747701086253851", "1537186434480858"].map((id, i) => ({ tipo: "fb", url: `https://www.facebook.com/reel/${id}`, titulo: `Reel ${i + 1}`, vertical: true })),
    kpis: [["235 244", "de alcance orgánico en Facebook"], ["235", "clientes potenciales"], ["26", "postulantes a la maestría en Gestión Educativa y Didáctica"]],
    resultado: "Los 5 reels que hicimos llegaron a 66 210 visualizaciones orgánicas entre Facebook y TikTok.",
    texto: "Campaña de admisión de agosto de 2026 de la Unidad de Posgrado de la Facultad de Ciencias Aplicadas: videos de la maestría en Gestión Educativa y Didáctica, flyers y publicidad en redes.",
  },
  {
    id: "sciencia-discovery", titulo: "Sciencia Discovery", cliente: "Revista científica · Web y editorial",
    texto: "Diseño editorial de la revista y de su plataforma web, para acercar la ciencia latinoamericana a más lectores.",
  },
  {
    id: "sciencia-expert", titulo: "Sciencia Expert", cliente: "Consultora · Identidad",
    texto: "Prospectiva de marca: manual de imagen corporativa, papelería, uniformes y elementos de difusión.",
  },
  {
    id: "flappsip", titulo: "FLAPPSIP", cliente: "Uruguay · Latinoamérica", cuando: "2025 – 2026",
    texto: "Community management y trafficking digital para la federación latinoamericana de asociaciones de psicoterapia psicoanalítica.",
    resultado: "Placa «Best Trafficking Work» en el Congreso FLAPPSIP (2026).",
  },
  {
    id: "hys", titulo: "Clínica H&S", cliente: "Huancayo · Audiovisual",
    texto: "Idea, grabación y edición de videos: la campaña de Santiago en redes y el aniversario número 18 de la clínica.",
    reels: [
      { tipo: "tt", id: "7530032929767066885", titulo: "Reel de Santiago", vistas: "1 501", mini: "assets/trabajos/hys-2-m.webp", vertical: true },
      { tipo: "fuera", url: "https://www.tiktok.com/@hyssaludocupacional", titulo: "Más reels", mini: "assets/trabajos/hys-1-m.webp", vertical: true },
    ],
  },
  {
    id: "vidacplus", titulo: "Vida C Plus", cliente: "Homeopáticos · Audiovisual",
    texto: "Videos de campaña y tráfico pagado para sus productos.",
    reels: [{ tipo: "fuera", url: "https://www.tiktok.com/@vidacplus", titulo: "Videos en TikTok", mini: "assets/trabajos/vidacplus-1-m.webp", vertical: true }],
  },
];

/* contacto: dejar CORREO vacío muestra el número de WhatsApp */
export const CORREO = "";
/* [sigla, nombre, enlace] — enlace vacío = WhatsApp. Faltan Instagram y TikTok. */
export const REDES = [
  ["Bē", "Behance", "https://www.behance.net/vincentvergara5"],
  ["in", "LinkedIn", "https://www.linkedin.com/in/vincentvy65/"],
  ["Wa", "WhatsApp", ""],
];

/* total de las campañas de tres posgrados de la UNCP (paneles de Facebook e informe de resultados 2026) */
export const ALCANCE = {
  total: "1 849 734", texto: "de alcance en las campañas de cuatro posgrados de la UNCP",
  izq: ["2 889", "clientes potenciales", "sumando los cuatro posgrados"],
  der: ["4", "posgrados", "con 2 récords históricos de ingresantes"],
  partes: [["779 455", "Administración"], ["761 235", "Ingeniería Civil"], ["235 244", "Ciencias Aplicadas"], ["73 800", "Ingeniería Metalúrgica"]],
};
export const CINTA = [
  "1 849 734 de alcance en campañas de posgrados de la UNCP",
  "2 récords históricos de ingresantes en la UNCP",
  "Placa Best Trafficking Work · FLAPPSIP 2026",
  "4 campañas políticas ganadas",
  "+4 años de experiencia acreditada",
  "+15 marcas e instituciones",
];

/* de la ficha técnica (abril de 2026) */
export const EQUIPO = [
  ["Cámaras", ["Sony A7C II (full frame)", "Sony A6700", "DJI Osmo Pocket 4P", "Dron DJI Mini 5 Pro"]],
  ["Lentes", ["Sigma Art 85 mm f/1.4", "Sigma 30 mm f/1.4", "Viltrox 50 mm f/2.0", "Sony 24 mm f/2.8", "Sony 16-50 mm", "Filtros ND variables"]],
  ["Sonido", ["Hollyland Lark M2", "Rode NT1-A", "Interfaz Focusrite Solo"]],
  ["Luz y apoyo", ["Estabilizador DJI RS4 Mini", "Flash Godox V1 Pro", "2 barras LED RGB", "Trípode y rebotadores"]],
  ["Edición", ["PC MSI · RTX 5070", "Laptop Acer Predator · Core i9 · RTX 4060", "Laptop Asus Zephyrus G14 · RTX 2060"]],
];
