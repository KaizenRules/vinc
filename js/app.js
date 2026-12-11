/* =========================================================
   Interfaz: entrada, selector digital/político, estaciones por pasos
   (cada gesto de scroll = una estación completa), línea del día,
   panel de trabajos y visor.
   ========================================================= */
import { MODOS, PLANES, WHATSAPP, EXPERIENCIA } from "./datos.js?v=8.3";
import { SERIES } from "./fotos.js?v=8.3";
import { Escena } from "./escena.js?v=8.3";
import { Planos } from "./planos.js?v=8.3";
import { Aurora } from "./aurora.js?v=8.3";

const $ = (s) => document.querySelector(s);
/* posición del puntero para el brillo del borde de los vidrios (CSS --mx/--my) */
addEventListener("pointermove", (e) => { const r = document.documentElement.style; r.setProperty("--mx", e.clientX + "px"); r.setProperty("--my", e.clientY + "px"); }, { passive: true });
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
let modoClave = "digital", indice = 0, bloqueado = false, iniciado = false, pendiente = null, destino = 0;
const base = () => (bloqueado ? (pendiente ?? destino) : indice);
const modo = () => MODOS[modoClave];
const est = () => modo().estaciones[indice];

/* ---------- escena 3D ---------- */
const escena = new Escena($("#lienzo"), (obra) => abrirVisor(obra));
window.kzEscena = escena; // solo para pruebas desde la consola
const planos = new Planos($("#planos"));
const aurora = new Aurora($("#aurora"));
/* La escena 3D y los planos de imagen siempre se mueven juntos. */
function irEscena(e, m, instantaneo) {
  escena.irA(e, m, instantaneo); planos.irA(e, instantaneo);
  planos.precargar(m.estaciones[m.estaciones.indexOf(e) + 1]);
}
const pct = $("#cargaPct");
escena.cargar((p) => { pct.textContent = Math.min(100, Math.round(p * 100)) + "%"; })
  .then(() => { irEscena(est(), modo(), true); empezarIntro(); })
  .catch((err) => { console.error(err); pct.textContent = "sin 3D"; empezarIntro(); });

/* ---------- intro: el mensaje del portafolio, frase a frase ---------- */
const intro = $("#intro"), lineas = [...intro.querySelectorAll(".intro__linea")];
const TIEMPOS = [3200, 1800, 3800, 3000];
let introI = -1, introT = null, introFin = false;
function empezarIntro() {
  $("#entrada").classList.add("cargada");
  if (reducido) { terminarIntro(); return; }
  introT = setTimeout(siguienteIntro, 700);
}
function siguienteIntro() {
  if (introFin) return;
  clearTimeout(introT); introI++;
  if (introI >= lineas.length) { terminarIntro(); return; }
  lineas.forEach((l, k) => { l.classList.toggle("ver", k === introI); l.classList.toggle("fue", k < introI); });
  intro.style.setProperty("--n", (introI + 1) / lineas.length);
  aurora.pulso(1);
  introT = setTimeout(siguienteIntro, TIEMPOS[introI]);
}
function terminarIntro() {
  if (introFin) return;
  introFin = true; clearTimeout(introT);
  $("#entrada").classList.add("cargada", "lista");
  aurora.pulso(1);
}
const enIntro = () => !introFin && $("#entrada").classList.contains("cargada");
$("#saltarIntro").addEventListener("click", (e) => { e.stopPropagation(); terminarIntro(); });
$("#entrada").addEventListener("click", (e) => { if (enIntro() && !e.target.closest("button")) siguienteIntro(); });
let tapadoDesde = 0;
(function bucle(t) {
  // con un plano a la vista el 3D queda oculto: se deja de dibujar tras el fundido (ahorra batería)
  if (!planos.activo) tapadoDesde = 0; else if (!tapadoDesde) tapadoDesde = t || 1;
  if (!tapadoDesde || t - tapadoDesde < 1300) escena.render();
  requestAnimationFrame(bucle);
})(0);

