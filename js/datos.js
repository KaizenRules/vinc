/* =========================================================
   Contenido del portafolio (secciones por modo).
   Cada modo (digital / político) es una lista de estaciones (horas).
   Para cambiar textos, trabajos o el orden: editar solo este archivo.
   pose  → postura de la persona 3D (ver POSES en escena.js)
   set   → utilería de la escena (ver construirSets en escena.js)
   luz   → colores de la luz principal y de contorno
   ========================================================= */
const O = (img, titulo, cat) => ({ img: `assets/obras/${img}.webp`, titulo, cat });
const F = (img, titulo, cat) => ({ img: `assets/img/${img}.webp`, titulo, cat });

export const WHATSAPP = "51900935348";

export const MODOS = {
  digital: {
    nombre: "Marketing digital",
    corto: "Digital",
    acento: "#ffb35c",
    acento2: "#ff7a3d",
    fondo: "#040a09",
    metodo: ["Investigar", "Planear", "Crear", "Lanzar", "Medir", "Crecer"],
    estaciones: [
      {
        hora: "06:00", titulo: "La investigación", sub: "Investigación",
        paso: 0, recibe: ["Análisis de tu competencia", "Perfil de tu cliente ideal", "Diagnóstico de tus redes"],
        texto: "Soy Vincent Vergara, especialista en marketing digital y administrador de empresas, con más de 4 años haciendo crecer marcas. Todo empieza investigando: estudio tu mercado, tu competencia y a tu cliente ideal.",
        tags: ["Investigación", "Competencia", "Público objetivo"],
        plano: { id: "06-portada", capas: ["completa"], plana: true, encuadre: ["50% 30%", "51% 50%"], palabra: ["investi", "gación"], palabraY: ["68%", "68%"] },
        pose: "cafe", set: "ventana", luz: ["#9fb7ff", "#ff8a3d"], camara: [0.7, 1.3, 4.0, 0, 1.05, 0],
        obras: [],
      },
      {
        hora: "09:00", titulo: "La estrategia", sub: "Plan de 90 días",
        paso: 1, recibe: ["Plan de 90 días", "Calendario de contenidos", "Metas e indicadores medibles"],
        texto: "Convierto los datos en un plan: qué decir, a quién, en qué red y en qué momento. Metas claras que se pueden medir.",
        tags: ["Estrategia", "Calendario", "Metas medibles"],
        plano: { id: "santiago-06", foto: true, encuadre: ["50% 50%", "40% 50%"], palabra: ["estra", "tegia"], palabraY: ["13%", "26%"] },
        pose: "senalar", set: "paneles", luz: ["#ffd2a8", "#ff5a1f"], camara: [-0.5, 1.35, 4.4, 0, 1.1, 0],
        obras: [O("sciencia-web", "Sciencia Discovery", "Estrategia web"), O("uncp-web", "EPG · UNCP", "Plataforma")],
      },
      {
        hora: "12:00", titulo: "La marca", sub: "Branding y diseño",
        paso: 2, recibe: ["Logotipo y manual de marca", "Plantillas para redes", "Piezas impresas y empaques"],
        texto: "Identidades que se reconocen a metros: logotipo, piezas, empaques y manual. Míralas en «Ver trabajos».",
        tags: ["Branding", "Diseño gráfico", "Editorial"],
        plano: { id: "cajas-02", foto: true, encuadre: ["55% 40%", "55% 40%"], palabra: ["mar", "ca"], palabraY: ["13%", "26%"] },
        pose: "pensar", set: "galeria", luz: ["#fff1dc", "#f2a33a"], camara: [0, 1.45, 5.2, 0, 1.1, 0],
        obras: [O("enigma", "Enigma", "Branding"), O("sciencia-expert", "Sciencia Expert", "Branding"), O("a-bailar", "A Bailar Se Ha Dicho", "Branding"),
                O("logofolio", "Logofolio", "Logotipos"), O("sciencia-revista", "Sciencia Discovery", "Editorial"), O("lofi-rules", "The Lo-Fi F*cking Rules", "Editorial")],
      },
      {
        hora: "15:00", titulo: "El rodaje", sub: "Foto y video",
        paso: 2, recibe: ["Sesión de foto y video", "Reels editados listos para publicar", "Dirección en cámara"],
        texto: "Salgo a la calle con cámara y dirección. Conciertos, campañas y retratos: contenido real que la gente quiere ver.",
        tags: ["Fotografía", "Video", "Dirección"],
        plano: { id: "luces-01", foto: true, encuadre: ["30% 50%", "30% 50%"], palabra: ["roda", "je"], palabraY: ["13%", "26%"] },
        pose: "camara", set: "rodaje", luz: ["#ffe0b8", "#ff5a1f"], camara: [1.1, 1.4, 3.8, 0, 1.15, 0],
        obras: [O("foto-corazon-serrano-1", "Corazón Serrano", "Concierto"), O("foto-bareto-1", "Bareto", "ContiFest"), O("foto-music-shots-1", "Music Shots", "Sicaya"),
                O("foto-casuales-1", "Casuales", "Huancavelica"), O("foto-uncp-1", "UNCP 2020", "Institucional"), O("foto-bareto-2", "Bareto en vivo", "Concierto")],
      },
      {
        hora: "18:00", titulo: "El lanzamiento", sub: "Campañas pagadas",
        paso: 3, recibe: ["Campañas en Meta, TikTok y Google", "Públicos que sí compran", "Optimización cada semana"],
        texto: "Meta, TikTok y Google Ads apuntando a quien sí compra. Cada sol invertido se mide y se optimiza.",
        tags: ["Meta Ads", "TikTok Ads", "Trafficking"],
        plano: { id: "transito-01", foto: true, encuadre: ["40% 40%", "32% 40%"], palabra: ["lanza", "miento"], palabraY: ["13%", "26%"] },
        pose: "celular", set: "pantallas", luz: ["#ffb27a", "#ff3d1f"], camara: [-0.9, 1.4, 4.0, 0, 1.15, 0],
        obras: [O("kaizen-social", "Kaizen Marketing Integral", "Social media"), O("molina", "Consultorio Dental Molina", "Social media"), O("flappsip", "FLAPPSIP", "Congreso")],
      },
      {
        hora: "20:00", titulo: "Marcas que confían", sub: "Clientes e instituciones",
        paso: 4,
        texto: "Clínicas, universidades y negocios que ya crecen con mi estrategia. Experiencia acreditada con contratos y constancias en el sector público y privado.",
        tags: ["H&S Clínicas", "Confía Salud Clínicas", "Homeopáticos VidaCPlus", "Universidad Continental", "UNCP", "UPLA", "UTP", "Porte Fino Barbería", "FLAPPSIP Uruguay", "Y muchas más"],
        plano: { id: "santiago-02", foto: true, encuadre: ["50% 40%", "50% 40%"], palabra: ["con", "fían"], palabraY: ["13%", "26%"] },
        pose: "senalar", set: "paneles", luz: ["#ffd2a8", "#ff5a1f"], camara: [0.6, 1.35, 4.4, 0, 1.1, 0],
        obras: [],
      },
      {
        hora: "21:00", titulo: "Los resultados", sub: "Lo que se mide, crece",
        paso: 4,
        texto: "Dos récords históricos de ingresantes en la UNCP con trafficking digital, la placa al Best Trafficking Work en FLAPPSIP y casi 5 años de experiencia acreditada entre empresas e instituciones.",
        tags: ["2 récords", "+15 marcas", "+4 años"],
        cifras: [["2", "récords de ingresantes"], ["+15", "marcas e instituciones"], ["6", "reconocimientos"]],
        plano: { id: "santiago-15", foto: true, encuadre: ["45% 40%", "40% 40%"], palabra: ["resul", "tados"], palabraY: ["13%", "26%"] },
        pose: "victoria", set: "cifras", luz: ["#ffcf8a", "#ff5a1f"], camara: [0, 1.3, 4.6, 0, 1.2, 0],
        obras: [F("logro-resolucion", "Resolución FCA · UNCP", "Reconocimiento"), F("logro-fca", "Récord de ingresantes", "Reconocimiento"), F("logro-ceremonia", "Ceremonia de reconocimiento", "Reconocimiento")],
      },
      {
        hora: "00:00", titulo: "Tu plan", sub: "Planes y tarifas",
        paso: 5,
        texto: "Elige cómo trabajamos: un plan mensual o un pago por resultados, donde solo cobro comisión si tus ventas crecen.",
        tags: ["Esencial S/ 890", "Crecimiento S/ 1 690", "Kaizen 360 S/ 2 990"],
        tarifas: true, plano: { id: "00-manana", encuadre: ["70% 50%", "77% 50%"], subirMovil: "-18%", palabra: ["pla", "nes"], palabraY: ["22%", "20%"] },
        pose: "sentado", set: "final", luz: ["#ffd9b0", "#ff5a1f"], camara: [0.5, 1.15, 4.0, 0, 0.9, 0],
        mensaje: "Hola Vinc, vi tu portafolio y quiero hacer crecer mi marca",
        obras: [],
      },
    ],
  },

  politico: {
    nombre: "Marketing político",
    corto: "Político",
    acento: "#ff6b57",
    acento2: "#ffb35c",
    fondo: "#03070d",
    metodo: ["Escuchar", "Posicionar", "Producir", "Difundir", "Ganar"],
    estaciones: [
      {
        hora: "06:00", titulo: "El territorio", sub: "Investigación electoral",
        paso: 0, recibe: ["Mapa de votantes por zona", "Escucha social y sondeos", "Temas que le importan al distrito"],
        texto: "Recorro el distrito y escucho: qué le duele a la gente, qué espera y en quién ya no confía. La campaña nace en la calle.",
        tags: ["Trabajo de campo", "Mapa de votantes", "Escucha social"],
        pose: "caminar", set: "mapa", luz: ["#bfe7ff", "#1fb6b0"], camara: [0.9, 1.7, 4.4, 0, 1.0, 0],
        obras: [],
      },
      {
        hora: "09:00", titulo: "El candidato", sub: "Posicionamiento",
        paso: 1, recibe: ["Mensaje central y discurso", "Imagen pública coherente", "Manual de campaña"],
        texto: "Un mensaje que se entiende en cinco segundos y una imagen coherente en cada pieza, de la valla al TikTok.",
        tags: ["Mensaje", "Imagen pública", "Discurso"],
        pose: "senalar", set: "paneles", luz: ["#e6f6ff", "#1fb6b0"], camara: [-0.5, 1.35, 4.4, 0, 1.1, 0],
        obras: [],
      },
      {
        hora: "13:00", titulo: "La calle", sub: "Contenido de campaña",
        paso: 2, recibe: ["Spots y cobertura de actividades", "Fotografía de campaña", "Contenido diario para redes"],
        texto: "Mitines, caravanas, visitas casa por casa y spots. Registro audiovisual que se comparte solo en el distrito.",
        tags: ["Spots", "Cobertura", "Fotografía"],
        pose: "camara", set: "rodaje", luz: ["#fff0d8", "#1fb6b0"], camara: [1.1, 1.4, 3.8, 0, 1.15, 0],
        obras: [],
      },
      {
        hora: "18:00", titulo: "El aire", sub: "Pauta digital segmentada",
        paso: 3, recibe: ["Pauta segmentada por distrito", "Anuncios en Meta y TikTok", "Reportes de alcance"],
        texto: "Anuncios por distrito, edad e interés. Redes y WhatsApp trabajando juntos para que el mensaje llegue a cada casa.",
        tags: ["Pauta por distrito", "WhatsApp", "Redes"],
        pose: "celular", set: "pantallas", luz: ["#c8f0ff", "#1fb6b0"], camara: [-0.9, 1.4, 4.0, 0, 1.15, 0],
        obras: [],
      },
      {
        hora: "22:00", titulo: "La elección", sub: "4 victorias",
        paso: 4,
        texto: "Cuatro campañas ganadas y una definida por menos de 100 votos.",
        tags: ["4 victorias", "2.º por menos de 100 votos", "Valle del Mantaro"],
        campanas: [
          ["Neko · J. C. Inga Barrera", "Chupaca", "Ganador", "Jefe de marketing", "https://web.facebook.com/reel/1976975017017148"],
          ["Augusto López Campos", "Cajas", "Ganador", "Jefe de marketing", "https://web.facebook.com/reel/1103331509309877"],
          ["Kenyi Tumialán", "Jauja", "Ganador", "Jefe de marketing", "https://web.facebook.com/reel/1706227390457247"],
          ["Guillermo Quispe", "Huancavelica", "2.º lugar", "Creador audiovisual", "https://web.facebook.com/reel/1109408071806325"],
          ["Arnoldo Mallma", "Gobierno Regional de Junín", "Ganador", "Marketing", "https://web.facebook.com/reel/1625967485493997"],
        ],
        pose: "victoria", set: "urna", luz: ["#d8fbff", "#1fb6b0"], camara: [0, 1.3, 4.6, 0, 1.2, 0],
        obras: [],
      },
      {
        hora: "00:00", titulo: "Tu campaña", sub: "Hablemos",
        paso: 4, recibe: ["Diagnóstico de tu campaña", "Plan por etapas hasta el día D", "Equipo de contenido y pauta"],
        texto: "¿Postulas o asesoras a un candidato? Armamos la estrategia, el contenido y la pauta con un equipo que ya sabe ganar.",
        tags: ["Estrategia electoral", "Contenido", "Pauta"],
        pose: "sentado", set: "final", luz: ["#e0fbff", "#1fb6b0"], camara: [0.5, 1.15, 4.0, 0, 0.9, 0],
        mensaje: "Hola Vinc, vi tu portafolio y quiero hablar de una campaña política",
        obras: [],
      },
    ],
  },
};

