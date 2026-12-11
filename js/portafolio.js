/* Vinc × Kaizen — intro, menú, vistas y visor (v9). Sin librerías. */
import { MODOS, PLANES, EXPERIENCIA as X, WHATSAPP } from "./datos.js?v=11.3";
import { SERIES } from "./fotos.js?v=11.3";
import { PIEZAS, SERIES_NUEVAS } from "./trabajos-img.js?v=11.3";
import { PROYECTOS, CINTA, EQUIPO, CORREO, REDES } from "./obras.js?v=11.3";
import { VIDEOS } from "./videos.js?v=11.3";
import { CARRETES } from "./carretes.js?v=11.3";
import { CASOS, PLAN } from "./politica.js?v=11.3";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const num = (i) => String(i + 1).padStart(2, "0");
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ws = (msj) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msj)}`;

/* ---------- visor: cada grupo de imágenes se registra al pintar ---------- */
let grupos = [];
const grupo = (lista) => grupos.push(lista) - 1;   // lista: [{src, titulo}]

/* ---------- piezas comunes ---------- */
const presentacion = () => `
  <aside class="yo">
    <img src="${X.foto}" alt="Vincent Vergara">
    <div>
      <h2>Vincent Vergara</h2>
      <p>Marketing, foto y video. Huancayo, Perú.</p>
      <ul><li><b>+4</b>años</li><li><b>4</b>campañas ganadas</li><li><b>2</b>récords de ingreso</li></ul>
      <p class="yo__redes">
        ${REDES.filter(([, , url]) => url).map(([, nombre, url]) => `<a class="boton" href="${url}" target="_blank" rel="noopener">${nombre}</a>`).join("")}
        <a class="boton boton--ws" href="${ws("Hola Vinc, vi tu portafolio y quiero conversar")}" target="_blank" rel="noopener">WhatsApp</a>
      </p>
    </div>
  </aside>`;

const portada = (h1, frase, bajada) => `
  <header class="bloque portada portada--yo vidrio">
    <div>
      <h1>${h1}</h1>
      <p class="mano">${frase}</p>
      ${bajada ? `<p class="bajada">${bajada}</p>` : ""}
    </div>
    ${presentacion()}
  </header>`;

/* cierre de todas las vistas: deslizar para ver el contacto + redes */
const cierre = (titulo, msj) => {
  const dato = CORREO || "+51 900 935 348";
  const destino = CORREO ? `mailto:${CORREO}` : ws(msj);
  const giro = "CADA DÍA UN POCO MEJOR · KAIZEN · ".toUpperCase();
  return `
  <footer class="bloque contacto vidrio">
    <p class="rotulo">/hablemos</p>
    <h2>${titulo}</h2>
    <div class="contacto__marca" aria-hidden="true"><span>enfoca · crece ·</span><span>enfoca · crece ·</span></div>
    <div class="deslizar vidrio">
      <button class="deslizar__perilla" aria-label="Mostrar ${CORREO ? "mi correo" : "mi número"}">→</button>
      <span class="deslizar__texto">Desliza para ver ${CORREO ? "mi correo" : "mi número"}</span>
      <a class="deslizar__dato" href="${destino}" target="_blank" rel="noopener">${dato}</a>
    </div>
    <div class="contacto__pie">
      <p>Huancayo, Perú. Respondo por WhatsApp.</p>
      <div class="rueda">
        <svg viewBox="0 0 150 150" aria-hidden="true"><path id="aro" fill="none" d="M75 75m-62 0a62 62 0 1 1 124 0a62 62 0 1 1-124 0"/><text><textPath href="#aro" textLength="388">${giro}</textPath></text></svg>
        <div>${REDES.map(([sigla, nombre, url]) => `<a href="${url || ws(msj)}" target="_blank" rel="noopener" aria-label="${nombre}" title="${nombre}">${sigla}</a>`).join("")}</div>
      </div>
    </div>
  </footer>`;
};

/* ---------- reproductor con carrete: videos propios dentro de la web ---------- */
function carrete(id, titulo) {
  const lista = CARRETES[id];
  if (!lista?.length) return "";
  const ruta = (n, ext) => `assets/carretes/${n}.${ext}?v=11.3`;
  const [n0, , v0] = lista[0];
  return `
    <div class="carrete">
      <div class="carrete__pantalla">
        <img class="pantalla__fondo" src="${ruta(n0, "jpg")}" alt="">
        <video src="${ruta(n0, "mp4")}" poster="${ruta(n0, "jpg")}" controls playsinline preload="none" aria-label="Video de ${titulo}"></video>
      </div>
      ${lista.length > 1 ? `<div class="carrete__tira">${lista.map(([n, t, v], i) => `
        <button data-video="${n}" aria-current="${i === 0}" aria-label="Ver ${t}">
          <img src="${ruta(n, "jpg")}" alt="" loading="lazy"><span>${t}</span>
        </button>`).join("")}</div>` : ""}
    </div>`;
}

/* reel de Facebook: se carga solo si la persona lo pide */
const reel = (url, titulo) => `
  <div class="reel">
    <button class="reel__ver" data-reel="${url}" data-titulo="${titulo}"><b>▶</b>Ver el reel aquí</button>
    <a href="${url}" target="_blank" rel="noopener">Abrir en Facebook ↗</a>
  </div>`;

/* ---------- Digital ---------- */
function pantalla(p) {
  const v = VIDEOS[p.id];
  if (!v) return "";
  const src = `assets/videos/${p.id}.mp4?v=11.3`, poster = `assets/videos/${p.id}.webp?v=11.3`;
  if (p.web) return `
    <div class="navegador">
      <p class="navegador__barra"><i></i><i></i><i></i><span>${new URL(p.web).host}</span></p>
      <div class="pantalla">
        <video src="${src}" poster="${poster}" muted loop playsinline preload="none" aria-label="Recorrido por ${p.titulo}"></video>
        <button class="navegador__vivo" data-web="${p.web}" data-titulo="${p.titulo}">Navegar la página aquí</button>
      </div>
    </div>`;
  return `
    <div class="pantalla${v.vertical ? " pantalla--vertical" : ""}">
      ${v.vertical ? `<img class="pantalla__fondo" src="${poster}" alt="">` : ""}
      <video src="${src}" poster="${poster}" muted loop playsinline preload="none" aria-label="Video de ${p.titulo}"></video>
      ${v.sonido ? `<button class="pantalla__sonido" aria-pressed="false">Activar sonido</button>` : ""}
    </div>`;
}

function mosaico(p) {
  const imgs = PIEZAS[p.id] || [];
  if (!imgs.length) return "";
  const g = grupo(imgs.map(([n]) => ({ src: `assets/trabajos/${n}.webp`, titulo: p.titulo })));
  return `<div class="piezas">${imgs.map(([n, w, h], i) => `
    <button class="pieza" style="--r:${(w / h).toFixed(3)}" data-g="${g}" data-i="${i}" aria-label="Ampliar ${p.titulo}, imagen ${i + 1}">
      <img src="assets/trabajos/${n}-m.webp" alt="" width="${w}" height="${h}" loading="lazy">
    </button>`).join("")}</div>`;
}

function proyecto(p) {
  return `
  <article class="bloque proyecto vidrio" id="p-${p.id}">
    <div class="proyecto__info">
      <h2>${p.titulo}</h2>
      <p class="proyecto__meta">${[p.cliente, p.cuando].filter(Boolean).join(" · ")}</p>
      <p class="proyecto__texto">${p.texto}</p>
      ${p.resultado ? `<p class="proyecto__resultado">${p.resultado}</p>` : ""}
      ${p.enlaces ? `<p class="proyecto__enlaces">${p.enlaces.map(([t, u]) => `<a class="boton" href="${u}" target="_blank" rel="noopener">${t}</a>`).join("")}</p>` : ""}
    </div>
    <div class="proyecto__obra">${carrete(p.id, p.titulo) || pantalla(p)}${mosaico(p)}</div>
  </article>`;
}

function digital() {
  const cinta = CINTA.map((t) => `<span>${t}</span>`).join("");
  return `
    ${portada("Marcas que se ven nítidas.", "ideas que no pasan de largo", "Soy Vincent Vergara. Hago marketing digital, diseño y video para universidades, clínicas y negocios que quieren que los miren.")}
    <div class="cinta vidrio" aria-label="Resultados"><div class="cinta__tira">${cinta}${cinta.replace(/<span>/g, '<span aria-hidden="true">')}</div></div>
    ${PROYECTOS.filter((p) => CARRETES[p.id] || VIDEOS[p.id] || PIEZAS[p.id]).map(proyecto).join("")}
    ${cierre("Hagamos que tu marca se vea.", "Hola Vinc, vi tu portafolio y quiero hacer crecer mi marca")}`;
}

/* ---------- Político ---------- */
function politico() {
  const metodo = MODOS.politico.estaciones.filter((e) => e.recibe).slice(0, 4);
  const msj = "Hola Vinc, vi tu portafolio político y quiero recibir tu propuesta de campaña";
  const casos = CASOS.map((c) => `
    <article class="bloque proyecto vidrio" id="c-${c.id}">
      <div class="proyecto__info">
        <p class="sello${c.resultado === "Ganador" ? "" : " sello--plata"}">${c.resultado}</p>
        <h2>${c.nombre}</h2>
        <dl class="ficha">
          <div><dt>Candidatura</dt><dd>${c.cargo}</dd></div>
          <div><dt>Lugar</dt><dd>${c.lugar}</dd></div>
          <div><dt>Mi cargo</dt><dd>${c.rol}</dd></div>
        </dl>
        ${c.hice ? `<ul class="hice">${c.hice.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="proyecto__obra">${carrete(c.id, c.nombre)}${reel(c.reel, c.nombre)}</div>
    </article>`).join("");
  return `
    ${portada("Campañas que se ganan en la calle.", "y también en la pantalla", "Dirección de marketing político con cobertura propia de foto y video.")}
    <section class="bloque vidrio">
      <ul class="cifras">
        <li><b>5</b><span>campañas en 2026</span></li>
        <li><b>4</b><span>ganadas, entre ellas el Gobierno Regional de Junín</span></li>
        <li><b>49</b><span>votos separaron a la quinta de la victoria</span></li>
      </ul>
    </section>
    ${casos}
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Cómo se arma una campaña</h2>
      <ol class="pasos">${metodo.map((e) => `<li><h3>${e.titulo}</h3><p>${e.texto}</p></li>`).join("")}</ol>
    </section>
    <section class="bloque vidrio" id="plan">
      <h2 class="titulo-seccion">Plan de campaña de 45 días<small>Dirección de marketing, cobertura completa y mis propios equipos.</small></h2>
      <ol class="linea">${PLAN.map(([cuando, titulo, items]) => `
        <li><p class="rotulo">${cuando}</p><h3>${titulo}</h3><ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul></li>`).join("")}</ol>
      <p style="margin-top:var(--e-4)"><a class="boton boton--ws" href="${ws(msj)}" target="_blank" rel="noopener">Pedir la propuesta en PDF</a></p>
    </section>
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Los equipos que llevo</h2>
      <ul class="pasos">${EQUIPO.map(([t, l]) => `<li><h3>${t}</h3><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul></li>`).join("")}</ul>
    </section>
    ${cierre("¿Postulas o asesoras a un candidato?", msj)}`;
}

