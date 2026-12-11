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
    id: "upg-fca", titulo: "Posgrado en Administración", cliente: "UNCP · Huancayo", cuando: "2024 – 2026",
    texto: "Estrategia de marketing digital para la admisión de maestrías y doctorado: videos de campaña, pauta, brochures, calendarios y piezas para WhatsApp.",
    resultado: "Resolución de reconocimiento por récord histórico de ingresantes con trafficking digital (2024).",
    enlaces: [["Ver videos", "https://www.facebook.com/share/r/1As5f9jiz2/"], ["Ver la página", "https://www.facebook.com/profile.php?id=61576979813434"]],
  },
  {
    id: "upg-fic", titulo: "Posgrado en Ingeniería Civil", cliente: "UNCP · Diseño gráfico", cuando: "2026",
    texto: "Servicio de diseño gráfico para la Unidad de Posgrado en Ingeniería Civil.",
  },
  {
    id: "upg-fimm", titulo: "Posgrado en Ingeniería Metalúrgica y de Materiales", cliente: "UNCP · Publicidad en redes", cuando: "2026",
    texto: "Publicidad en redes para impulsar el periodo de admisión: videos de campaña verticales.",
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
    enlaces: [["Ver en TikTok", "https://www.tiktok.com/@clinicahys/video/7530032929767066885"]],
  },
  {
    id: "vidacplus", titulo: "Vida C Plus", cliente: "Homeopáticos · Audiovisual",
    texto: "Videos de campaña y tráfico pagado para sus productos.",
    enlaces: [["Ver en TikTok", "https://vt.tiktok.com/ZSmNoYEff/"]],
  },
];

/* contacto: dejar CORREO vacío muestra el número de WhatsApp */
export const CORREO = "";
/* [sigla, nombre, enlace] — enlace vacío = WhatsApp. Faltan LinkedIn, Instagram y TikTok. */
export const REDES = [
  ["Bē", "Behance", "https://www.behance.net/vincentvergara5"],
  ["Wa", "WhatsApp", ""],
];

export const CINTA = [
  "2 récords históricos de ingresantes en la UNCP",
  "Placa Best Trafficking Work · FLAPPSIP 2026",
  "4 campañas políticas ganadas",
  "+4 años de experiencia acreditada",
  "+15 marcas e instituciones",
];

/* de la ficha técnica (abril de 2026) */
export const EQUIPO = [
  ["Cámaras", ["Sony A7C II (full frame)", "Sony A6700", "Dron DJI Mini 4 Pro"]],
  ["Lentes", ["Sigma Art 85 mm f/1.4", "Sigma 30 mm f/1.4", "Tamron 17-70 mm f/2.8", "Sony 16-50 mm", "Filtros ND variables"]],
  ["Sonido", ["Hollyland Lark M2", "Rode NT1-A", "Interfaz Focusrite Solo"]],
  ["Luz y apoyo", ["Estabilizador DJI RS4 Mini", "Flash Godox V1 Pro", "2 barras LED RGB", "Trípode y rebotadores"]],
  ["Edición", ["Laptop Acer Predator · Core i9 · RTX"]],
];
