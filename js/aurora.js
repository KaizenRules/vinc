/* =========================================================
   Aurora: fondo vivo de luz difusa con grano (WebGL, sin librerías).
   - Los colores salen de las variables CSS --au-1…--au-4 y --acento,
     así cambian solos con el modo (digital / político).
   - El puntero es una fuente de luz: empuja la aurora y deja un brillo cálido.
   - pulso(dir) da un golpe de luz en los cambios de hora.
   Se dibuja a media resolución (es todo desenfoque, no se nota) para ahorrar batería.
   Si el navegador no tiene WebGL, queda un degradado CSS (clase .sin-gl).
   ========================================================= */
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `
precision mediump float;
uniform vec2 uRes; uniform float uT; uniform vec2 uPtr; uniform float uPulso; uniform float uDir;
uniform vec3 c1; uniform vec3 c2; uniform vec3 c3; uniform vec3 c4; uniform vec3 cA;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a*n(p); p = p*2.03 + 7.1; a *= .5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; vec2 q = uv; q.x *= uRes.x / uRes.y;
  vec2 m = uPtr; m.x *= uRes.x / uRes.y;
  float t = uT * .045;
  // el puntero curva el campo a su alrededor
  vec2 d = q - m; float cerca = exp(-dot(d, d) * 3.2);
  q += d * cerca * .18;
  q.x += uPulso * uDir * .35 * (uv.y - .5);
  vec2 w = vec2(fbm(q*1.3 + vec2(t, -t*.6)), fbm(q*1.3 + vec2(-t*.7, t) + 3.4));
  float f = fbm(q*1.1 + w*1.7 + vec2(t*.4, 0.));
  float g = fbm(q*2.2 - w + t*.3);
  vec3 col = mix(c4, c1, smoothstep(.15, .55, f));
  col = mix(col, c2, smoothstep(.45, .8, f) * .85);
  col = mix(col, c3, smoothstep(.62, .95, f*g*1.6) * .75);
  // luz del puntero (cálida) + golpe de luz del cambio de hora
  col += cA * cerca * .22;
  col += mix(c3, cA, .5) * uPulso * .35 * smoothstep(.3, 1., f);
  // viñeta y grano
  col *= mix(.55, 1.05, smoothstep(1.25, .2, length(uv - vec2(.6, .45))));
  col += (h(gl_FragCoord.xy + fract(uT) * 91.) - .5) * .07;
  gl_FragColor = vec4(col, 1.);
}`;

const hex = (c) => { c = c.trim().replace("#", ""); return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255); };

export class Aurora {
  #gl; #u = {}; #col = null; #meta = null; #ptr = [.7, .55]; #ptrMeta = [.7, .55]; #pulso = 0; #dir = 1; #escala = .5;

  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext("webgl", { antialias: false, depth: false, alpha: false, powerPreference: "low-power" });
    if (!gl) { canvas.classList.add("sin-gl"); return; }
    this.#gl = gl;
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ["uRes", "uT", "uPtr", "uPulso", "uDir", "c1", "c2", "c3", "c4", "cA"].forEach((k) => (this.#u[k] = gl.getUniformLocation(pr, k)));

    addEventListener("resize", () => this.#medir()); this.#medir();
    addEventListener("pointermove", (e) => { this.#ptrMeta = [e.clientX / innerWidth, 1 - e.clientY / innerHeight]; }, { passive: true });
    this.colores();
    const paso = (t) => { this.#dibujar(t); requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  }

  /** Vuelve a leer los colores del modo (se funden en ~1 s). */
  colores() {
    if (!this.#gl) return;
    const css = getComputedStyle(document.body);
    this.#meta = ["--au-1", "--au-2", "--au-3", "--au-4", "--acento"].map((v) => hex(css.getPropertyValue(v)));
    if (!this.#col) this.#col = this.#meta.map((c) => [...c]);
  }

  /** Golpe de luz al cambiar de hora (dir: 1 adelante, -1 atrás). */
  pulso(dir = 1) { this.#pulso = 1; this.#dir = dir; }

  #medir() {
    const k = Math.min(devicePixelRatio, 1.5) * this.#escala;
    this.canvas.width = Math.round(innerWidth * k); this.canvas.height = Math.round(innerHeight * k);
    this.#gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  #dibujar(t) {
    const gl = this.#gl, u = this.#u;
    if (document.hidden) return;
    this.#col.forEach((c, i) => c.forEach((v, j) => (c[j] += (this.#meta[i][j] - v) * .04)));
    this.#ptr[0] += (this.#ptrMeta[0] - this.#ptr[0]) * .06; this.#ptr[1] += (this.#ptrMeta[1] - this.#ptr[1]) * .06;
    this.#pulso *= .955;
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uT, reducido ? 40 : t / 1000);
    gl.uniform2f(u.uPtr, this.#ptr[0], this.#ptr[1]);
    gl.uniform1f(u.uPulso, this.#pulso); gl.uniform1f(u.uDir, this.#dir);
    ["c1", "c2", "c3", "c4", "cA"].forEach((k, i) => gl.uniform3fv(u[k], this.#col[i]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
