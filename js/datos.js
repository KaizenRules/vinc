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
const IMG = (img, titulo, cat) => ({ img: `assets/img/${img}.webp`, titulo, cat });
export const EXPERIENCIA = {
  foto: "assets/img/vinc-sobre-mi.webp",
  nombre: "Vincent Vergara",
  rol: "Especialista en marketing digital · Jefe de marketing",
  bio: "Administrador de empresas apasionado por el arte, la producción audiovisual y el marketing integral. He liderado proyectos como community manager, gestor de proyectos y jefe de marketing para universidades, clínicas, empresas y campañas políticas, siempre con estrategia, creatividad y resultados medibles.",
  cifras: [["+4", "años y 9 meses de experiencia acreditada"], ["10", "contratos y certificados"], ["6", "premios y reconocimientos"], ["4", "campañas políticas ganadas"]],
  educacion: [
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
  idiomas: [["Español", "Nativo"], ["Inglés", "Intermedio"]],
  publico: {
    total: "12 meses",
    entidad: "Universidad Nacional del Centro del Perú (UNCP) · Huancayo",
    contratos: [
      ["Diseño gráfico para la Unidad de Posgrado en Ingeniería Civil", "Orden de servicio N.º 0000266-2026", "60 días"],
      ["Implementación de la estrategia de marketing digital de la UPG – FCA", "Orden de servicio N.º 0000187-2026", "60 días"],
      ["Publicidad en social media para el periodo de admisión UPG – FIMM", "Orden de servicio N.º 000104-2026", "180 días"],
      ["Publicidad en social media, marketing digital y soporte tecnológico", "Orden de servicio N.º 00557-2025", "180 días"],
      ["Documentación y soporte interno en admisión del Posgrado FCA – UNCP", "Orden de servicio N.º 00095-2024", "180 días"],
    ],
    docs: [DOC("uncp-os-1", "Orden de servicio · UNCP", "Contrato"), DOC("uncp-os-2", "Orden de servicio · UNCP", "Contrato"),
           DOC("uncp-os-3", "Orden de servicio · UNCP", "Contrato"), DOC("uncp-os-4", "Orden de servicio · UNCP", "Contrato")],
  },
  privado: {
    total: "3 años, 9 meses y 20 días",
    empleos: [
      ["Samay Huasi S.A.C.", "Jefe del área comercial, community manager, diseñador gráfico y programador web", "1 año, 4 meses y 20 días"],
      ["FLAPPSIP · Uruguay / CPPL", "Community management y trafficking digital", "1 año"],
      ["M&A Global Group S.A.C.", "Encargado de marketing y experiencia de usuario", "7 meses"],
      ["Jamech S.C.R.L.", "Encargado de marketing, redes sociales y planning", "5 meses"],
      ["La Progresiva · Huancayo", "Fotógrafo y creador de contenido audiovisual", "3 meses"],
    ],
    docs: [DOC("cert-samay-huasi", "Certificado laboral · Samay Huasi", "Certificado"), DOC("cert-flappsip", "Certificado de trabajo · FLAPPSIP", "Certificado"),
           DOC("cert-mya-global", "Certificado de trabajo · M&A Global Group", "Certificado"), DOC("cert-jamech", "Constancia de trabajo · Jamech", "Constancia"),
           DOC("cert-la-progresiva", "Certificado de trabajo · La Progresiva", "Certificado")],
  },
  premios: [
    ["Placa", "Best Trafficking Work", "Congreso FLAPPSIP", "2026"],
    ["Resolución", "Trafficking digital · récord de ingresantes", "FCA – UNCP", "2024"],
    ["Resolución", "Trafficking digital · récord de ingresantes", "FIC – UNCP", "2025"],
    ["Resolución", "Malla de Finanzas", "FCA – UNCP", "2024"],
    ["Placa", "Capacitación en Marketing Integral", "UNCP Junior", "2025"],
    ["Certificado", "Capacitación a mypes", "Municipalidad Provincial de Chupaca", "2026"],
  ],
  premiosImg: [IMG("logro-resolucion", "Resolución FCA · UNCP", "Reconocimiento"), IMG("logro-fca", "Récord de ingresantes", "Reconocimiento"), IMG("logro-ceremonia", "Ceremonia de reconocimiento", "Reconocimiento")],
  drive: "https://drive.google.com/drive/folders/1CyKlZDRyHql98HYsObC6_SV8nU-hSXBg?usp=drive_link",
};