/* ---------- Fotografía: álbumes en cuadros; al tocar uno se abre su carrete ---------- */
function fotografia() {
  const TAPAS = { "Tránsito": 1 };   // su primera foto repite la portada de «Urbanas»
  const series = [
    ...SERIES_NUEVAS.map((s) => ({ ...s, base: "assets/trabajos/" })),
    ...SERIES.map((s) => ({ ...s, base: "assets/fotos/" })),
  ];
  const cuadros = series.map((s) => {
    const tapa = TAPAS[s.titulo] || 0;
    const g = grupo(s.fotos.map(([n]) => ({ src: `${s.base}${n}.webp`, mini: `${s.base}${n}-m.webp`, titulo: `${s.titulo} · ${s.cat}` })));
    return `
    <button class="album" data-g="${g}" data-i="${tapa}" aria-label="Abrir ${s.titulo}, ${s.fotos.length} fotos">
      <img src="${s.base}${s.fotos[tapa][0]}-m.webp" alt="" loading="lazy">
      <span>${s.titulo}<small>${s.cat} · ${s.fotos.length} fotos</small></span>
    </button>`;
  }).join("");
  return `
    ${portada("Fiestas, retratos y noche en los Andes.", "luz, gente y fiesta", "Toca un álbum para recorrer sus fotos.")}
    <section class="bloque vidrio albumes">${cuadros}</section>
    ${cierre("¿Quieres fotos que se sientan?", "Hola Vinc, vi tu portafolio fotográfico y quiero cotizar una sesión")}`;
}

