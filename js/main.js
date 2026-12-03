/* =========================================================
   Vinc × Kaizen — «El camino del ninja» (v3)
   El scroll vertical mueve una cámara horizontal por un mundo.
   Posiciones del mundo en «u» (1 u = 1 % del alto de pantalla).
   ========================================================= */
(() => {
  "use strict";
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (v, a, b) => clamp((v - a) / (b - a));

  /* ---------- Trabajos (editar aquí) ---------- */
  const OBRAS = [
    { img: "enigma", cat: "Branding", nombre: "Enigma", desc: "Logotipo y aplicaciones de marca para una joyería." },
    { img: "kaizen-social", cat: "Social media", nombre: "Kaizen Marketing Integral", desc: "Identidad y contenido de la agencia." },
    { img: "sciencia-expert", cat: "Branding", nombre: "Sciencia Expert", desc: "Prospectiva de marca y piezas de difusión." },
    { img: "a-bailar", cat: "Branding", nombre: "A Bailar Se Ha Dicho", desc: "Marca y manual de identidad corporativa." },
    { img: "flappsip", cat: "Social media", nombre: "FLAPPSIP", desc: "Comunicación del congreso latinoamericano." },
    { img: "molina", cat: "Social media", nombre: "Consultorio Dental Molina", desc: "Contenido para atraer pacientes." },
    { img: "sciencia-revista", cat: "Editorial", nombre: "Sciencia Discovery", desc: "Revista científica latinoamericana." },
    { img: "lofi-rules", cat: "Editorial", nombre: "The Lo-Fi F*cking Rules", desc: "Revista para la escena hip hop y lo-fi." },
    { img: "sciencia-web", cat: "UI / UX", nombre: "Sciencia Discovery Web", desc: "Plataforma en WordPress." },
    { img: "uncp-web", cat: "UI / UX", nombre: "EPG · UNCP", desc: "Interfaz web para la Escuela de Posgrado." },
    { img: "logofolio", cat: "Logotipos", nombre: "Logofolio", desc: "Logotipos para distintas marcas." },
  ];
  const vallas = $("#vallas");
  OBRAS.forEach((o) => {
    const v = document.createElement("div");
    v.className = "valla";
    v.innerHTML = `<figure><img src="assets/obras/${o.img}.webp" alt="${o.nombre}: ${o.desc}"><figcaption><span>${o.cat}</span><b>${o.nombre}</b><p>${o.desc}</p></figcaption></figure>`;
    vallas.append(v);
  });

  /* ---------- Niveles (para el HUD y el menú) ---------- */
  const FIN = 2900;            // donde termina el camino del ninja (u)
  const NIVELES = [
    [0, "INICIO", "Desliza para empezar"], [104, "NIVEL 1", "El origen"], [364, "NIVEL 2", "El dojo"],
    [714, "NIVEL 3", "La misión"], [1206, "NIVEL 3", "Trabajos reales"], [1944, "NIVEL 4", "El estadio"],
    [2512, "NIVEL 5", "El templo Kaizen"], [2826, "FINAL", "Misión cumplida"],
  ];
  const ANCLAS = { inicio: 0, origen: 160, dojo: 440, mision: 760, trabajos: 1250, estadio: 2010, templo: 2650, contacto: FIN };

  /* ---------- Medidas ---------- */
  const escenario = $("#escenario"), mundo = $("#mundo"), ninja = $("#ninja"), pista = $("#pista");
  let U = 1, ninjaPx = 0, camMax = 0;
  const medir = () => {
    U = escenario.clientHeight / 100;
    ninjaPx = ninja.offsetLeft + ninja.offsetWidth / 2;
    camMax = Math.max(0, FIN * U - ninjaPx);
    pista.style.height = `${camMax + innerHeight}px`;
    // cada elemento se enciende cuando entra por la derecha de la pantalla
    $$(".valla").forEach((v) => v.setAttribute("data-on", ""));
    disparadores = $$("[data-on]").map((el) => {
      let px = 0; for (let n = el; n && n !== mundo; n = n.offsetParent) px += n.offsetLeft;
      return { el, px };
    });
  };
  const xNinja = (cam) => (cam + ninjaPx) / U;
  const camDe = (xu) => clamp(xu * U - ninjaPx, 0, camMax);

  /* ---------- Elementos reactivos ---------- */
  let disparadores = [];
  const contadores = $$("[data-contar]").map((el) => ({ el, n: +el.dataset.contar, a: +el.dataset.desde, b: +el.dataset.hasta, pre: el.dataset.pre || "", post: el.dataset.post || "" }));
  const munecos = $$("[data-golpe]").map((el) => ({ el, x: +el.dataset.golpe, hecho: false }));
  const grafica = $(".grafica");
  const capas = $$(".capa").map((el) => ({ el, k: +el.dataset.par }));
  const luna = $(".luna");
  const tarifas = $("#tarifas"), contacto = $("#contacto");
  const hudNivel = $("#hudNivel"), hudNombre = $("#hudNombre"), hudTc = $("#hudTc"), mini = $("#minimapa").parentElement;
  const pistaScroll = $("#pistaScroll");
  // marcas del minimapa en el inicio de cada nivel
  $$(".minimapa span").forEach((s, i) => s.style.setProperty("--p", ([104, 364, 714, 1944, 2512][i] / FIN).toFixed(3)));
  let nivelActual = -1;

  const ventana = (el, a) => {
    el.style.setProperty("--a", a.toFixed(3));
    el.classList.toggle("viva", a > 0.01);
    el.style.pointerEvents = a > 0.6 ? "auto" : "none";
  };

  let golpeHasta = 0;
  const render = (cam, ahora) => {
    const x = xNinja(cam);
    mundo.style.transform = `translate3d(${-cam}px,0,0)`;
    capas.forEach((c) => { c.el.style.backgroundPositionX = `${-cam * c.k}px`; });
    luna.style.setProperty("--cam-luna", (cam * 0.02).toFixed(1));
    const borde = cam + innerWidth * 0.78;
    for (const d of disparadores) d.el.classList.toggle("on", d.px <= borde);
    for (const c of contadores) c.el.textContent = c.pre + Math.round(c.n * seg(x, c.a, c.b)) + c.post;
    grafica.style.setProperty("--trazo", seg(x, 1130, 1175).toFixed(3));
    for (const m of munecos) {
      if (!m.hecho && x >= m.x) {
        m.hecho = true; golpeHasta = ahora + 380;
        m.el.classList.remove("golpe"); void m.el.offsetWidth; m.el.classList.add("golpe");
      } else if (m.hecho && x < m.x - 6) m.hecho = false;
    }
    ventana(tarifas, seg(x, 2596, 2636) * (1 - seg(x, 2790, 2816)));
    ventana(contacto, seg(x, 2830, 2872));
    let n = 0; for (let i = 0; i < NIVELES.length; i++) if (x >= NIVELES[i][0]) n = i;
    if (n !== nivelActual) { nivelActual = n; hudNivel.textContent = NIVELES[n][1]; hudNombre.textContent = NIVELES[n][2]; hudNivel.parentElement.classList.toggle("oculto", n === 0); }
    mini.style.setProperty("--avance", (x / FIN).toFixed(4));
    hudTc.textContent = codigoTiempo(cam / U / 12);
    pistaScroll.classList.toggle("oculta", cam > 40);
  };
  const codigoTiempo = (s) => { const p = (v) => String(v).padStart(2, "0"); const e = Math.floor(s); return `00:${p(Math.floor(e / 60))}:${p(e % 60)}:${p(Math.floor((s % 1) * 24))}`; };

  /* ---------- Brasas ---------- */
  const cb = $("#brasas"), bx = cb.getContext("2d");
  const brasas = [];
  const medirBrasas = () => { const d = Math.min(devicePixelRatio || 1, 2); cb.width = innerWidth * d; cb.height = innerHeight * d; bx.setTransform(d, 0, 0, d, 0, 0); };
  const nueva = (ini) => ({ x: Math.random() * innerWidth, y: ini ? Math.random() * innerHeight : innerHeight + 10, v: .25 + Math.random() * .8, r: .6 + Math.random() * 1.6, ph: Math.random() * 6.28 });
  for (let i = 0; i < (innerWidth < 700 ? 30 : 55); i++) brasas.push(nueva(true));
  const pintarBrasas = (t, dx) => {
    bx.clearRect(0, 0, innerWidth, innerHeight);
    bx.shadowColor = "#e46a06"; bx.shadowBlur = 8;
    for (const b of brasas) {
      b.y -= b.v; b.x += Math.sin(t * .001 + b.ph) * .3 - dx * .25;
      if (b.y < -10 || b.x < -20 || b.x > innerWidth + 20) Object.assign(b, nueva(false));
      bx.globalAlpha = clamp(b.y / innerHeight) * .8; bx.fillStyle = b.r > 1.5 ? "#f5b83a" : "#e46a06";
      bx.beginPath(); bx.arc(b.x, b.y, b.r, 0, 6.2832); bx.fill();
    }
    bx.globalAlpha = 1; bx.shadowBlur = 0;
  };

  /* ---------- Bucle ---------- */
  let cam = 0, ultimo = -1, dir = 1;
  const bucle = (t) => {
    const objetivo = clamp(scrollY, 0, camMax);
    const prev = cam;
    cam = reducido ? objetivo : cam + (objetivo - cam) * 0.12;
    if (Math.abs(objetivo - cam) < 0.4) cam = objetivo;
    const dx = cam - prev;
    if (Math.abs(dx) > 0.15) dir = dx < 0 ? -1 : 1;
    ninja.classList.toggle("camina", Math.abs(dx) > 0.6);
    ninja.classList.toggle("golpea", t < golpeHasta);
    ninja.style.setProperty("--dir", dir);
    if (cam !== ultimo) { render(cam, t); ultimo = cam; }
    if (!reducido) pintarBrasas(t, dx);
    requestAnimationFrame(bucle);
  };

  /* ---------- Menú y saltos ---------- */
  const btnMenu = $("#btnMenu"), menu = $("#menu");
  const abrirMenu = (abrir) => {
    btnMenu.setAttribute("aria-expanded", String(abrir));
    menu.classList.toggle("abierto", abrir); menu.setAttribute("aria-hidden", String(!abrir));
    btnMenu.firstElementChild.textContent = abrir ? "Cerrar" : "Niveles";
  };
  btnMenu.addEventListener("click", () => abrirMenu(btnMenu.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", (e) => { if (e.key === "Escape") abrirMenu(false); });
  $$("[data-ir]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault(); abrirMenu(false);
    scrollTo({ top: camDe(ANCLAS[a.dataset.ir] ?? 0), behavior: "instant" });
  }));

  /* ---------- Pestañas y simulador ---------- */
  const tabs = $$('[role="tab"]');
  const elegir = (tab) => tabs.forEach((x) => {
    const s = x === tab; x.setAttribute("aria-selected", String(s)); x.tabIndex = s ? 0 : -1;
    document.getElementById(x.getAttribute("aria-controls")).hidden = !s;
  });
  tabs.forEach((x, i) => {
    x.addEventListener("click", () => elegir(x));
    x.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const s = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; elegir(s); s.focus();
    });
  });
  const BASE_FIJA = 590, COMISION = 0.10;
  const soles = (n) => (n < 0 ? "−" : "") + "S/ " + Math.round(Math.abs(n)).toLocaleString("es-PE").replace(/,/g, " ");
  const $base = $("#simBase"), $crec = $("#simCrec");
  const simular = () => {
    const base = Math.max(0, +$base.value || 0), nuevas = base * (+$crec.value / 100), pago = BASE_FIJA + COMISION * nuevas;
    $("#simCrecTxt").textContent = `${$crec.value} %`;
    $("#simNuevas").textContent = soles(nuevas); $("#simPago").textContent = soles(pago); $("#simQueda").textContent = soles(nuevas - pago);
  };
  $base.addEventListener("input", simular); $crec.addEventListener("input", simular); simular();

  /* ---------- Arranque ---------- */
  let anchoPrevio = innerWidth;
  addEventListener("resize", () => {
    medirBrasas();
    if (innerWidth === anchoPrevio) return;          // la barra del navegador móvil no recoloca nada
    anchoPrevio = innerWidth;
    const x = xNinja(cam); medir(); scrollTo({ top: camDe(x), behavior: "instant" }); ultimo = -1;
  });
  history.scrollRestoration = "manual";
  medir(); medirBrasas();
  addEventListener("load", () => { medir(); ultimo = -1; });
  // atajo de pruebas: kzIr(2650) coloca al ninja en esa posición del mundo
  window.kzIr = (xu) => { const c = camDe(xu); scrollTo({ top: c, behavior: "instant" }); cam = c; ultimo = -1; };
  requestAnimationFrame(bucle);
})();