/* ---------- pintar estación ---------- */
const enlaceWhats = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
function extraHTML(e) {
  if (e.cifras) return `<dl class="cifras">${e.cifras.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl>`;
  if (e.campanas) return `<ul class="campanas">${e.campanas.map(([n, lugar, res, rol, url]) => `<li><b>${url ? `<a href="${url}" target="_blank" rel="noopener" title="Ver el reel en Facebook">${n} <i>▶ Ver reel</i></a>` : n}</b><span class="res ${res.startsWith("Ganador") ? "" : res.startsWith("Adelante") ? "res--vivo" : "res--casi"}">${res}</span><span>${lugar} · ${rol}</span></li>`).join("")}</ul>`;
  if (e.tarifas) return `<div class="planes">${PLANES.map(([n, p, l]) => `<article><h4>${n}</h4><p><small>S/</small>${p}<small>/mes</small></p><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul></article>`).join("")}</div><p class="resultado">O <b>S/ 590 + 10 % del crecimiento</b> de tus ventas: si no creces, no hay comisión.</p>`;
  return "";
}
const num = (i) => String(i + 1).padStart(2, "0");
/* título: cada palabra entra desde una máscara; la última, en cursiva serif */
function tituloHTML(t) {
  const p = t.split(" ");
  return p.map((w, i) => `<span class="pal"><span style="--i:${i}">${i === p.length - 1 && p.length > 1 ? `<em>${w}</em>` : w}</span></span>`).join(" ");
}
function pintarMetodo() {
  const caja = $("#metodo"), m = modo(), e = est();
  if (caja.dataset.modo !== modoClave) {
    caja.dataset.modo = modoClave;
    caja.innerHTML = `<p class="metodo__tit"><span>Método de trabajo</span><b></b></p><ol>${m.metodo.map((x) => `<li><i></i><span>${x}</span></li>`).join("")}</ol>`;
  }
  caja.querySelector("b").textContent = `Paso ${e.paso + 1} de ${m.metodo.length} · ${m.metodo[e.paso]}`;
  caja.querySelector("ol").style.setProperty("--p", e.paso / (m.metodo.length - 1));
  caja.querySelectorAll("li").forEach((li, i) => { li.classList.toggle("hecho", i < e.paso); li.classList.toggle("actual", i === e.paso); });
}
function pintar() {
  const e = est(), m = modo();
  $("#eHora").textContent = num(indice); $("#eSub").textContent = e.sub;
  $("#eTitulo").innerHTML = tituloHTML(e.titulo); $("#eTitulo").setAttribute("aria-label", e.titulo);
  $("#eTexto").textContent = e.texto;
  const extra = extraHTML(e); $("#eExtra").innerHTML = extra; $("#eTags").hidden = !!extra;
  $("#eTags").innerHTML = e.tags.map((t) => `<li>${t}</li>`).join("");
  $("#columna").classList.toggle("con-extra", !!extra);
  const conRecibe = !!(e.recibe && !extra);
  $("#eRecibe").hidden = !conRecibe; $("#eTags").classList.toggle("con-recibe", conRecibe);
  if (conRecibe) $("#eRecibeLista").innerHTML = e.recibe.map((t) => `<li>${t}</li>`).join("");
  pintarMetodo();
  $("#btnObras").hidden = !e.obras.length;
  const w = $("#btnWhats"); w.href = enlaceWhats(e.mensaje || `Hola Vinc, vi tu portafolio (${m.nombre})`);
  w.textContent = e.mensaje ? "Escríbeme por WhatsApp" : "WhatsApp";
  w.className = e.mensaje ? "boton boton--claro" : "boton boton--borde";
  $("#hudN").textContent = String(indice + 1).padStart(2, "0"); $("#hudT").textContent = String(m.estaciones.length).padStart(2, "0");
  $("#hudModo").textContent = m.nombre;
  $$linea();
}
function $$linea() {
  const ol = $("#linea"), m = modo();
  if (ol.dataset.modo !== modoClave) {
    ol.dataset.modo = modoClave;
    ol.innerHTML = m.estaciones.map((e, i) => `<li><button data-i="${i}" aria-label="${e.titulo}">${num(i)}</button></li>`).join("");
  }
  ol.querySelectorAll("button").forEach((b, i) => { b.classList.toggle("actual", i === indice); b.classList.toggle("hecha", i < indice); });
}