/* ---------- Experiencia ---------- */
function docs(lista) {
  const g = grupo(lista.map((d) => ({ src: d.img, titulo: d.titulo })));
  return `<div class="docs">${lista.map((d, i) => `<button data-g="${g}" data-i="${i}" aria-label="Ampliar ${d.titulo}"><img src="${d.img}" alt="${d.titulo}" loading="lazy"></button>`).join("")}</div>`;
}

const filas = (lista) => `<ul class="filas">${lista.map(([a, b, c]) => `<li><strong>${a}</strong><span>${b}</span><span>${c}</span></li>`).join("")}</ul>`;

function experiencia() {
  return `
    <header class="bloque portada dos vidrio">
      <div>
        <h1>Vincent Vergara</h1>
        <p class="mano">alias Vinc</p>
        <p class="bajada">${X.bio}</p>
      </div>
      <img src="${X.foto}" alt="Vincent Vergara">
    </header>
    <section class="bloque vidrio"><ul class="cifras">${X.cifras.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join("")}</ul></section>
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Sector privado<small>${X.privado.total}</small></h2>
      ${filas(X.privado.empleos)}
      ${docs(X.privado.docs)}
    </section>
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Sector público<small>${X.publico.total} · ${X.publico.entidad}</small></h2>
      ${filas(X.publico.contratos)}
      ${docs(X.publico.docs)}
      <p style="margin-top:var(--e-3)"><a class="boton" href="${X.drive}" target="_blank" rel="noopener">Ver la documentación completa ↗</a></p>
    </section>
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Premios y reconocimientos</h2>
      ${filas(X.premios.map(([tipo, que, quien, anio]) => [que, `${tipo} · ${quien}`, anio]))}
      ${docs(X.premiosImg)}
    </section>
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Mi equipo<small>Ficha técnica, abril de 2026</small></h2>
      <ul class="pasos">${EQUIPO.map(([t, l]) => `<li><h3>${t}</h3><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul></li>`).join("")}</ul>
    </section>
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Formación</h2>
      ${filas(X.educacion)}
      <p class="bajada" style="margin-top:var(--e-3);color:var(--gris)">${X.idiomas.map(([i, n]) => `${i}: ${n.toLowerCase()}`).join(" · ")} · ${X.herramientas.map(([h]) => h).join(", ")}</p>
    </section>
    ${cierre("¿Trabajamos juntos?", "Hola Vinc, vi tu experiencia y quiero conversar")}`;
}

