/* Vinc × Kaizen — intro, menú, vistas y visor (v9). Sin librerías. */
import { MODOS, PLANES, EXPERIENCIA as X, WHATSAPP } from "./datos.js?v=12.1";
import { SERIES } from "./fotos.js?v=13.3";
import { PIEZAS, SERIES_NUEVAS } from "./trabajos-img.js?v=13.4";
import { PROYECTOS, CINTA, EQUIPO, CORREO, REDES } from "./obras.js?v=14.0";
import { VIDEOS } from "./videos.js?v=12.1";
import { CARRETES } from "./carretes.js?v=12.1";
import { CASOS, PLAN, RECIBE } from "./politica.js?v=14.0";
import { MATERIAL } from "./politica-img.js?v=12.1";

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

/* ---------- visor de videos: escena a la medida del video y lista al costado ---------- */
let cines = [];
const rutaVideo = (n, ext) => `assets/carretes/${n}.${ext}?v=12.1`;

/* elementos: {tipo: "mp4"|"fb"|"tt"|"fuera", titulo, mini, vertical, n, url, id} */
const delCarrete = (id) => (CARRETES[id] || []).map(([n, titulo, vertical]) => ({ tipo: "mp4", n, titulo, vertical, mini: rutaVideo(n, "jpg") }));

const marcoFb = (url) => `<div class="marco" data-fb="${url}"><a href="${url}" target="_blank" rel="noopener">Abrir en Facebook ↗</a></div>`;

function escena(x, titulo) {
  if (x.tipo === "mp4") return `
    ${x.vertical ? "" : `<img class="cine__fondo" src="${x.mini}" alt="">`}
    <video src="${rutaVideo(x.n, "mp4")}" poster="${x.mini}" controls playsinline preload="none" aria-label="${titulo}: ${x.titulo}"></video>`;
  if (x.tipo === "fb") return marcoFb(x.url);
  if (x.tipo === "tt") return `<iframe src="https://www.tiktok.com/player/v1/${x.id}?rel=0" title="${titulo}: ${x.titulo}" allow="fullscreen; encrypted-media; picture-in-picture" loading="lazy"></iframe>`;
  return `<a class="cine__fuera" href="${x.url}" target="_blank" rel="noopener"><img src="${x.mini}" alt="${x.titulo}"><span>Ver en TikTok ↗</span></a>`;
}

function cine(items, titulo) {
  if (!items.length) return "";
  const c = cines.push({ items, titulo }) - 1;
  return `
    <div class="cine cine--${items[0].vertical ? "v" : "h"}${items.length > 1 ? "" : " cine--solo"}" data-cine="${c}">
      <div class="cine__escena">${escena(items[0], titulo)}</div>
      ${items.length > 1 ? `<div class="cine__lista">${items.map((x, i) => `
        <button data-clip="${i}" aria-current="${i === 0}">
          ${x.mini ? `<img src="${x.mini}" alt="" loading="lazy">` : `<i>▶</i>`}<span>${x.titulo}</span>
        </button>`).join("")}</div>` : ""}
    </div>`;
}

function verClip(boton) {
  const caja = boton.closest(".cine");
  const { items, titulo } = cines[Number(caja.dataset.cine)];
  const x = items[Number(boton.dataset.clip)];
  caja.classList.toggle("cine--v", x.vertical);
  caja.classList.toggle("cine--h", !x.vertical);
  const donde = $(".cine__escena", caja);
  donde.innerHTML = escena(x, titulo);
  activarReels(donde);
  $("video", donde)?.play().catch(() => {});
  $$("[data-clip]", caja).forEach((b) => b.setAttribute("aria-current", String(b === boton)));
}