/* ---------- cambio de estación con transición completa ---------- */
function ir(nuevo, forzar = false) {
  const total = modo().estaciones.length;
  nuevo = Math.max(0, Math.min(total - 1, nuevo));
  if (bloqueado) { pendiente = nuevo; return; }
  if (nuevo === indice && !forzar) return;
  bloqueado = true; destino = nuevo;
  const dir = nuevo >= indice ? 1 : -1;
  document.body.dataset.dir = dir > 0 ? "adelante" : "atras";
  viaje(dir);
  const caja = $("#estacion");
  caja.classList.add("sale");
  cerrarObras();
  setTimeout(() => {
    indice = nuevo; pintar(); irEscena(est(), modo());
    caja.classList.remove("sale"); caja.classList.add("entra");
    requestAnimationFrame(() => requestAnimationFrame(() => caja.classList.remove("entra")));
    setTimeout(() => {
      bloqueado = false;
      if (pendiente !== null) { const p = pendiente; pendiente = null; ir(p); }
    }, reducido ? 50 : 700);
  }, reducido ? 0 : 420);
}
/* Transición: golpe de luz en la aurora y destello que cruza la pantalla. */
function viaje(dir) {
  if (reducido) return;
  aurora.pulso(dir);
  const d = $("#destello"); d.classList.remove("ver"); void d.offsetWidth; d.classList.add("ver");
}
function cambiarModo(clave) {
  if (clave === modoClave) return;
  modoClave = clave; document.body.dataset.modo = clave; aurora.colores();
  document.querySelectorAll(".selector button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.modo === clave)));
  indice = Math.min(indice, modo().estaciones.length - 1);
  ir(indice, true);
}

/* ---------- entrada ---------- */
document.querySelectorAll("[data-elegir]").forEach((b) => b.addEventListener("click", () => {
  modoClave = b.dataset.elegir; document.body.dataset.modo = modoClave; aurora.colores();
  document.querySelectorAll(".selector button").forEach((x) => x.setAttribute("aria-selected", String(x.dataset.modo === modoClave)));
  indice = 0; pintar(); irEscena(est(), modo());
  $("#entrada").classList.add("fuera"); document.body.classList.add("iniciado"); iniciado = true;
}));
$("#irInicio").addEventListener("click", (e) => { e.preventDefault(); ir(0); });
document.querySelectorAll(".selector button").forEach((b) => b.addEventListener("click", () => cambiarModo(b.dataset.modo)));
$("#linea").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ir(+b.dataset.i); });

/* ---------- gestos: rueda, toque y teclado (un gesto = una estación) ---------- */
let acumulado = 0, ultimoGesto = 0;
addEventListener("wheel", (e) => {
  if (!iniciado || visorAbierto() || expAbierta() || fotoAbierta() || e.target.closest(".obras__grilla, .planes")) return;
  e.preventDefault();
  const ahora = performance.now();
  if (ahora - ultimoGesto > 260) acumulado = 0;
  ultimoGesto = ahora; acumulado += e.deltaY;
  if (Math.abs(acumulado) > 60) { ir(base() + Math.sign(acumulado)); acumulado = 0; }
}, { passive: false });
let toqueY = null, toqueX = null;
addEventListener("touchstart", (e) => { if (e.target.closest(".obras__grilla, .planes")) { toqueY = null; return; } toqueY = e.touches[0].clientY; toqueX = e.touches[0].clientX; }, { passive: true });
addEventListener("touchend", (e) => {
  if (toqueY === null || !iniciado || visorAbierto() || expAbierta() || fotoAbierta()) return;
  const dy = toqueY - e.changedTouches[0].clientY, dx = toqueX - e.changedTouches[0].clientX;
  if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx)) ir(base() + Math.sign(dy));
  toqueY = null;
});
addEventListener("keydown", (e) => {
  if (enIntro()) { if (e.key === "Escape") terminarIntro(); else if ([" ", "Enter", "ArrowRight", "ArrowDown"].includes(e.key)) { e.preventDefault(); siguienteIntro(); } return; }
  if (e.key === "Escape") { if (visorAbierto()) cerrarVisor(); else { cerrarObras(); cerrarExp(); cerrarFoto(); } return; }
  if (visorAbierto()) { if (e.key === "ArrowRight") moverVisor(1); if (e.key === "ArrowLeft") moverVisor(-1); e.preventDefault(); return; }
  if (expAbierta() || fotoAbierta() || !iniciado || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
  if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); ir(base() + 1); }
  if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); ir(base() - 1); }
});