/* ---------- Planes ---------- */
function planes() {
  return `
    ${portada("Elige cómo crecemos.", "sin letra chica", "Un plan mensual, o un pago por resultados donde solo cobro comisión si tus ventas crecen.")}
    <div class="planes">${PLANES.map(([nombre, precio, incluye]) => `
      <article class="plan vidrio">
        <h2>${nombre}</h2>
        <p><b>S/ ${precio.replace(" ", "\u00a0")}</b><span>al mes</span></p>
        <ul>${incluye.map((x) => `<li>${x}</li>`).join("")}</ul>
        <a class="boton" href="${ws(`Hola Vinc, me interesa el plan ${nombre}`)}" target="_blank" rel="noopener">Quiero este plan</a>
      </article>`).join("")}</div>
    ${cierre("¿Cuál te acomoda?", "Hola Vinc, quiero conversar sobre tus planes")}`;
}

/* ---------- videos: solo corren los que están a la vista ---------- */
let vigia = null;
function activarVideos() {
  vigia?.disconnect();
  vigia = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !quieto) target.play().catch(() => {});
    else target.pause();
  }), { threshold: .35 });
  $$(".pantalla video").forEach((v) => {
    vigia.observe(v);
    if (quieto) v.controls = true;
  });
}

document.addEventListener("play", (e) => {
  $$(".carrete video").forEach((v) => { if (v !== e.target && e.target.closest(".carrete")) v.pause(); });
}, true);

