/* =========================================================
   Interfaz: entrada, selector digital/político, estaciones por pasos
   (cada gesto de scroll = una estación completa), línea del día,
   panel de trabajos y visor.
   ========================================================= */
import { MODOS, PLANES, WHATSAPP, EXPERIENCIA } from "./datos.js?v=5.8";
import { Escena } from "./escena.js?v=5.8";
import { Planos } from "./planos.js?v=5.8";

const $ = (s) => document.querySelector(s);
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
let modoClave = "digital", indice = 0, bloqueado = false, iniciado = false, pendiente = null, destino = 0;
const base = () => (bloqueado ? (pendiente ?? destino) : indice);
const modo = () => MODOS[modoClave];
const est = () => modo().estaciones[indice];

/* ---------- escena 3D ---------- */
const escena = new Escena($("#lienzo"), (obra) => abrirVisor(obra));
window.kzEscena = escena; // solo para pruebas desde la consola
const planos = new Planos($("#planos"));
/* La escena 3D y los planos de imagen siempre se mueven juntos. */
function irEscena(e, m, instantaneo) {
  escena.irA(e, m, instantaneo); planos.irA(e, instantaneo);
  planos.precargar(m.estaciones[m.estaciones.indexOf(e) + 1]);
}
const pct = $("#cargaPct");
escena.cargar((p) => { pct.textContent = Math.min(100, Math.round(p * 100)) + "%"; })
  .then(() => { $("#entrada").classList.add("lista"); irEscena(est(), modo(), true); })
  .catch((err) => { console.error(err); $("#entrada").classList.add("lista"); pct.textContent = "sin 3D"; });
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
function pintar() {
  const e = est(), m = modo();
  $("#eHora").textContent = e.hora; $("#eSub").textContent = e.sub;
  $("#eTitulo").textContent = e.titulo; $("#eTexto").textContent = e.texto;
  const extra = extraHTML(e); $("#eExtra").innerHTML = extra; $("#eTags").hidden = !!extra;
  $("#eTags").innerHTML = e.tags.map((t) => `<li>${t}</li>`).join("");
  $("#btnObras").hidden = !e.obras.length;
  const w = $("#btnWhats"); w.href = enlaceWhats(e.mensaje || `Hola Vinc, vi tu portafolio (${m.nombre})`);
  w.textContent = e.mensaje ? "Escríbeme por WhatsApp" : "WhatsApp";
  w.className = e.mensaje ? "boton boton--claro" : "boton boton--borde";
  $("#hudN").textContent = String(indice + 1).padStart(2, "0"); $("#hudT").textContent = String(m.estaciones.length).padStart(2, "0");
  $("#hudModo").textContent = m.nombre; $("#hudTc").textContent = e.hora + ":00";
  $$linea();
}
function $$linea() {
  const ol = $("#linea"), m = modo();
  if (ol.dataset.modo !== modoClave) {
    ol.dataset.modo = modoClave;
    ol.innerHTML = m.estaciones.map((e, i) => `<li><button data-i="${i}" aria-label="${e.hora} · ${e.titulo}">${e.hora}</button></li>`).join("");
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
    }, reducido ? 50 : 650);
  }, reducido ? 0 : 380);
}
function cambiarModo(clave) {
  if (clave === modoClave) return;
  modoClave = clave; document.body.dataset.modo = clave;
  document.querySelectorAll(".selector button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.modo === clave)));
  indice = Math.min(indice, modo().estaciones.length - 1);
  ir(indice, true);
}

/* ---------- entrada ---------- */
document.querySelectorAll("[data-elegir]").forEach((b) => b.addEventListener("click", () => {
  modoClave = b.dataset.elegir; document.body.dataset.modo = modoClave;
  document.querySelectorAll(".selector button").forEach((x) => x.setAttribute("aria-selected", String(x.dataset.modo === modoClave)));
  indice = 0; pintar(); irEscena(est(), modo());
  $("#entrada").classList.add("fuera"); iniciado = true;
}));
$("#irInicio").addEventListener("click", (e) => { e.preventDefault(); ir(0); });
document.querySelectorAll(".selector button").forEach((b) => b.addEventListener("click", () => cambiarModo(b.dataset.modo)));
$("#linea").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ir(+b.dataset.i); });

/* ---------- gestos: rueda, toque y teclado (un gesto = una estación) ---------- */
let acumulado = 0, ultimoGesto = 0;
addEventListener("wheel", (e) => {
  if (!iniciado || visorAbierto() || expAbierta() || e.target.closest(".obras__grilla, .planes")) return;
  e.preventDefault();
  const ahora = performance.now();
  if (ahora - ultimoGesto > 260) acumulado = 0;
  ultimoGesto = ahora; acumulado += e.deltaY;
  if (Math.abs(acumulado) > 60) { ir(base() + Math.sign(acumulado)); acumulado = 0; }
}, { passive: false });
let toqueY = null, toqueX = null;
addEventListener("touchstart", (e) => { if (e.target.closest(".obras__grilla, .planes")) { toqueY = null; return; } toqueY = e.touches[0].clientY; toqueX = e.touches[0].clientX; }, { passive: true });
addEventListener("touchend", (e) => {
  if (toqueY === null || !iniciado || visorAbierto() || expAbierta()) return;
  const dy = toqueY - e.changedTouches[0].clientY, dx = toqueX - e.changedTouches[0].clientX;
  if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx)) ir(base() + Math.sign(dy));
  toqueY = null;
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if (visorAbierto()) cerrarVisor(); else { cerrarObras(); cerrarExp(); } return; }
  if (visorAbierto()) { if (e.key === "ArrowRight") moverVisor(1); if (e.key === "ArrowLeft") moverVisor(-1); e.preventDefault(); return; }
  if (expAbierta() || !iniciado || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
  if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); ir(base() + 1); }
  if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); ir(base() - 1); }
});

/* ---------- trabajos y visor ---------- */
const panel = $("#obras");
$("#btnObras").addEventListener("click", () => {
  const e = est();
  $("#obrasHora").textContent = `${e.hora} · ${e.sub}`; $("#obrasTitulo").textContent = e.titulo;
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
// atajo de pruebas en consola: kzEstacion("politico", 4)
window.kzEstacion = (m, i) => { $("#entrada").classList.add("fuera"); iniciado = true; if (m !== modoClave) { modoClave = m; document.body.dataset.modo = m; } document.querySelectorAll(".selector button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.modo === m))); indice = i; pintar(); irEscena(est(), modo(), true); };