/* ---------- trabajos y visor ---------- */
const panel = $("#obras");
$("#btnObras").addEventListener("click", () => {
  const e = est();
  $("#obrasHora").textContent = e.sub; $("#obrasTitulo").textContent = e.titulo;
  $("#obrasGrilla").innerHTML = e.obras.length
    ? e.obras.map((o, i) => `<button class="obra" data-i="${i}"><img src="${o.img}" alt="${o.titulo}"><figcaption><span>${o.cat}</span><b>${o.titulo}</b></figcaption></button>`).join("")
    : `<p class="obras__vacio">Material en preparación.</p>`;
  panel.classList.add("abierta"); panel.setAttribute("aria-hidden", "false");
});
$("#obrasGrilla").addEventListener("click", (ev) => { const b = ev.target.closest(".obra"); if (b) abrirVisor(est().obras[+b.dataset.i]); });
function cerrarObras() { panel.classList.remove("abierta"); panel.setAttribute("aria-hidden", "true"); }
$("#cerrarObras").addEventListener("click", cerrarObras);
const visor = $("#visor");
let visorLista = [], visorI = 0;
function mostrarVisor() {
  const o = visorLista[visorI], img = $("#visorImg");
  img.classList.remove("listo"); img.onload = () => img.classList.add("listo");
  img.src = o.img; img.alt = o.titulo; $("#visorTxt").textContent = `${o.titulo} · ${o.cat}`;
  $("#visorN").textContent = visorLista.length > 1 ? `${String(visorI + 1).padStart(2, "0")} / ${String(visorLista.length).padStart(2, "0")}` : "";
  $("#visorAnt").hidden = $("#visorSig").hidden = visorLista.length < 2;
}
function abrirVisor(o, lista) {
  visorLista = lista || (est().obras.length ? est().obras : [o]);
  visorI = Math.max(0, visorLista.findIndex((x) => x.img === o.img));
  mostrarVisor(); visor.classList.add("abierto"); visor.setAttribute("aria-hidden", "false");
}
function moverVisor(d) { if (visorLista.length < 2) return; visorI = (visorI + d + visorLista.length) % visorLista.length; mostrarVisor(); }
function cerrarVisor() { if (document.fullscreenElement) document.exitFullscreen?.(); visor.classList.remove("abierto"); visor.setAttribute("aria-hidden", "true"); }
const visorAbierto = () => visor.classList.contains("abierto");
$("#cerrarVisor").addEventListener("click", cerrarVisor);
$("#visorAnt").addEventListener("click", () => moverVisor(-1));
$("#visorSig").addEventListener("click", () => moverVisor(1));
$("#visorFull").addEventListener("click", () => { document.fullscreenElement ? document.exitFullscreen() : visor.requestFullscreen?.().catch(() => {}); });
let visorX = null;
visor.addEventListener("touchstart", (e) => { visorX = e.touches[0].clientX; }, { passive: true });
visor.addEventListener("touchend", (e) => { if (visorX === null) return; const dx = e.changedTouches[0].clientX - visorX; if (Math.abs(dx) > 50) moverVisor(dx < 0 ? 1 : -1); visorX = null; });
visor.addEventListener("click", (e) => { if (e.target === visor) cerrarVisor(); });