/* ---------- deslizar para ver el contacto ---------- */
function activarDeslizar() {
  const caja = $(".deslizar");
  if (!caja) return;
  const perilla = $(".deslizar__perilla", caja);
  let inicio = null, avance = 0;
  const tope = () => caja.clientWidth - perilla.offsetWidth - 14;
  const abrir = () => { caja.classList.add("abierto"); $(".deslizar__dato", caja).focus({ preventScroll: true }); };
  perilla.addEventListener("pointerdown", (e) => { inicio = e.clientX; avance = 0; perilla.setPointerCapture(e.pointerId); });
  perilla.addEventListener("pointermove", (e) => {
    if (inicio === null) return;
    avance = Math.max(0, Math.min(tope(), e.clientX - inicio));
    perilla.style.translate = `${avance}px 0`;
  });
  const soltar = () => {
    if (inicio === null) return;
    inicio = null;
    if (avance > tope() * .7) abrir(); else perilla.style.translate = "";
  };
  perilla.addEventListener("pointerup", soltar);
  perilla.addEventListener("pointercancel", soltar);
  perilla.addEventListener("click", () => { if (avance < 6) abrir(); });   // toque simple o teclado
}

/* ---------- Menú y vistas ---------- */
const VISTAS = {
  digital: [digital, "Portafolio digital"],
  politico: [politico, "Portafolio político"],
  fotografia: [fotografia, "Portafolio fotográfico"],
  experiencia: [experiencia, "Experiencia profesional"],
  planes: [planes, "Planes"],
};
const hoja = $("#hoja");

function pintar() {
  const clave = location.hash.slice(1);
  const v = VISTAS[clave] ? clave : "digital";
  grupos = [];
  hoja.innerHTML = VISTAS[v][0]();
  document.title = `${VISTAS[v][1]} · Vinc × Kaizen`;
  $$(".menu a").forEach((a) => {
    if (a.dataset.vista === v) {
      a.setAttribute("aria-current", "page");
      const m = a.parentElement;
      if (m.scrollWidth > m.clientWidth) m.scrollLeft = a.offsetLeft - 20;
    } else a.removeAttribute("aria-current");
  });
  scrollTo({ top: 0, behavior: "instant" });
  activarVideos();
  activarDeslizar();
}
addEventListener("hashchange", () => { cerrarVisor(); pintar(); });
$$("[data-ws]").forEach((a) => (a.href = ws("Hola Vinc, vi tu portafolio y quiero conversar")));