/* reels de Facebook: el marco se crea cuando la persona llega a verlo, al ancho real */
let vigiaReels = null;
function activarReels(raiz) {
  vigiaReels ||= new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting || target.querySelector("iframe")) return;
    vigiaReels.unobserve(target);
    const ancho = Math.round(target.clientWidth) || 320;
    const f = document.createElement("iframe");
    f.src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(target.dataset.fb)}&show_text=false&width=${ancho}&height=${Math.round(ancho * 16 / 9)}`;
    f.title = "Reel de Facebook";
    f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    target.append(f);
  }), { rootMargin: "300px" });
  $$("[data-fb]", raiz).forEach((m) => vigiaReels.observe(m));
}

/* pestañas: [[nombre, contenido]]; las vacías no aparecen */
let nPestanas = 0;
function pestanas(lista) {
  const hay = lista.filter(([, html]) => html);
  if (!hay.length) return "";
  if (hay.length === 1) return hay[0][1];   // una sola cosa no necesita pestañas
  const k = nPestanas++;
  return `
    <div class="pestanas">
      <div class="pestanas__botones" role="tablist">${hay.map(([nombre], i) => `<button role="tab" id="t${k}-${i}" aria-controls="p${k}-${i}" aria-selected="${i === 0}">${nombre}</button>`).join("")}</div>
      ${hay.map(([, html], i) => `<div role="tabpanel" id="p${k}-${i}" aria-labelledby="t${k}-${i}"${i ? " hidden" : ""}>${html}</div>`).join("")}
    </div>`;
}

/* imágenes que se amplían (flyers, piezas, fotos de campaña) */
function laminas(nombres, base, titulo, clase = "") {
  if (!nombres?.length) return "";
  const g = grupo(nombres.map((n) => ({ src: `${base}${n}.webp`, mini: `${base}${n}-m.webp`, titulo })));
  return `<div class="laminas ${clase}">${nombres.map((n, i) => `
    <button data-g="${g}" data-i="${i}" aria-label="Ampliar ${titulo}, imagen ${i + 1}"><img src="${base}${n}-m.webp" alt="" loading="lazy"></button>`).join("")}</div>`;
}

/* ---------- Digital ---------- */
function pantalla(p) {
  const v = VIDEOS[p.id];
  if (!v) return "";
  const src = `assets/videos/${p.id}.mp4?v=12.1`, poster = `assets/videos/${p.id}.webp?v=12.1`;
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

/* los tres posgrados comparten formato: videos y flyers */
function obra(p) {
  const videos = [...delCarrete(p.id), ...(p.reels || [])];
  if (p.posgrado) return pestanas([
    ["Videos", cine(videos, p.titulo)],
    ["Flyers", laminas((PIEZAS[p.id] || []).map(([n]) => n), "assets/trabajos/", p.titulo, "laminas--enteras")],
  ]);
  return cine(videos, p.titulo) || pantalla(p);
}

function proyecto(p) {
  return `
  <article class="bloque proyecto vidrio" id="p-${p.id}">
    <div class="proyecto__info">
      <img class="proyecto__logo" src="assets/logos/${p.id}.webp" alt="Logotipo de ${p.titulo}" loading="lazy">
      <h2>${p.titulo}</h2>
      <p class="proyecto__meta">${[p.cliente, p.cuando].filter(Boolean).join(" · ")}</p>
      <p class="proyecto__texto">${p.texto}</p>
      ${p.posgrado ? `<ul class="hice"><li>Videos de campaña</li><li>Flyers y piezas gráficas</li><li>Campaña de marketing digital</li></ul>` : ""}
      ${p.resultado ? `<p class="proyecto__resultado">${p.resultado}</p>` : ""}
      ${p.enlaces ? `<p class="proyecto__enlaces">${p.enlaces.map(([t, u]) => `<a class="boton" href="${u}" target="_blank" rel="noopener">${t}</a>`).join("")}</p>` : ""}
    </div>
    <div class="proyecto__obra">${obra(p)}</div>
  </article>`;
}

function digital() {
  const cinta = CINTA.map((t) => `<span>${t}</span>`).join("");
  return `
    ${portada("Marcas que se ven nítidas.", "ideas que no pasan de largo", "Soy Vincent Vergara. Hago marketing digital, diseño y video para universidades, clínicas y negocios que quieren que los miren.")}
    <div class="cinta vidrio" aria-label="Resultados"><div class="cinta__tira">${cinta}${cinta.replace(/<span>/g, '<span aria-hidden="true">')}</div></div>
    ${PROYECTOS.filter((p) => CARRETES[p.id] || VIDEOS[p.id] || p.reels).map(proyecto).join("")}
    ${cierre("Hagamos que tu marca se vea.", "Hola Vinc, vi tu portafolio y quiero hacer crecer mi marca")}`;
}

/* ---------- Político ---------- */
const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const pct = (n) => `${n.toLocaleString("es-ES", { maximumFractionDigits: 1 })}\u00a0%`;
const sello = (c, etiqueta = "p") => `<${etiqueta} class="sello${c.resultado === "Ganador" ? "" : " sello--plata"}">${c.resultado}</${etiqueta}>`;

const onpe = (c, clase = "") => `<a class="boton boton--onpe ${clase}" href="${c.res.onpe}" target="_blank" rel="noopener">Verificar en la ONPE ↗</a>`;
const retrato = (c) => `assets/politica/retrato-${c.id}.webp`;
const dos = (n) => `${n.toLocaleString("es-ES", { minimumFractionDigits: 2 })}\u00a0%`;

function resultados(c) {
  const r = c.res, gano = c.resultado === "Ganador";
  const barra = (quien, valor, clase) => `
    <li class="${clase}"><span>${quien}</span><b>${dos(valor)}</b><i style="--v:${(valor / Math.max(r.pct, r.rival) * 100).toFixed(1)}%"></i></li>`;
  const yo = barra(`${c.nombre} <small>${r.partido}</small>`, r.pct, "yo-barra");
  const el = barra(`${gano ? "Segundo" : "Primer"} lugar <small>${r.otro}</small>`, r.rival, "");
  return `
    <div class="res">
      <div class="res__dona" style="--v:${r.pct}"><p><b>${pct(r.pct)}</b><span>de los votos válidos</span></p></div>
      <div class="res__detalle">
        <ul class="res__cifras">
          <li><b>${miles(r.votos)}</b><span>votos</span></li>
          <li><b>${r.ventaja ? "+" + miles(r.ventaja) : r.diferencia}</b><span>${r.ventaja ? "votos de ventaja" : "votos de diferencia"}</span></li>
        </ul>
        <ul class="res__barras">${gano ? yo + el : el + yo}</ul>
      </div>
      <div class="res__acta">
        <p>Compruébalo en la web oficial eligiendo:</p>
        <ol class="res__ruta">${r.ruta.map((x) => `<li>${x}</li>`).join("")}</ol>
        ${onpe(c)}
        <p class="res__nota">${r.nota}</p>
      </div>
    </div>`;
}

function caso(c) {
  const m = MATERIAL[c.id] || {};
  return `
    <article class="bloque caso vidrio" id="c-${c.id}">
      <header class="caso__cabeza">
        <img class="caso__foto" src="${retrato(c)}" alt="${c.nombre}" loading="lazy">
        <div>
          ${sello(c)}
          <h2>${c.nombre}</h2>
          <p class="caso__cargo">${c.cargo}</p>
          <p class="caso__rol">Mi cargo: <strong>${c.rol}</strong></p>
          ${c.hice ? `<ul class="hice hice--filas">${c.hice.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
        </div>
        <div class="caso__cifra">
          <p><b>${miles(c.res.votos)}</b><span>votos · ${pct(c.res.pct)}</span></p>
          ${onpe(c)}
        </div>
      </header>
      ${pestanas([
        ["Reels", `<div class="reels">${c.reels.map(marcoFb).join("")}</div>`],
        ["Fotografías", laminas(m.fotos, "assets/politica/", c.nombre, "collage")],
        ["Resultados", resultados(c)],
      ])}
    </article>`;
}