/* ---------- experiencia profesional ---------- */
const exp = $("#exp");
const expAbierta = () => exp.classList.contains("abierta");
function tarjetasDocs(lista, grupo) {
  return `<div class="exp__docs">${lista.map((d, i) => `<button class="exp__doc" data-grupo="${grupo}" data-i="${i}" aria-label="Ver ${d.titulo}"><img src="${d.img}" alt="" loading="lazy"><span>${d.cat}</span></button>`).join("")}</div>`;
}
function pintarExp() {
  const X = EXPERIENCIA;
  $("#expContenido").innerHTML = `
    <header class="exp__cab">
      <img class="exp__foto" src="${X.foto}" alt="Vincent Vergara">
      <div>
        <p class="etiqueta">Experiencia profesional</p>
        <h2 id="expTitulo">${X.nombre}</h2>
        <p class="exp__rol">${X.rol}</p>
        <p class="exp__bio">${X.bio}</p>
      </div>
    </header>
    <dl class="exp__cifras">${X.cifras.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl>

    <section class="exp__bloque">
      <p class="exp__num">01</p><h3>Sector privado <small>${X.privado.total}</small></h3>
      <ol class="exp__lista">${X.privado.empleos.map(([e, r, d]) => `<li><b>${e}</b><span>${r}</span><em>${d}</em></li>`).join("")}</ol>
      <p class="exp__sub">Certificados y constancias laborales · toca para ampliar</p>
      ${tarjetasDocs(X.privado.docs, "privado")}
    </section>

    <section class="exp__bloque">
      <p class="exp__num">02</p><h3>Sector público <small>${X.publico.total}</small></h3>
      <p class="exp__entidad">${X.publico.entidad}</p>
      <ol class="exp__lista">${X.publico.contratos.map(([c, r, d]) => `<li><b>${c}</b><span>${r}</span><em>${d}</em></li>`).join("")}</ol>
      <p class="exp__sub">Contratos y acreditaciones · toca para ampliar</p>
      ${tarjetasDocs(X.publico.docs, "publico")}
    </section>

    <section class="exp__bloque">
      <p class="exp__num">03</p><h3>Premios, reconocimientos y resoluciones</h3>
      <ol class="exp__premios">${X.premios.map(([t, n, q, a]) => `<li><span class="exp__tipo">${t}</span><b>${n}</b><span>${q}</span><em>${a}</em></li>`).join("")}</ol>
      ${tarjetasDocs(X.premiosImg, "premios")}
    </section>

    <section class="exp__bloque exp__bloque--dos">
      <div><p class="exp__num">04</p><h3>Formación</h3>
        <ol class="exp__lista exp__lista--corta">${X.educacion.map(([c, i, a]) => `<li><b>${c}</b><span>${i}</span><em>${a}</em></li>`).join("")}</ol>
        <h3 class="exp__h3b">Idiomas</h3>
        <ol class="exp__lista exp__lista--corta">${X.idiomas.map(([l, n]) => `<li><b>${l}</b><em>${n}</em></li>`).join("")}</ol>
      </div>
      <div><p class="exp__num">05</p><h3>Especialidades</h3>
        <ul class="exp__esp">${X.especialidades.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("")}</ul>
        <h3 class="exp__h3b">Herramientas</h3>
        <ul class="exp__barras">${X.herramientas.map(([h, v]) => `<li><span>${h}</span><i style="--v:${v}%"></i></li>`).join("")}</ul>
      </div>
    </section>

    <footer class="exp__pie">
      <a class="boton boton--claro" href="${X.drive}" target="_blank" rel="noopener">Ver documentación completa <i>↗</i></a>
      <a class="boton boton--borde" href="${enlaceWhats("Hola Vinc, vi tu experiencia profesional y quiero trabajar contigo")}" target="_blank" rel="noopener">Escríbeme por WhatsApp</a>
    </footer>`;
}
pintarExp();
const gruposDocs = { privado: EXPERIENCIA.privado.docs, publico: EXPERIENCIA.publico.docs, premios: EXPERIENCIA.premiosImg };
$("#expContenido").addEventListener("click", (e) => { const b = e.target.closest(".exp__doc"); if (b) { const l = gruposDocs[b.dataset.grupo]; abrirVisor(l[+b.dataset.i], l); } });
function abrirExp() { cerrarObras(); exp.classList.add("abierta"); exp.setAttribute("aria-hidden", "false"); $("#expScroll").scrollTop = 0; $("#cerrarExp").focus({ preventScroll: true }); }
function cerrarExp() { if (!expAbierta()) return; exp.classList.remove("abierta"); exp.setAttribute("aria-hidden", "true"); $("#btnExp").focus({ preventScroll: true }); }
$("#btnExp").addEventListener("click", abrirExp);
$("#cerrarExp").addEventListener("click", cerrarExp);