hoja.addEventListener("click", (e) => {
  const mini = e.target.closest("[data-video]");
  if (mini) {
    const caja = mini.closest(".carrete");
    const v = $("video", caja), base = `assets/carretes/${mini.dataset.video}`;
    v.poster = `${base}.jpg?v=11.3`;
    $(".pantalla__fondo", caja).src = v.poster;
    v.src = `${base}.mp4?v=11.3`;
    v.play().catch(() => {});
    $$("[data-video]", caja).forEach((b) => b.setAttribute("aria-current", String(b === mini)));
    return;
  }
  const vivo = e.target.closest("[data-web]");
  if (vivo) {
    const marco = document.createElement("iframe");
    marco.src = vivo.dataset.web;
    marco.title = vivo.dataset.titulo;
    marco.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-forms");
    const caja = vivo.parentElement;
    caja.classList.add("pantalla--viva");
    caja.replaceChildren(marco);
    return;
  }
  const ver = e.target.closest("[data-reel]");
  if (ver) {
    const marco = document.createElement("iframe");
    marco.src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(ver.dataset.reel)}&show_text=false&width=320`;
    marco.title = `Reel de ${ver.dataset.titulo}`;
    marco.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    marco.allowFullscreen = true;
    ver.replaceWith(marco);
    return;
  }
  const sonido = e.target.closest(".pantalla__sonido");
  if (sonido) {
    const v = $("video", sonido.parentElement);
    v.muted = !v.muted;
    if (!v.muted) { $$(".pantalla video").forEach((o) => { if (o !== v) o.muted = true; }); v.play().catch(() => {}); }
    sonido.textContent = v.muted ? "Activar sonido" : "Silenciar";
    sonido.setAttribute("aria-pressed", String(!v.muted));
    return;
  }
  const ir = e.target.closest("[data-ir]");
  if (ir) {
    const destino = document.getElementById(ir.dataset.ir);
    const barra = innerWidth <= 820 ? $(".barra").offsetHeight : 0;
    scrollTo({ top: destino.getBoundingClientRect().top + scrollY - barra, behavior: quieto ? "instant" : "smooth" });
    return;
  }
  const foto = e.target.closest("[data-g]");
  if (foto) abrirVisor(Number(foto.dataset.g), Number(foto.dataset.i), foto);
});

/* ---------- Visor ---------- */
const visor = $("#visor");
let abierto = null;

function mostrar() {
  const lista = grupos[abierto.g];
  const x = lista[abierto.i];
  $("#visorImg").src = x.src;
  $("#visorImg").alt = x.titulo;
  $("#visorTxt").textContent = x.titulo;
  $("#visorN").textContent = `${num(abierto.i)} / ${String(lista.length).padStart(2, "0")}`;
  const tira = $("#visorTira");
  tira.hidden = !x.mini;
  visor.classList.toggle("visor--tira", Boolean(x.mini));
  if (x.mini) {
    if (tira.dataset.g !== String(abierto.g)) {
      tira.dataset.g = abierto.g;
      tira.innerHTML = lista.map((f, i) => `<button data-ver="${i}" aria-label="Foto ${i + 1}"><img src="${f.mini}" alt=""></button>`).join("");
    }
    [...tira.children].forEach((b, i) => b.setAttribute("aria-current", String(i === abierto.i)));
    const activo = tira.children[abierto.i];
    tira.scrollLeft = activo.offsetLeft - tira.clientWidth / 2 + activo.offsetWidth / 2;
  }
  $$(".visor__nav").forEach((b) => (b.hidden = lista.length < 2));
}
function abrirVisor(g, i, origen) {
  abierto = { g, i, origen };
  visor.hidden = false;
  delete $("#visorTira").dataset.g;
  document.body.style.overflow = "hidden";
  mostrar();
  $("#visorCerrar").focus();
}
function cerrarVisor() {
  if (!abierto) return;
  visor.hidden = true;
  document.body.style.overflow = "";
  abierto.origen.focus({ preventScroll: true });
  abierto = null;
}
function paso(d) {
  const n = grupos[abierto.g].length;
  abierto.i = (abierto.i + d + n) % n;
  mostrar();
}
visor.addEventListener("click", (e) => {
  const mini = e.target.closest("[data-ver]");
  if (mini) { abierto.i = Number(mini.dataset.ver); mostrar(); return; }
  const b = e.target.closest("[data-paso]");
  if (b) paso(Number(b.dataset.paso));
  else if (e.target === visor || e.target.closest("#visorCerrar")) cerrarVisor();
});
let toqueX = null;
visor.addEventListener("touchstart", (e) => (toqueX = e.touches[0].clientX), { passive: true });
visor.addEventListener("touchend", (e) => {
  const d = e.changedTouches[0].clientX - toqueX;
  if (Math.abs(d) > 40) paso(d > 0 ? -1 : 1);
}, { passive: true });

/* ---------- Intro «Enfoque» y disolución en luz ---------- */
const intro = $("#intro");
const lineas = $$(".intro__linea");
const TIEMPOS = [2300, 2400, 2800];
let actual = -1, reloj = null, saliendo = false;

function linea(i) {
  clearTimeout(reloj);
  actual = Math.min(i, lineas.length - 1);
  intro.dataset.paso = actual;
  lineas.forEach((l, k) => l.classList.toggle("activa", k === actual));
  if (actual < lineas.length - 1) reloj = setTimeout(() => linea(actual + 1), TIEMPOS[actual]);
}

function terminar() {
  intro.hidden = true;
  document.body.classList.remove("en-intro");
  hoja.focus({ preventScroll: true });
}

/* Se abre un portal de vidrio con halo de luz y píxeles finos desde el botón. */
function salir() {
  if (saliendo) return;
  saliendo = true;
  clearTimeout(reloj);
  if (quieto) return terminar();

  const portal = $("#portal");
  const vidrio = $(".portal__vidrio", portal), halo = $(".portal__halo", portal), lienzo = $("canvas", portal);
  const b = $("#entrar").getBoundingClientRect();
  const W = innerWidth, H = innerHeight;
  const x = b.width ? b.left + b.width / 2 : W / 2;
  const y = b.width ? b.top + b.height / 2 : H / 2;
  const alcance = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 140;
  const dpr = Math.min(2, devicePixelRatio || 1);
  lienzo.width = W * dpr; lienzo.height = H * dpr;
  const c = lienzo.getContext("2d");
  c.scale(dpr, dpr);

  intro.classList.add("saliendo");
  portal.hidden = false;
  const chispas = [];
  const colores = ["255,255,255", "130,170,255", "90,220,255", "36,71,255"];
  let fin = false, antes = performance.now();
  const inicio = antes, DURA = 1500;

  const acabar = () => {
    if (fin) return;
    fin = true;
    portal.hidden = true;
    intro.style.maskImage = intro.style.webkitMaskImage = "";
    terminar();
  };
  const cuadro = (ahora) => {
    if (fin) return;
    const u = Math.min(1, (ahora - inicio) / DURA);
    const dt = Math.min(40, ahora - antes) / 1000;
    antes = ahora;
    const e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    const r = e * alcance;
    const hueco = `radial-gradient(circle at ${x}px ${y}px, transparent ${Math.max(0, r - 6)}px, #000 ${r + 46}px)`;
    intro.style.maskImage = intro.style.webkitMaskImage = r > 1 ? hueco : "";
    for (const [el, extra] of [[vidrio, 190], [halo, 16]]) {
      el.style.left = `${x}px`; el.style.top = `${y}px`;
      el.style.width = el.style.height = `${2 * r + extra}px`;
      el.style.opacity = String(Math.min(1, u * 8) * (1 - Math.max(0, u - .7) / .3));
    }
    if (u < .85) for (let n = 0; n < 16; n++) {
      const a = Math.random() * Math.PI * 2;
      chispas.push({
        x: x + Math.cos(a) * r, y: y + Math.sin(a) * r,
        vx: Math.cos(a) * (40 + Math.random() * 220), vy: Math.sin(a) * (40 + Math.random() * 220),
        t: 1, lado: 1.5 + Math.random() * 3, col: colores[(Math.random() * colores.length) | 0],
      });
    }
    c.clearRect(0, 0, W, H);
    for (let k = chispas.length - 1; k >= 0; k--) {
      const p = chispas[k];
      p.t -= dt * 1.7;
      if (p.t <= 0) { chispas.splice(k, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      c.fillStyle = `rgba(${p.col},${p.t * .22})`;
      c.fillRect(p.x - p.lado * 1.5, p.y - p.lado * 1.5, p.lado * 3, p.lado * 3);
      c.fillStyle = `rgba(${p.col},${p.t})`;
      c.fillRect(p.x - p.lado / 2, p.y - p.lado / 2, p.lado, p.lado);
    }
    if (ahora - inicio < DURA + 450) requestAnimationFrame(cuadro); else acabar();
  };
  requestAnimationFrame(cuadro);
  setTimeout(acabar, DURA + 900);   // por si la pestaña está en segundo plano
}

intro.addEventListener("click", (e) => {
  if (e.target.closest("#entrar, #saltar")) return salir();
  if (actual < lineas.length - 1) linea(actual + 1);
});
addEventListener("keydown", (e) => {
  if (abierto) {
    if (e.key === "Escape") cerrarVisor();
    if (e.key === "ArrowRight") paso(1);
    if (e.key === "ArrowLeft") paso(-1);
  } else if (!intro.hidden && e.key === "Escape") salir();
});

pintar();
/* con enlace directo (…/#fotografia) se entra sin intro */
if (location.hash) {
  intro.hidden = true;
} else {
  document.body.classList.add("en-intro");
  const img = $("#introFoto");
  (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => linea(0));
}
$("#entrar").addEventListener("focus", () => linea(lineas.length - 1));