const ICONOS = {
  brujula: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  camara: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  agenda: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  persona: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  diana: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  lente: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M21 12h-5M12 21v-5M3 12h5"/>',
  sonido: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  luz: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10.5c-.7.7-1 1.4-1 2.5H9c0-1.1-.3-1.8-1-2.5A6 6 0 0 1 12 3z"/>',
  laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18"/>',
};
const icono = (n) => `<svg class="icono" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[n]}</svg>`;
const ficha = `<a class="boton boton--acento" href="assets/ficha-tecnica-equipos.pdf" target="_blank" rel="noopener">Ver la ficha técnica de equipos (PDF)</a>`;
const DIAS = [7, 7, 21, 10];   // duración de cada fase del plan

function politico() {
  const metodo = MODOS.politico.estaciones.filter((e) => e.recibe).slice(0, 4);
  const msj = "Hola Vinc, vi tu portafolio político y quiero recibir tu propuesta de campaña";
  const pedir = `<a class="boton boton--ws" href="${ws(msj)}" target="_blank" rel="noopener">Pedir la propuesta en PDF</a>`;
  const portadaVideo = matchMedia("(max-width: 820px)").matches ? "portada-v" : "portada";
  return `
    <header class="bloque heroe">
      <div class="pantalla heroe__fondo"><video src="${rutaVideo(portadaVideo, "mp4")}" poster="${rutaVideo(portadaVideo, "jpg")}" muted loop playsinline preload="metadata" aria-hidden="true"></video></div>
      <div>
        <p class="heroe__sello">Dirección de marketing político</p>
        <h1>Tu campaña, dirigida y grabada para ganar.</h1>
        <p class="heroe__bajada">Cuatro de las cinco campañas en las que trabajé en 2026 terminaron en victoria.</p>
        <p class="heroe__botones">${pedir}<button class="boton" data-ir="marcador">Ver los resultados</button></p>
      </div>
      <ul class="heroe__cifras">
        <li><b>4 de 5</b><span>campañas ganadas</span></li>
        <li><b>1</b><span>Gobierno Regional: Junín</span></li>
        <li><b>3</b><span>alcaldías: Chupaca, San Agustín de Cajas y Marco</span></li>
      </ul>
    </header>
    <nav class="bloque marcador vidrio" id="marcador" aria-label="Campañas">${CASOS.map((c) => `
      <button data-ir="c-${c.id}">
        <img src="${retrato(c)}" alt="" loading="lazy">
        ${sello(c, "span")}
        <strong>${c.nombre}</strong>
        <small>${c.cargo}</small>
        <b>${pct(c.res.pct)}</b>
      </button>`).join("")}</nav>
    ${CASOS.map(caso).join("")}
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Lo que recibe tu campaña</h2>
      <ul class="recibe">${RECIBE.map(([t, d], i) => `<li>${icono(["brujula", "camara", "reloj", "agenda", "persona", "diana"][i])}<h3>${t}</h3><p>${d}</p></li>`).join("")}</ul>
    </section>
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Cómo se arma una campaña</h2>
      <ol class="metodo">${metodo.map((e, i) => `
        <li><span class="metodo__n">${i + 1}</span><h3>${e.titulo}</h3><p class="metodo__sub">${e.sub}</p><p>${e.texto}</p>
          <ul>${e.recibe.map((x) => `<li>${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </section>
    <section class="bloque plan45" id="plan">
      <div class="plan45__cabeza">
        <p class="plan45__cifra"><b>45</b><span>días</span></p>
        <div><h2>Plan de campaña</h2><p>Dirección de marketing, cobertura completa y mis propios equipos.</p></div>
        ${pedir}
      </div>
      <ol class="plan45__fases">${PLAN.map(([cuando, titulo, items], i) => `
        <li style="--d:${DIAS[i]}"><i></i><p class="plan45__cuando">${cuando}</p><h3>${titulo}</h3><ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </section>
    <section class="bloque vidrio">
      <h2 class="titulo-seccion">Los equipos que llevo</h2>
      <ul class="recibe equipos">${EQUIPO.map(([t, l], i) => `<li>${icono(["camara", "lente", "sonido", "luz", "laptop"][i])}<h3>${t}</h3><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul></li>`).join("")}</ul>
      <p class="equipos__boton">${ficha}</p>
    </section>
    ${cierre("¿Postulas o asesoras a un candidato?", msj)}`;
}

/* ---------- Fotografía: álbumes en cuadros; al tocar uno se abre su carrete ---------- */
function fotografia() {
  const ORDEN = ["papillon", "dorian", "bareto", "conciertos", "cajas", "sicaya", "transito", "luces", "santiago", "roque", "malessa", "uncp"];
  const series = [
    ...SERIES_NUEVAS.map((s) => ({ ...s, base: "assets/trabajos/" })),
    ...SERIES.map((s) => ({ ...s, base: "assets/fotos/" })),
  ].sort((a, b) => ORDEN.indexOf(a.clave) - ORDEN.indexOf(b.clave));
  const cuadros = series.map((s) => {
    const g = grupo(s.fotos.map(([n]) => ({ src: `${s.base}${n}.webp`, mini: `${s.base}${n}-m.webp`, titulo: `${s.titulo} · ${s.cat}` })));
    return `
    <button class="album" data-g="${g}" data-i="0" aria-label="Abrir ${s.titulo}, ${s.fotos.length} fotos">
      <img src="${s.base}${s.fotos[0][0]}-m.webp" alt="" loading="lazy">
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
        <p class="mano">Vinc</p>
        <p class="bajada">${X.bio}</p>
        <p class="proyecto__enlaces">
          <a class="boton boton--acento" href="assets/cv-vincent-vergara.pdf" download>Descargar mi CV documentado (PDF)</a>
          <a class="boton" href="https://www.linkedin.com/in/vincentvy65/" target="_blank" rel="noopener">Mi LinkedIn ↗</a>
        </p>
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
      <p style="margin-top:var(--e-4)">${ficha}</p>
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

/* un solo video con sonido a la vez */
document.addEventListener("play", (e) => {
  if (!e.target.closest(".cine, .reels")) return;
  $$(".cine video, .reels video").forEach((v) => { if (v !== e.target) v.pause(); });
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
  cines = [];
  vigiaReels?.disconnect();
  vigiaReels = null;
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
  activarReels(hoja);
  activarDeslizar();
}
addEventListener("hashchange", () => { cerrarVisor(); pintar(); });
$$("[data-ws]").forEach((a) => (a.href = ws("Hola Vinc, vi tu portafolio y quiero conversar")));

hoja.addEventListener("click", (e) => {
  const clip = e.target.closest("[data-clip]");
  if (clip) return verClip(clip);
  const pestana = e.target.closest("[role=tab]");
  if (pestana) {
    const caja = pestana.closest(".pestanas");
    $$("[role=tab]", caja).forEach((t) => t.setAttribute("aria-selected", String(t === pestana)));
    $$("[role=tabpanel]", caja).forEach((p) => {
      p.hidden = p.id !== pestana.getAttribute("aria-controls");
      // al salir de una pestaña, sus videos y reels dejan de sonar
      if (p.hidden) { $$("video", p).forEach((v) => v.pause()); $$("iframe", p).forEach((f) => (f.src = f.src)); }
    });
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