pintar();
/* ---------- fotografía: series reales, sin recortes ---------- */
const galeria = $("#galeria");
const fotoAbierta = () => galeria.classList.contains("abierta");
const listaSerie = (s) => s.fotos.map(([f]) => ({ img: `assets/fotos/${f}.webp`, titulo: s.titulo, cat: s.cat }));
/* portada de cada serie para el carrusel: foto y punto de encuadre */
const PORTADAS = { luces: ["luces-01", "30% 50%"], transito: ["transito-01", "45% 40%"], santiago: ["santiago-02", "50% 40%"], cajas: ["cajas-02", "50% 40%"], roque: ["roque-01", "50% 50%"], malessa: ["malessa-05", "55% 50%"], uncp: ["uncp-01", "70% 55%"] };
$("#fotoContenido").innerHTML = `
  <header class="gal__cab"><p class="gal__nombre">Vincent Vergara</p>
    <nav class="gal__indice" aria-label="Series">${SERIES.map((s) => `<button data-ir="${s.clave}">${s.titulo}</button>`).join("")}</nav></header>
  <h2 class="gal__titular">Fotografía de fiestas, retratos y noche en los Andes del Perú</h2>
  <div class="gal__carrusel" id="galCarrusel">${SERIES.map((s, k) => { const [f, pos] = PORTADAS[s.clave]; return `<button class="gal__tarjeta" data-serie="${s.clave}" aria-label="Ver la serie ${s.titulo}"><img src="assets/fotos/${f}.webp" alt="" style="object-position:${pos}"${k > 1 ? ' loading="lazy"' : ""}><span class="gal__pie"><b>${s.titulo}</b><span>${s.cat}</span><span class="gal__tags"><i>${s.fotos.length} fotos</i><i>Ver serie</i></span></span></button>`; }).join("")}</div>
  <div class="gal__flechas"><button data-mover="-1" aria-label="Serie anterior">‹</button><button data-mover="1" aria-label="Serie siguiente">›</button></div>
  ${SERIES.map((s) => `<section class="serie" id="serie-${s.clave}"><header><h3>${s.titulo}</h3><span>${s.cat} · ${s.fotos.length} fotos</span></header>
    <div class="serie__filas">${s.fotos.map(([f, w, h], i) => `<button class="serie__foto" style="--r:${(w / h).toFixed(3)}" data-serie="${s.clave}" data-i="${i}" aria-label="Ver foto ${i + 1} de ${s.titulo}"><img src="assets/fotos/${f}-m.webp" alt="" loading="lazy" width="${w}" height="${h}"></button>`).join("")}</div></section>`).join("")}`;
$("#fotoContenido").addEventListener("click", (e) => {
  const ir = e.target.closest("[data-ir]");
  if (ir) { $(`#serie-${ir.dataset.ir}`).scrollIntoView({ behavior: reducido ? "auto" : "smooth" }); return; }
  const flecha = e.target.closest("[data-mover]");
  if (flecha) { const c = $("#galCarrusel"); c.scrollBy({ left: +flecha.dataset.mover * (c.firstElementChild.offsetWidth + 40), behavior: reducido ? "auto" : "smooth" }); return; }
  const tarjeta = e.target.closest(".gal__tarjeta");
  if (tarjeta) { const l = listaSerie(SERIES.find((s) => s.clave === tarjeta.dataset.serie)); abrirVisor(l[0], l); return; }
  const b = e.target.closest(".serie__foto");
  if (b) { const l = listaSerie(SERIES.find((s) => s.clave === b.dataset.serie)); abrirVisor(l[+b.dataset.i], l); }
});
function cerrarFoto() { if (!fotoAbierta()) return; galeria.classList.remove("abierta"); galeria.setAttribute("aria-hidden", "true"); $("#btnFoto").focus({ preventScroll: true }); }
$("#btnFoto").addEventListener("click", () => { cerrarObras(); cerrarExp(); galeria.classList.add("abierta"); galeria.setAttribute("aria-hidden", "false"); $("#fotoScroll").scrollTop = 0; $("#cerrarFoto").focus({ preventScroll: true }); });
$("#cerrarFoto").addEventListener("click", cerrarFoto);

// atajo de pruebas en consola: kzEstacion("politico", 4)
window.kzEstacion = (m, i) => { terminarIntro(); $("#entrada").classList.add("fuera"); document.body.classList.add("iniciado"); iniciado = true; if (m !== modoClave) { modoClave = m; document.body.dataset.modo = m; aurora.colores(); } document.querySelectorAll(".selector button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.modo === m))); indice = i; pintar(); irEscena(est(), modo(), true); };
