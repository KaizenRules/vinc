/* =========================================================
   Planos: imágenes de Vinc animadas con profundidad («3D por capas»).
   Cada estación puede llevar en datos.js un `plano`:
     plano: { id: "09-estrategia", capas: ["fondo", "sujeto"], encuadre: ["68% 40%", "50% 18%"], video: "…mp4" }
   - id       → busca assets/planos/<id>-<capa>.webp (se crean con scripts/preparar_plano.py)
   - capas    → de atrás hacia delante: "fondo", "sujeto" (persona recortada)
                y "delante" (marco que revela: cerradura, rendija…). Por defecto fondo + sujeto
   - encuadre → object-position en escritorio y en móvil
   - subirMovil → opcional: desplaza la imagen hacia arriba en móvil (p. ej. "-24%")
   - video    → opcional: clip animado con IA; sustituye a las capas
   - foto     → true: foto real de Vincent (assets/fotos/<id>.webp), sin capas,
                sin filtros y sin grano; la palabra va delante
   - plana    → true: imagen entera de una sola capa (portada); se ve como una foto
   - palabra  → opcional: título gigante DETRÁS de Vinc, en dos partes
                (["estra", "tegia"]: la segunda va en cursiva). Rumbo editorial, D-009
   - palabraY → altura de la palabra en escritorio y en móvil (p. ej. ["8%", "14%"])
   - zoom     → opcional: encuadre más cerrado (1 = lejos, 1.3 = cerca)
   La cámara hace un travelling lento al entrar y sigue al puntero;
   las horas y los textos siguen en la columna (los animamos nosotros).
   Si una estación no tiene plano, vuelve el estudio 3D.
   ========================================================= */
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const movil = matchMedia("(max-width: 820px)");
const RUTA = "assets/planos/";
const DURACION = 9000;             // travelling de entrada (ms)
const sal = (x) => 1 - Math.pow(1 - x, 3);

export class Planos {
  #caja; #actual = null; #cache = new Map(); #puntero = { x: 0, y: 0, ex: 0, ey: 0 };

  constructor(caja) {
    this.#caja = caja;
    this.activo = false;
    addEventListener("pointermove", (e) => {
      this.#puntero.x = (e.clientX / innerWidth) * 2 - 1;
      this.#puntero.y = (e.clientY / innerHeight) * 2 - 1;
    }, { passive: true });
    movil.addEventListener("change", () => this.#cache.forEach((el) => this.#encuadrar(el)));
    if (!reducido) this.#bucle();
  }

  /** Muestra el plano de la estación (o ninguno). */
  irA(est, instantaneo = false) {
    const p = est?.plano || null;
    this.activo = !!p;
    document.body.classList.toggle("con-plano", this.activo);
    const nuevo = p ? this.#crear(p) : null;
    if (nuevo === this.#actual) return;
    const viejo = this.#actual;
    this.#actual = nuevo;
    if (viejo) { viejo.classList.remove("activo"); viejo.classList.add("sale"); viejo.querySelector("video")?.pause(); }
    if (nuevo) {
      nuevo.inicio = performance.now();
      if (instantaneo) nuevo.style.transition = "none";
      // si venía de salir, vuelve sin animación a su posición de entrada
      if (nuevo.classList.contains("sale")) { nuevo.style.transition = "none"; nuevo.classList.remove("sale"); void nuevo.offsetWidth; nuevo.style.transition = instantaneo ? "none" : ""; }
      nuevo.classList.add("activo");
      if (instantaneo) requestAnimationFrame(() => (nuevo.style.transition = ""));
      nuevo.querySelector("video")?.play().catch(() => {});
    }
  }

  /** Descarga por adelantado las capas de una estación (la siguiente). */
  precargar(est) { if (est?.plano) this.#crear(est.plano); }

  #crear(p) {
    if (this.#cache.has(p.id)) return this.#cache.get(p.id);
    const el = document.createElement("div");
    el.className = p.plana ? "plano plano--foto plano--plana" : p.foto ? "plano plano--foto" : "plano";
    el.dataset.encuadre = JSON.stringify(p.encuadre || ["65% 35%", "50% 18%"]);
    el.innerHTML = p.video
      ? `<div class="plano__camara"><video class="plano__capa" src="${p.video}" muted loop playsinline preload="auto"${p.poster ? ` poster="${p.poster}"` : ""}></video></div>`
      : p.foto
      ? `<div class="plano__camara"><img class="plano__capa" src="assets/fotos/${p.id}.webp" alt="" decoding="async"></div>`
      : `<div class="plano__camara">${(p.capas || ["fondo", "sujeto"]).map((c) =>
          `<img class="plano__capa plano__${c}" src="${RUTA}${p.id}-${c}.webp" alt="" decoding="async">`).join("")}</div>`;
    if (p.zoom) el.style.setProperty("--zoom", p.zoom);
    if (p.palabra && !p.video) {
      // va dentro de la cámara, entre el fondo y Vinc: la profundidad la ordena el 3D
      const [a, b = ""] = p.palabra;
      el.dataset.palabraY = JSON.stringify(p.palabraY || ["8%", "14%"]);
      el.style.setProperty("--letras", a.length + b.length);
      el.firstElementChild.insertAdjacentHTML("beforeend",
        `<div class="plano__palabra" aria-hidden="true"><div class="plano__marco-palabra"><span>${a}<em>${b}</em></span></div></div>`);
    }
    if (p.empuje) el.dataset.empuje = p.empuje;
    if (p.subirMovil) el.style.setProperty("--sube", p.subirMovil); // en móvil la columna tapa la mitad de abajo
    el.insertAdjacentHTML("beforeend", `<div class="plano__luz"></div><div class="plano__grano"></div>`);
    this.#encuadrar(el);
    this.#caja.append(el);
    this.#cache.set(p.id, el);
    return el;
  }

  #encuadrar(el) {
    const [esc, mov] = JSON.parse(el.dataset.encuadre);
    el.style.setProperty("--encuadre", movil.matches ? mov : esc);
    if (el.dataset.palabraY) el.style.setProperty("--palabra-y", JSON.parse(el.dataset.palabraY)[movil.matches ? 1 : 0]);
  }

  /* Cámara: travelling de entrada + paralaje del puntero (suavizado). */
  #bucle() {
    const paso = () => {
      const el = this.#actual;
      if (el) {
        const pt = this.#puntero;
        pt.ex += (pt.x - pt.ex) * 0.05; pt.ey += (pt.y - pt.ey) * 0.05;
        const k = sal(Math.min(1, (performance.now() - el.inicio) / DURACION));
        const cam = el.firstElementChild;
        // empuje hacia delante (dolly) + leve órbita; el puntero añade ±1,6°
        const empuje = +(el.dataset.empuje || 110);
        cam.style.setProperty("--acerca", (0.05 * k).toFixed(4));
        cam.style.setProperty("--z", (-70 + empuje * k).toFixed(1) + "px");
        cam.style.setProperty("--giro", (-2.4 + 3.4 * k + pt.ex * 1.6).toFixed(3) + "deg");
        cam.style.setProperty("--incl", (0.8 - 0.8 * k - pt.ey * 1.1).toFixed(3) + "deg");
        cam.style.setProperty("--x", (pt.ex * -10).toFixed(1) + "px");
      }
      requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
}