export const PLANES = [
  ["Esencial", "890", ["2 redes sociales", "12 piezas gráficas", "4 reels editados", "Informe mensual"]],
  ["Crecimiento", "1 690", ["3 redes · 16 piezas · 8 reels", "1 jornada de grabación", "Campañas en Meta Ads", "Reunión mensual"]],
  ["Kaizen 360", "2 990", ["Todo el plan Crecimiento", "Meta, TikTok y Google Ads", "2 jornadas audiovisuales", "Embudo por WhatsApp"]],
];

/* ---------- Experiencia profesional (del PDF «Portafolio») ---------- */
const DOC = (img, titulo, cat) => ({ img: `assets/docs/${img}.webp?v=3`, titulo, cat });
const CER = (img, titulo, cat, anio) => ({ img: `assets/certificados/${img}.webp`, titulo, cat, anio });
const IMG = (img, titulo, cat) => ({ img: `assets/img/${img}.webp`, titulo, cat });
export const EXPERIENCIA = {
  foto: "assets/img/vinc-sobre-mi.webp",
  nombre: "Vincent Vergara",
  rol: "Especialista en marketing digital · Jefe de marketing",
  bio: "Administrador de empresas apasionado por el arte, la producción audiovisual y el marketing integral. He liderado proyectos como community manager, gestor de proyectos y jefe de marketing para universidades, clínicas, empresas y campañas políticas, siempre con estrategia, creatividad y resultados medibles.",
  cifras: [["+4", "años y 9 meses de experiencia acreditada"], ["10", "contratos y certificados"], ["9", "premios y reconocimientos"], ["4", "campañas políticas ganadas"]],
  educacion: [
    ["Especialización en gestión y análisis de datos · Power BI y Business Intelligence", "Instituto Iberoamericano de Desarrollo Profesional", "2026"],
    ["Diplomado en Marketing Estratégico para los Servicios Públicos", "Universidad Nacional Juan Luis Gonzaga de Ica", "2025"],
    ["Administración de Empresas", "Universidad Nacional del Centro del Perú", "2024"],
    ["Community Management", "Zegel", "2024"],
    ["Analítica de datos", "Zegel", "2024"],
  ],
  especialidades: [
    ["CM & MD", "Community management y marketing digital"],
    ["Trafficking", "Campañas publicitarias y posicionamiento SEM"],
    ["UI & UX", "Experiencia e interfaz de usuario para sistemas"],
    ["Diseño y foto", "Diseño gráfico y fotografía publicitaria y corporativa"],
  ],
  herramientas: [["Meta Ads", 90], ["Canva", 98], ["Office", 98], ["WordPress", 84], ["Adobe", 76]],
  idiomas: [["Español", "Nativo"], ["Inglés", "Básico"]],
  publico: {
    total: "12 meses",
    entidad: "Universidad Nacional del Centro del Perú (UNCP) · Huancayo",
    contratos: [
      ["Diseño de piezas de campaña para el posgrado de Ingeniería Civil", "Orden de servicio N.º 0000266-2026", "60 días"],
      ["Estrategia de marketing digital para la captación de prospectos · UPG – FCA", "Orden de servicio N.º 0000187-2026", "60 días"],
      ["Publicidad en redes para la admisión de maestrías · UPG – FIMM", "Orden de servicio N.º 000104-2026", "180 días"],
      ["Publicidad en redes, marketing digital y soporte tecnológico · admisión UPG – FCA", "Orden de servicio N.º 00557-2025", "180 días"],
      ["Soporte documentario y operativo del proceso de admisión · Posgrado FCA", "Orden de servicio N.º 00095-2024", "180 días"],
    ],
    docs: [DOC("uncp-os-1", "Orden de servicio · UNCP", "Contrato"), DOC("uncp-os-2", "Orden de servicio · UNCP", "Contrato"),
           DOC("uncp-os-3", "Orden de servicio · UNCP", "Contrato"), DOC("uncp-os-4", "Orden de servicio · UNCP", "Contrato")],
  },
  privado: {
    total: "3 años, 9 meses y 20 días",
    empleos: [
      ["Kaizen Marketing Integral · Huancayo", "CEO: liderazgo del equipo, plataformas digitales, asesoría en marketing y atención al cliente", "Desde enero de 2025"],
      ["Samay Huasi S.A.C.", "Jefe del área comercial y de marketing digital · diseño y desarrollo web", "1 año, 4 meses y 20 días"],
      ["FLAPPSIP · Uruguay / CPPL", "Especialista en community management y trafficking digital", "1 año"],
      ["M&A Global Group S.A.C.", "Especialista en marketing y experiencia de usuario (UX)", "7 meses"],
      ["Jamech S.C.R.L.", "Especialista en marketing digital, diseño y producción audiovisual", "5 meses"],
      ["La Progresiva · Huancayo", "Fotógrafo y productor de contenido audiovisual para eventos", "3 meses"],
    ],
    docs: [DOC("cert-samay-huasi", "Certificado laboral · Samay Huasi", "Certificado"), DOC("cert-flappsip", "Certificado de trabajo · FLAPPSIP", "Certificado"),
           DOC("cert-mya-global", "Certificado de trabajo · M&A Global Group", "Certificado"), DOC("cert-jamech", "Constancia de trabajo · Jamech", "Constancia"),
           DOC("cert-la-progresiva", "Certificado de trabajo · La Progresiva", "Certificado")],
  },
  premios: [
    ["Placa", "Best Trafficking Work", "Congreso FLAPPSIP", "2026"],
    ["Resolución", "Reconocimiento por el récord de ingresantes con estrategia de trafficking digital", "FCA – UNCP", "2024"],
    ["Resolución", "Reconocimiento por el récord de ingresantes con estrategia de trafficking digital · N.º 007-2025", "FIC – UNCP", "2025"],
    ["Resolución", "Reconocimiento por el desarrollo de mallas curriculares · N.º 003-2025", "UPG – FCA · UNCP", "2025"],
    ["Informe técnico", "Aumento de ingresantes en el Posgrado de Ingeniería Metalúrgica · N.º 004-2026", "UNCP", "2026"],
    ["Informe técnico", "Récord de ingresantes en el Posgrado de Ingeniería Civil · N.º 002-2026", "UNCP", "2026"],
    ["Certificado", "Reconocimiento por la identidad de marca para mypes de Huancayo", "Municipalidad Provincial de Huancayo", "2023"],
    ["Placa", "Reconocimiento por capacitación en marketing integral", "UNCP Junior", "2025"],
    ["Certificado", "Reconocimiento por capacitación a mypes", "Municipalidad Provincial de Chupaca", "2026"],
  ],
  premiosImg: [
    { ...CER("informe-004-2026", "Informe técnico N.º 004-2026 · Posgrado de Ingeniería Metalúrgica", "Informe", 2026) },
    { ...CER("informe-002-2026", "Informe técnico N.º 002-2026 · Posgrado de Ingeniería Civil", "Informe", 2026) },
    { ...CER("resolucion-007-2025", "Resolución N.º 007-2025 · récord de ingresantes (FIC – UNCP)", "Resolución", 2025) },
    { ...CER("resolucion-003-2025", "Resolución N.º 003-2025 · mallas curriculares (UPG – FCA)", "Resolución", 2025) },
    { ...CER("placa-uncp-junior", "Placa de reconocimiento · UNCP Junior", "Placa", 2025) },
    { ...CER("flappsip-reconocimiento", "Certificado de reconocimiento · XIII Congreso FLAPPSIP", "Certificado", 2025) },
    { ...IMG("logro-resolucion", "Entrega de la resolución · FCA – UNCP", "Reconocimiento"), anio: 2024 },
    { ...IMG("logro-fca", "Récord de ingresantes · FCA – UNCP", "Reconocimiento"), anio: 2024 },
    { ...IMG("logro-ceremonia", "Ceremonia de reconocimiento", "Reconocimiento") },
    { ...CER("mph-identidad-marca", "Certificado de reconocimiento · Municipalidad Provincial de Huancayo", "Certificado", 2023) },
  ],
  /* certificados de cursos y constancias (los más recientes primero; sin año, al final) */
  certificados: [
    CER("filmmaking", "Filmmaking profesional · Sixminds (150 h)", "Curso", 2026),
    CER("servir-ia", "Inteligencia artificial: principios y aplicaciones · SERVIR", "Conferencia", 2025),
    CER("servir-gerencia-publica", "Los retos de la gerencia pública · SERVIR", "Panel", 2025),
    CER("digital-brand-redes", "Marketing digital en redes sociales y TikTok Ads · Digital Brand Perú (45 h)", "Curso", 2025),
    CER("fotografia-publicitaria", "Fotografía publicitaria profesional · Diseñador de Impacto (90 h)", "Curso", 2025),
    CER("zegel-social-media-ads", "Social Media Ads · Zegel (32 h)", "Curso", 2024),
    CER("zegel-community-manager", "Community Manager · Zegel (28 h)", "Curso", 2024),
    CER("digital-brand-tiktok-ads", "Marketing digital en redes sociales y TikTok Ads · Digital Brand (120 h)", "Curso", 2024),
    CER("edteam-html", "Lenguaje de programación web con HTML · EDteam (16 h)", "Curso", 2024),
    CER("uncp-junior-constancia", "Director del área de imagen corporativa · UNCP Junior", "Constancia", 2023),
    CER("mentes-emprendedoras", "Ponente en capacitaciones de redes sociales · Municipalidad de Huancayo", "Reconocimiento", 2023),
    CER("cofye-asistente", "Asistente en estudios técnicos de producción · COFYE – FCA UNCP", "Certificado", 2022),
    CER("ofimatica-corlad", "Diploma en ofimática básica e intermedia · CORLAD Junín (260 h)", "Diploma", 2022),
  ],
  /* logros de portada: cada uno lleva a su prueba (baja = sección de esta página; ir = otra vista) */
  logros: [
    ["2", "récords históricos de ingresantes en la UNCP", "Ver las resoluciones", { baja: "premios" }],
    ["1", "placa Best Trafficking Work · FLAPPSIP 2026", "Ver el premio", { baja: "premios" }],
    ["4 de 5", "campañas políticas ganadas en 2026", "Ver las campañas", { ir: "politico" }],
    ["+1,6 M", "visualizaciones en campañas políticas", "Ver los resultados", { ir: "politico" }],
    ["+4 años", "y 9 meses de experiencia acreditada", "Ver el recorrido", { baja: "recorrido" }],
  ],
  /* recorrido: del más reciente al más antiguo. Fechas de los certificados y órdenes publicados.
     t = priv | pub | prem | camp · doc = la prueba que se amplía */
  linea: [
    { a: "2026", items: [
      { t: "camp", f: "2026", h: "Jefe de marketing político en 5 campañas", o: "Gobierno Regional y alcaldías", d: "4 de las 5 campañas terminaron en victoria.", ir: "politico" },
      { t: "priv", f: "Ene 2025 – hoy", h: "CEO de Kaizen Marketing Integral", o: "Kaizen Marketing Integral · Huancayo", d: "Liderazgo del equipo, plataformas digitales, asesoría en marketing, atención al cliente y uso de datos." },
      { t: "prem", f: "2026", h: "Placa Best Trafficking Work", o: "Congreso FLAPPSIP", baja: "premios" },
      { t: "prem", f: "2026", h: "Certificado de reconocimiento por capacitación a mypes", o: "Municipalidad Provincial de Chupaca", baja: "premios" },
      { t: "prem", f: "2026", h: "Informe técnico N.º 004-2026: aumento de ingresantes", o: "Posgrado de Ingeniería Metalúrgica · UNCP", baja: "premios", doc: CER("informe-004-2026", "Informe técnico N.º 004-2026", "Informe") },
      { t: "prem", f: "2026", h: "Informe técnico N.º 002-2026: récord de ingresantes", o: "Posgrado de Ingeniería Civil · UNCP", baja: "premios", doc: CER("informe-002-2026", "Informe técnico N.º 002-2026", "Informe") },
      { t: "pub", f: "Abr 2026", h: "Diseño de piezas de campaña para el posgrado de Ingeniería Civil", o: "UNCP · Orden de servicio N.º 0000266-2026", dur: "60 días", doc: DOC("uncp-os-1", "Orden de servicio N.º 0000266-2026 · UNCP", "Contrato") },
      { t: "priv", f: "Nov 2025 – Abr 2026", h: "Especialista en marketing digital, diseño y producción audiovisual", o: "Jamech S.C.R.L.", d: "Encargado de marketing, redes sociales y planning.", dur: "5 meses", doc: DOC("cert-jamech", "Constancia de trabajo · Jamech", "Constancia") },
      { t: "pub", f: "Mar 2026", h: "Estrategia de marketing digital para la captación de prospectos · UPG – FCA", o: "UNCP · Orden de servicio N.º 0000187-2026", dur: "60 días", doc: DOC("uncp-os-3", "Orden de servicio N.º 0000187-2026 · UNCP", "Contrato") },
      { t: "pub", f: "Feb 2026", h: "Publicidad en redes para la admisión de maestrías · UPG – FIMM", o: "UNCP · Orden de servicio N.º 000104-2026", dur: "180 días", doc: DOC("uncp-os-4", "Orden de servicio N.º 000104-2026 · UNCP", "Contrato") },
    ] },
    { a: "2025", items: [
      { t: "prem", f: "2025", h: "Placa de reconocimiento por capacitación en marketing integral", o: "UNCP Junior", baja: "premios", doc: CER("placa-uncp-junior", "Placa de reconocimiento · UNCP Junior", "Placa") },
      { t: "prem", f: "2025", h: "Resolución de reconocimiento por el récord de ingresantes con estrategia de trafficking digital", o: "FIC – UNCP", d: "Resolución N.º 007-2025 · proceso de admisión 2025-I.", baja: "premios", doc: CER("resolucion-007-2025", "Resolución N.º 007-2025 · FIC – UNCP", "Resolución") },
      { t: "prem", f: "2025", h: "Resolución de reconocimiento por el desarrollo de mallas curriculares", o: "UPG – FCA · UNCP", d: "Resolución N.º 003-2025 · estudio de mercado 2025-I.", baja: "premios", doc: CER("resolucion-003-2025", "Resolución N.º 003-2025 · UPG – FCA", "Resolución") },
      { t: "priv", f: "Ago 2024 – Oct 2025", h: "Especialista en community management y trafficking digital", o: "FLAPPSIP · Uruguay / CPPL", d: "Estrategia, contenidos, producción audiovisual y fotografía institucional.", dur: "1 año", doc: DOC("cert-flappsip", "Certificado de trabajo · FLAPPSIP", "Certificado") },
      { t: "priv", f: "May – Ago 2025", h: "Fotógrafo y productor de contenido audiovisual para eventos", o: "La Progresiva · Huancayo", d: "Cobertura de eventos y contenido para redes.", dur: "3 meses", doc: DOC("cert-la-progresiva", "Certificado de trabajo · La Progresiva", "Certificado") },
      { t: "pub", f: "Jun 2025", h: "Publicidad en redes, marketing digital y soporte tecnológico · admisión UPG – FCA", o: "UNCP · Orden de servicio N.º 00557-2025", dur: "180 días", doc: DOC("uncp-os-2", "Orden de servicio N.º 0000557-2025 · UNCP", "Contrato") },
    ] },
    { a: "2024", items: [
      { t: "prem", f: "2024", h: "Resolución de reconocimiento por el récord de ingresantes con estrategia de trafficking digital", o: "FCA – UNCP", baja: "premios" },
      { t: "priv", f: "May 2023 – Sep 2024", h: "Jefe del área comercial y de marketing digital · diseño y desarrollo web", o: "Samay Huasi S.A.C.", d: "Estrategias comerciales, redes, diseño y plataformas web.", dur: "1 año, 4 meses y 20 días", doc: DOC("cert-samay-huasi", "Certificado laboral · Samay Huasi", "Certificado") },
      { t: "priv", f: "Ene – Ago 2024", h: "Especialista en marketing y experiencia de usuario (UX)", o: "M&A Global Group S.A.C.", dur: "7 meses", doc: DOC("cert-mya-global", "Certificado de trabajo · M&A Global Group", "Certificado") },
      { t: "pub", f: "2024", h: "Soporte documentario y operativo del proceso de admisión · Posgrado FCA", o: "UNCP · Orden de servicio N.º 00095-2024", dur: "180 días" },
    ] },
    { a: "2023", items: [
      { t: "prem", f: "2023", h: "Certificado de reconocimiento por la identidad de marca para mypes de Huancayo", o: "Municipalidad Provincial de Huancayo", baja: "premios", doc: CER("mph-identidad-marca", "Certificado · Municipalidad Provincial de Huancayo", "Certificado") },
    ] },
  ],
  drive: "https://drive.google.com/drive/folders/1CyKlZDRyHql98HYsObC6_SV8nU-hSXBg?usp=drive_link",
};
