/* =========================================================
   Escena 3D: estudio oscuro con luz de cine, una persona (modelo
   provisional) que cambia de postura según la hora y la utilería
   de cada estación. Three.js r170 (local, en /vendor).
   ========================================================= */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const D = THREE.MathUtils.degToRad;
const amortigua = (dt, vel) => 1 - Math.exp(-dt * vel);

/* Posturas: giros (en grados) que se suman a la animación de reposo, por hueso. */
export const POSES = {
  reposo: {},
  cafe: { RightArm: [0, 40, 50], RightForeArm: [0, 100, 0], Head: [6, 0, 0] },
  senalar: { RightArm: [0, 30, -95], RightForeArm: [0, 10, 0], Spine1: [0, 10, 0], Head: [0, -20, 0] },
  pensar: { RightArm: [20, 40, 10], RightForeArm: [0, 130, 0], LeftArm: [40, -10, 10], LeftForeArm: [0, -80, 0], Head: [10, -12, 4] }, // mano en el mentón, brazo cruzado (medido)
  camara: { RightArm: [0, 60, 30], RightForeArm: [0, 80, 0], LeftArm: [0, -60, -10], LeftForeArm: [0, -80, 0], Head: [8, 0, 0] },
  celular: { RightArm: [0, 20, 30], RightForeArm: [0, 80, 0], Head: [28, -8, 0], Neck: [10, 0, 0] },
  victoria: { RightArm: [0, 0, -150], RightForeArm: [0, 30, 0], Head: [-12, 0, 0], Spine2: [-6, 0, 0] },
  sentado: { LeftUpLeg: [-90, 0, 0], RightUpLeg: [-90, 0, 0], LeftLeg: [90, 0, 0], RightLeg: [90, 0, 0], RightArm: [0, 40, 20], RightForeArm: [0, 30, 0], LeftArm: [0, -40, -20], LeftForeArm: [0, -30, 0], Spine: [-4, 0, 0] },
  caminar: {},
};

export class Escena {
  constructor(lienzo, alClicObra) {
    this.lienzo = lienzo;
    this.alClicObra = alClicObra;
    this.movil = matchMedia("(max-width: 820px)").matches;
    this.reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.reloj = new THREE.Clock();
    this.giroFigura = 0; this.giroObjetivo = 0; this.giroAnillo = 0; this.giroAnilloObj = 0;
    this.raton = new THREE.Vector2();
    this.setActual = null;
    this.pose = {}; this.poseActual = {};
    this.camPos = new THREE.Vector3(0, 1.5, 4); this.camMira = new THREE.Vector3(0, 1.2, 0);
    this.camPosObj = this.camPos.clone(); this.camMiraObj = this.camMira.clone();
    this.colorClave = new THREE.Color("#ffd9b0"); this.colorClaveObj = this.colorClave.clone();
    this.colorBorde = new THREE.Color("#ff5a1f"); this.colorBordeObj = this.colorBorde.clone();
    this.colorFondo = new THREE.Color("#0c0807"); this.colorFondoObj = this.colorFondo.clone();
    this.sentadoK = 0; this.sentadoObj = 0;
    this.#montar();
  }

  #montar() {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.lienzo, antialias: true, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(devicePixelRatio, this.movil ? 1.5 : 2));
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;

    const e = this.escena = new THREE.Scene();
    e.background = this.colorFondo; e.fog = new THREE.FogExp2(this.colorFondo, 0.085);
    this.camara = new THREE.PerspectiveCamera(32, 1, 0.05, 80);

    // suelo con brillo sutil y anillo de acento
    const suelo = new THREE.Mesh(new THREE.CircleGeometry(30, 96), new THREE.MeshStandardMaterial({ color: "#0e0b09", roughness: 0.32, metalness: 0.25 }));
    suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; e.add(suelo); this.suelo = suelo;
    this.anillo = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.08, 128), new THREE.MeshBasicMaterial({ color: this.colorBorde, transparent: true, opacity: 0.85 }));
    this.anillo.rotation.x = -Math.PI / 2; this.anillo.position.y = 0.003; e.add(this.anillo);
    this.anillo2 = new THREE.Mesh(new THREE.RingGeometry(1.6, 1.605, 128), new THREE.MeshBasicMaterial({ color: "#efe6d6", transparent: true, opacity: 0.18 }));
    this.anillo2.rotation.x = -Math.PI / 2; this.anillo2.position.y = 0.003; e.add(this.anillo2);

    // luces: clave cálida con sombra, contorno de acento, relleno muy bajo
    this.clave = new THREE.SpotLight(this.colorClave, 60, 14, D(28), 0.55, 1.6);
    this.clave.position.set(2.4, 4.6, 3.2); this.clave.castShadow = true; this.clave.shadow.mapSize.set(1024, 1024); this.clave.shadow.bias = -0.0004;
    e.add(this.clave); e.add(this.clave.target); this.clave.target.position.set(0, 1, 0);
    this.borde = new THREE.SpotLight(this.colorBorde, 90, 12, D(30), 0.6, 1.4);
    this.borde.position.set(-2.6, 3.2, -2.8); e.add(this.borde); e.add(this.borde.target); this.borde.target.position.set(0, 1.2, 0);
    this.relleno = new THREE.HemisphereLight("#6d5f55", "#0a0807", 0.35); e.add(this.relleno);

    // cono de luz volumétrico (falso) y polvo flotando
    const conoMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: this.colorClave }, uFuerza: { value: 0.22 } },
      vertexShader: "varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",
      fragmentShader: "uniform vec3 uColor; uniform float uFuerza; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float borde = pow(abs(dot(vN, vV)), 1.6); gl_FragColor = vec4(uColor, borde * vY * uFuerza); }",
    });
    this.cono = new THREE.Mesh(new THREE.ConeGeometry(1.5, 5.2, 48, 1, true), conoMat);
    this.cono.position.set(0, 2.6, 0); e.add(this.cono);
    const n = this.movil ? 220 : 480, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 6; pos[i * 3 + 1] = Math.random() * 4; pos[i * 3 + 2] = (Math.random() - 0.5) * 6; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.polvo = new THREE.Points(pg, new THREE.PointsMaterial({ color: "#ffe2c0", size: 0.012, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }));
    e.add(this.polvo);

    // post: brillo suave (desactivado en celulares para que vaya fluido)
    this.composer = new EffectComposer(r);
    this.composer.addPass(new RenderPass(e, this.camara));
    if (!this.movil) this.composer.addPass(new UnrealBloomPass(new THREE.Vector2(512, 512), 0.5, 0.55, 0.82));
    this.composer.addPass(new OutputPass());

    this.figura = new THREE.Group(); e.add(this.figura);
    this.sets = {};
    this.#interaccion();
    addEventListener("resize", () => this.#redimensionar());
    this.#redimensionar();
  }

  async cargar(progreso) {
    const gltf = await new GLTFLoader().loadAsync("assets/3d/Xbot.glb", (ev) => ev.total && progreso(ev.loaded / ev.total));
    const modelo = gltf.scene;
    modelo.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true; o.receiveShadow = true;
      o.material = o.name.includes("Joints")
        ? new THREE.MeshStandardMaterial({ color: "#16110e", emissive: this.colorBorde, emissiveIntensity: 0.22, roughness: 0.4, metalness: 0.6 })
        : new THREE.MeshPhysicalMaterial({ color: "#3a322c", roughness: 0.42, metalness: 0.12, clearcoat: 0.55, clearcoatRoughness: 0.35, sheen: 0.4, sheenColor: new THREE.Color("#ffd7b0") });
      if (o.name.includes("Joints")) this.matJuntas = o.material;
    });
    this.figura.add(modelo);
    this.huesos = {};
    modelo.traverse((o) => { if (o.isBone) this.huesos[o.name.replace(/^mixamorig:?/, "")] = o; });
    this.mixer = new THREE.AnimationMixer(modelo);
    const clips = Object.fromEntries(gltf.animations.map((c) => [c.name, c]));
    this.accReposo = this.mixer.clipAction(clips.idle); this.accReposo.play();
    this.accCaminar = this.mixer.clipAction(clips.walk); this.accCaminar.play(); this.accCaminar.setEffectiveWeight(0);
    this.#construirSets();
    this.#construirUtileria();
  }

  /* ---------------- utilería que sigue a las manos ---------------- */
  #construirUtileria() {
    const e = this.escena;
    const negro = new THREE.MeshStandardMaterial({ color: "#0b0b0c", roughness: 0.35, metalness: 0.3 });
    const metal = new THREE.MeshStandardMaterial({ color: "#a8a8ad", roughness: 0.25, metalness: 1 });
    // taza
    const taza = new THREE.Group();
    const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.1, 32), new THREE.MeshStandardMaterial({ color: "#efe6d6", roughness: 0.5 }));
    const asa = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.007, 12, 24), cuerpo.material); asa.position.x = 0.046;
    taza.add(cuerpo, asa);
    // cámara de fotos
    const cam = new THREE.Group();
    const caja = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.095, 0.075), negro);
    const lente = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.036, 0.1, 32), negro); lente.rotation.x = Math.PI / 2; lente.position.z = 0.085;
    const aro = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.004, 8, 32), new THREE.MeshStandardMaterial({ color: this.colorBorde, emissive: this.colorBorde, emissiveIntensity: 1.5 })); aro.position.z = 0.11;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.05), negro); visor.position.y = 0.06;
    cam.add(caja, lente, aro, visor); this.aroCamara = aro;
    // celular con pantalla encendida
    const cel = new THREE.Group();
    const marco = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.155, 0.008), negro);
    this.pantallaCel = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.145), new THREE.MeshBasicMaterial({ map: this.#texturaPantalla("@vallebarber", 0) }));
    this.pantallaCel.position.z = 0.0045; cel.add(marco, this.pantallaCel);
    this.utileria = {
      cafe: { obj: taza, hueso: "RightHand", desp: new THREE.Vector3(0, 0.07, 0.03), rot: new THREE.Euler(0, 0, 0) },
      camara: { obj: cam, hueso: "RightHand", desp: new THREE.Vector3(-0.09, 0.1, 0.05), rot: new THREE.Euler(0, Math.PI, 0), mundo: true },
      celular: { obj: cel, hueso: "RightHand", desp: new THREE.Vector3(0, 0.09, 0.03), rot: new THREE.Euler(0, 0, 0) },
    };
    Object.values(this.utileria).forEach((u) => { u.obj.visible = false; u.obj.traverse((o) => { if (o.isMesh) o.castShadow = true; }); e.add(u.obj); });
  }

  /* ---------------- sets por estación ---------------- */
  #construirSets() {
    const e = this.escena, S = this.sets;
    const grupo = (nombre) => { const g = new THREE.Group(); g.name = nombre; g.visible = false; g.userData.k = 0; e.add(g); S[nombre] = g; return g; };
    const vidrio = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false }));

    // ventana de madrugada
    { const g = grupo("ventana");
      const tex = this.#lienzoTex(512, 768, (c, w, h) => {
        const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1a2a55"); gr.addColorStop(0.65, "#6a7fb8"); gr.addColorStop(1, "#ffb27a");
        c.fillStyle = gr; c.fillRect(0, 0, w, h);
        c.fillStyle = "rgba(10,12,20,.85)"; for (let i = 0; i < 26; i++) { const bw = 20 + Math.random() * 60, bh = 80 + Math.random() * 380; c.fillRect(Math.random() * w, h - bh, bw, bh); }
        c.fillStyle = "rgba(255,210,150,.9)"; for (let i = 0; i < 140; i++) c.fillRect(Math.random() * w, h * 0.45 + Math.random() * h * 0.55, 3, 4);
        c.strokeStyle = "#0b0807"; c.lineWidth = 18; c.strokeRect(0, 0, w, h); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h * 0.4); c.lineTo(w, h * 0.4); c.stroke();
      });
      const v = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.7), new THREE.MeshBasicMaterial({ map: tex })); v.position.set(-1.1, 1.55, -1.6); v.rotation.y = D(18); g.add(v);
      g.userData.anima = (t) => { v.material.color.setScalar(0.85 + Math.sin(t * 0.4) * 0.05); };
    }
    // paneles holográficos de estrategia
    { const g = grupo("paneles");
      const p1 = vidrio(1.0, 0.62, this.#texturaPanel("PLAN 90 DÍAS", ["Mes 1 · Marca", "Mes 2 · Contenido", "Mes 3 · Escalar"], "barras"));
      const p2 = vidrio(0.8, 0.5, this.#texturaPanel("PÚBLICO", ["18–34 años", "Valle del Mantaro", "Interés: local"], "dona"));
      const p3 = vidrio(0.7, 0.44, this.#texturaPanel("META", ["+40% alcance", "+25% mensajes", "CPA ↓"], "linea"));
      p1.position.set(-1.05, 1.65, 0.1); p1.rotation.y = D(28); p2.position.set(1.0, 1.85, -0.2); p2.rotation.y = D(-24); p3.position.set(0.95, 1.05, 0.35); p3.rotation.y = D(-30);
      g.add(p1, p2, p3);
      g.userData.anima = (t) => { [p1, p2, p3].forEach((p, i) => { p.position.y += Math.sin(t * 1.2 + i * 2) * 0.0008; }); };
    }
    // galería de obras que orbita (se puede arrastrar y hacer clic)
    { const g = grupo("galeria"); g.userData.cuadros = [];
      this.anilloObras = new THREE.Group(); this.anilloObras.position.y = 1.35; g.add(this.anilloObras);
    }
    // rodaje: trípode con luz de estudio
    { const g = grupo("rodaje");
      const negro = new THREE.MeshStandardMaterial({ color: "#111", roughness: 0.5, metalness: 0.5 });
      const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.2, 12), negro); poste.position.set(1.25, 1.1, -0.6);
      for (let i = 0; i < 3; i++) { const pata = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.7, 8), negro); const a = (i / 3) * Math.PI * 2; pata.position.set(1.25 + Math.cos(a) * 0.22, 0.3, -0.6 + Math.sin(a) * 0.22); pata.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(pata); }
      const caja = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.25), negro); caja.position.set(1.25, 2.2, -0.6); caja.rotation.y = D(-40);
      const difusor = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.44), new THREE.MeshBasicMaterial({ color: "#fff4e4" })); difusor.position.set(0.13, 0, 0.13); difusor.rotation.y = D(-40); difusor.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0);
      const luz = new THREE.Group(); luz.position.copy(caja.position); luz.rotation.y = D(-40);
      const dif2 = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.44), new THREE.MeshBasicMaterial({ color: "#fff4e4" })); dif2.position.z = 0.13; luz.add(dif2);
      g.add(poste, caja, luz);
      // claqueta
      const claq = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.015), new THREE.MeshStandardMaterial({ map: this.#lienzoTex(256, 192, (c, w, h) => { c.fillStyle = "#111"; c.fillRect(0, 0, w, h); c.fillStyle = "#efe6d6"; for (let i = 0; i < 6; i++) { c.save(); c.translate(i * 48, 0); c.transform(1, 0, -0.5, 1, 0, 0); c.fillRect(0, 0, 24, 40); c.restore(); } c.font = "bold 26px Inter Tight, sans-serif"; c.fillText("VINC × KAIZEN", 16, 90); c.font = "18px Inter Tight, sans-serif"; c.fillText("TOMA 04 · ESCENA 15:00", 16, 130); }) }));
      claq.position.set(-0.9, 0.11, 0.5); claq.rotation.set(-Math.PI / 2 + 0.2, 0, 0.4); g.add(claq);
    }
    // pantallas de campañas que suben
    { const g = grupo("pantallas"); g.userData.cels = [];
      for (let i = 0; i < 7; i++) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.6), new THREE.MeshBasicMaterial({ map: this.#texturaPantalla(["@kaizen", "@molina", "@flappsip", "@vallebarber", "@uncp", "@sciencia", "@tumarca"][i], i), transparent: true, side: THREE.DoubleSide, depthWrite: false }));
        const a = (i / 7) * Math.PI * 2; m.userData = { a, r: 1.3 + (i % 2) * 0.4, y0: Math.random() * 3 };
        g.add(m); g.userData.cels.push(m);
      }
      g.userData.anima = (t) => g.userData.cels.forEach((m) => { const u = m.userData; const y = (u.y0 + t * 0.25) % 3; m.position.set(Math.cos(u.a + t * 0.12) * u.r, 0.2 + y, Math.sin(u.a + t * 0.12) * u.r - 0.3); m.lookAt(this.camara.position.x, m.position.y, this.camara.position.z); m.material.opacity = Math.sin((y / 3) * Math.PI) * 0.95 * g.userData.k; });
    }
    // cifras gigantes (resultados)
    { const g = grupo("cifras");
      const c1 = vidrio(1.4, 0.9, this.#texturaCifra("2", "RÉCORDS")); c1.position.set(-1.25, 1.75, -0.6); c1.rotation.y = D(22);
      const c2 = vidrio(1.2, 0.78, this.#texturaCifra("+15", "MARCAS")); c2.position.set(1.25, 1.95, -0.7); c2.rotation.y = D(-22);
      const c3 = vidrio(0.9, 0.58, this.#texturaCifra("6", "PREMIOS")); c3.position.set(1.0, 0.75, 0.2); c3.rotation.y = D(-30);
      g.add(c1, c2, c3); g.userData.cifras = [c1, c2, c3];
      g.userData.anima = (t) => g.userData.cifras.forEach((c, i) => { c.position.y += Math.sin(t + i) * 0.0006; });
    }
    // mapa topográfico del territorio
    { const g = grupo("mapa");
      const mat = new THREE.LineBasicMaterial({ color: "#1fb6b0", transparent: true, opacity: 0.55 });
      for (let k = 0; k < 14; k++) {
        const pts = []; const r = 0.4 + k * 0.22;
        for (let i = 0; i <= 120; i++) { const a = (i / 120) * Math.PI * 2; const rr = r * (1 + 0.12 * Math.sin(a * 3 + k) + 0.07 * Math.sin(a * 7 - k * 0.5)); pts.push(new THREE.Vector3(Math.cos(a) * rr + 0.3, 0.006 + k * 0.002, Math.sin(a) * rr - 0.4)); }
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
      }
      const pin = new THREE.MeshBasicMaterial({ color: "#ff6a2b" });
      [[-1.2, -0.8, "CHUPACA"], [1.4, -1.6, "JAUJA"], [0.6, 1.0, "CAJAS"], [-1.8, 0.9, "HUANCAVELICA"]].forEach(([x, z, nombre]) => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 8), pin); p.position.set(x, 0.25, z); g.add(p);
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 16), pin); b.position.set(x, 0.52, z); g.add(b);
        const t = vidrio(0.6, 0.15, this.#lienzoTex(512, 128, (c, w, h) => { c.font = "bold 54px Inter Tight, sans-serif"; c.fillStyle = "#efe6d6"; c.fillText(nombre, 8, 80); })); t.position.set(x + 0.32, 0.62, z); g.add(t); t.userData.mira = true;
      });
      g.userData.anima = () => g.children.forEach((o) => { if (o.userData.mira) o.lookAt(this.camara.position); });
    }
    // urna con votos que suben
    { const g = grupo("urna");
      const urna = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.45), new THREE.MeshPhysicalMaterial({ color: "#d8f4f2", roughness: 0.05, transmission: 0.6, thickness: 0.2, transparent: true, opacity: 0.55 }));
      urna.position.set(1.15, 0.25, 0.2); g.add(urna);
      const tapa = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.47), new THREE.MeshStandardMaterial({ color: "#1fb6b0", emissive: "#1fb6b0", emissiveIntensity: 0.6 })); tapa.position.set(1.15, 0.51, 0.2); g.add(tapa);
      const votos = [];
      for (let i = 0; i < 14; i++) { const v = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.16), new THREE.MeshBasicMaterial({ map: this.#texturaVoto(), transparent: true, side: THREE.DoubleSide, depthWrite: false })); v.userData = { f: Math.random() * 4, x: (Math.random() - 0.5) * 0.4, z: (Math.random() - 0.5) * 0.3, g: Math.random() * 6 }; g.add(v); votos.push(v); }
      const marcador = vidrio(1.5, 0.95, this.#texturaCifra("3/4", "CAMPAÑAS GANADAS")); marcador.position.set(-1.25, 1.8, -0.7); marcador.rotation.y = D(22); g.add(marcador);
      const casi = vidrio(1.0, 0.64, this.#texturaCifra("49", "VOTOS DEL 1.ER PUESTO")); casi.position.set(1.3, 1.75, -0.8); casi.rotation.y = D(-22); g.add(casi);
      g.userData.anima = (t) => votos.forEach((v) => { const u = v.userData; const y = (u.f + t * 0.35) % 3.2; v.position.set(1.15 + u.x + Math.sin(t + u.g) * 0.1, 0.55 + y, 0.2 + u.z); v.rotation.set(t * 0.6 + u.g, t * 0.8 + u.g, 0); v.material.opacity = Math.min(1, (3.2 - y)) * g.userData.k; });
    }
    // final: halo y firma luminosa detrás; silla para sentarse
    { const g = grupo("final");
      const halo = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.46, 160), new THREE.MeshBasicMaterial({ color: this.colorBorde, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
      halo.position.set(0, 1.45, -1.2); g.add(halo); this.halo = halo;
      const halo2 = new THREE.Mesh(new THREE.RingGeometry(1.75, 1.755, 160), new THREE.MeshBasicMaterial({ color: "#efe6d6", transparent: true, opacity: 0.25, side: THREE.DoubleSide })); halo2.position.copy(halo.position); g.add(halo2);
      new THREE.TextureLoader().load("assets/marca/firma-crema.png", (tex) => { tex.colorSpace = THREE.SRGBColorSpace; const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.81), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.16, depthWrite: false })); f.position.set(0, 1.5, -1.25); g.add(f); });
      const silla = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: "#16110e", roughness: 0.35, metalness: 0.5 });
      const asiento = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.5), mat); asiento.position.y = 0.46;
      const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.05), mat); respaldo.position.set(0, 0.74, -0.24);
      silla.add(asiento, respaldo);
      for (const [x, z] of [[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.46, 8), mat); p.position.set(x, 0.23, z); silla.add(p); }
      silla.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      silla.position.set(0, 0, -0.12); g.add(silla);
      g.userData.anima = (t) => { halo.rotation.z = t * 0.1; halo2.rotation.z = -t * 0.05; };
    }
  }

  /* obras del anillo de galería (se cargan bajo demanda) */
  ponerObras(obras) {
    const a = this.anilloObras; while (a.children.length) a.remove(a.children[0]);
    if (!obras.length) return;
    const carga = new THREE.TextureLoader();
    obras.forEach((o, i) => {
      const ang = (i / obras.length) * Math.PI * 2;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.45), new THREE.MeshBasicMaterial({ color: "#222", side: THREE.DoubleSide }));
      carga.load(o.img, (tex) => { tex.colorSpace = THREE.SRGBColorSpace; m.material.map = tex; m.material.color.set("#ffffff"); m.material.needsUpdate = true; });
      const borde = new THREE.Mesh(new THREE.PlaneGeometry(0.735, 0.465), new THREE.MeshBasicMaterial({ color: this.colorBorde, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })); borde.position.z = -0.002;
      const c = new THREE.Group(); c.add(borde, m);
      c.position.set(Math.sin(ang) * 2.15, Math.sin(ang * 2) * 0.14, Math.cos(ang) * 2.15);
      c.lookAt(0, c.position.y, 0); c.rotateY(Math.PI);
      m.userData.obra = o; a.add(c);
    });
  }

  /* ---------------- texturas dibujadas en lienzo ---------------- */
  #lienzoTex(w, h, dibuja) {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const c = cv.getContext("2d"); dibuja(c, w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  #texturaPanel(titulo, filas, grafico) {
    return this.#lienzoTex(640, 400, (c, w, h) => {
      c.fillStyle = "rgba(20,14,10,.62)"; c.strokeStyle = "rgba(255,170,110,.6)"; c.lineWidth = 3;
      c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 26); c.fill(); c.stroke();
      c.fillStyle = "#ff8a4d"; c.font = "600 26px Inter Tight, sans-serif"; c.fillText(titulo, 32, 56);
      c.fillStyle = "#efe6d6"; c.font = "500 30px Inter Tight, sans-serif"; filas.forEach((f, i) => c.fillText(f, 32, 120 + i * 48));
      c.strokeStyle = "#ff8a4d"; c.fillStyle = "rgba(255,138,77,.85)"; c.lineWidth = 5;
      if (grafico === "barras") [0.4, 0.62, 0.9].forEach((v, i) => c.fillRect(410 + i * 66, 340 - v * 220, 42, v * 220));
      if (grafico === "dona") { c.beginPath(); c.arc(500, 220, 90, -1.5, 3.2); c.stroke(); c.strokeStyle = "rgba(239,230,214,.3)"; c.beginPath(); c.arc(500, 220, 90, 3.2, 4.8); c.stroke(); }
      if (grafico === "linea") { c.beginPath(); c.moveTo(380, 330); [[430, 300], [480, 310], [530, 240], [590, 150]].forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); }
    });
  }
  #texturaCifra(cifra, texto) {
    return this.#lienzoTex(720, 460, (c, w, h) => {
      c.fillStyle = "rgba(14,10,8,.55)"; c.strokeStyle = "rgba(239,230,214,.25)"; c.lineWidth = 2; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 30); c.fill(); c.stroke();
      c.shadowColor = "#ff5a1f"; c.shadowBlur = 40; c.fillStyle = "#efe6d6"; c.font = "260px Anton, Impact, sans-serif"; c.fillText(cifra, 40, 320);
      c.shadowBlur = 0; c.fillStyle = "#ff8a4d"; c.font = "600 34px Inter Tight, sans-serif"; c.fillText(texto, 44, 400);
    });
  }
  #texturaPantalla(usuario, i) {
    return this.#lienzoTex(340, 600, (c, w, h) => {
      c.fillStyle = "#0c0c10"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#efe6d6"; c.font = "700 22px Inter Tight, sans-serif"; c.fillText(usuario, 20, 44);
      const colores = ["#ff5a1f", "#f2a33a", "#1fb6b0", "#e94560", "#7c5cff", "#ffd166", "#06d6a0"];
      for (let k = 0; k < 6; k++) { c.fillStyle = colores[(i + k) % colores.length]; c.globalAlpha = 0.55 + (k % 3) * 0.15; c.fillRect(20 + (k % 3) * 102, 70 + Math.floor(k / 3) * 102, 96, 96); }
      c.globalAlpha = 1; c.fillStyle = "#efe6d6"; c.font = "600 20px Inter Tight, sans-serif"; c.fillText("♥ " + (1200 + i * 731) + "   ✉ " + (40 + i * 17), 20, 320);
      c.fillStyle = "rgba(239,230,214,.18)"; for (let k = 0; k < 5; k++) c.fillRect(20, 350 + k * 40, 300 - k * 40, 14);
    });
  }
  #texturaVoto() {
    return this.#lienzoTex(120, 160, (c, w, h) => { c.fillStyle = "#efe6d6"; c.fillRect(0, 0, w, h); c.strokeStyle = "#1fb6b0"; c.lineWidth = 10; c.beginPath(); c.moveTo(28, 50); c.lineTo(92, 114); c.moveTo(92, 50); c.lineTo(28, 114); c.stroke(); });
  }

  /* ---------------- cambio de estación ---------------- */
  irA(est, modo, inmediato = false) {
    const [px, py, pz, tx, ty, tz] = est.camara;
    this.camPosObj.set(px, py, pz); this.camMiraObj.set(tx, ty, tz);
    this.colorClaveObj.set(est.luz[0]); this.colorBordeObj.set(est.luz[1] || modo.acento);
    this.colorFondoObj.set(modo.fondo);
    this.pose = POSES[est.pose] || {};
    this.caminando = est.pose === "caminar";
    this.sentadoObj = est.pose === "sentado" ? 1 : 0;
    this.setActual = est.set; this.utilActual = this.utileria?.[est.pose] ? est.pose : null;
    this.giroObjetivo = 0;
    if (est.set === "galeria") this.ponerObras(est.obras);
    if (inmediato || this.reducido) { this.camPos.copy(this.camPosObj); this.camMira.copy(this.camMiraObj); this.colorClave.copy(this.colorClaveObj); this.colorBorde.copy(this.colorBordeObj); this.colorFondo.copy(this.colorFondoObj); }
  }

  /* ---------------- interacción: arrastrar y clic ---------------- */
  #interaccion() {
    let abajo = false, x0 = 0, movido = 0;
    const ray = new THREE.Raycaster();
    this.lienzo.addEventListener("pointerdown", (e) => { abajo = true; x0 = e.clientX; movido = 0; });
    addEventListener("pointerup", (e) => {
      if (abajo && movido < 6 && this.setActual === "galeria") {
        const r = this.lienzo.getBoundingClientRect();
        this.raton.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(this.raton, this.camara);
        const hit = ray.intersectObjects(this.anilloObras.children, true).find((h) => h.object.userData.obra);
        if (hit) this.alClicObra?.(hit.object.userData.obra);
      }
      abajo = false;
    });
    addEventListener("pointermove", (e) => {
      this.parallax = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 };
      if (!abajo && this.setActual === "galeria" && e.target === this.lienzo) { // manito sobre los trabajos
        const r = this.lienzo.getBoundingClientRect();
        this.raton.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(this.raton, this.camara);
        const sobre = ray.intersectObjects(this.anilloObras.children, true).some((h) => h.object.userData.obra);
        this.sobreObra = sobre; this.lienzo.style.cursor = sobre ? "pointer" : "grab";
      } else if (!abajo) { this.sobreObra = false; this.lienzo.style.cursor = ""; }
      if (!abajo) return;
      const dx = e.clientX - x0; x0 = e.clientX; movido += Math.abs(dx);
      if (this.setActual === "galeria") this.giroAnilloObj += dx * 0.006; else this.giroObjetivo += dx * 0.008;
    });
    this.parallax = { x: 0, y: 0 };
  }

  #redimensionar() {
    const w = innerWidth, h = innerHeight; this.movil = matchMedia("(max-width: 820px)").matches;
    this.renderer.setSize(w, h, false); this.composer.setSize(w, h);
    this.camara.aspect = w / h;
    // la persona se dibuja a la derecha (escritorio) o arriba (celular)
    const col = this.movil ? 0 : Math.min(Math.max(360, w * 0.36), 540);
    const cx = this.movil ? 0.5 : (col + (w - col) / 2) / w;
    const cy = this.movil ? 0.3 : 0.5;
    this.camara.setViewOffset(w, h, (0.5 - cx) * w, (0.5 - cy) * h, w, h);
    this.camara.fov = this.movil ? 44 : 32;
    this.camara.updateProjectionMatrix();
  }

  /* ---------------- bucle ---------------- */
  render() {
    const dt = Math.min(this.reloj.getDelta(), 0.05), t = this.reloj.elapsedTime;
    const k = this.reducido ? 1 : amortigua(dt, 3.2);
    this.camPos.lerp(this.camPosObj, k); this.camMira.lerp(this.camMiraObj, k);
    const par = this.parallax;
    this.camara.position.set(this.camPos.x + par.x * 0.25, this.camPos.y - par.y * 0.12, this.camPos.z);
    this.camara.lookAt(this.camMira);
    this.colorClave.lerp(this.colorClaveObj, k); this.colorBorde.lerp(this.colorBordeObj, k); this.colorFondo.lerp(this.colorFondoObj, k);
    this.escena.fog.color.copy(this.colorFondo); this.clave.color.copy(this.colorClave); this.borde.color.copy(this.colorBorde);
    this.anillo.material.color.copy(this.colorBorde); if (this.matJuntas) this.matJuntas.emissive.copy(this.colorBorde);
    if (this.aroCamara) { this.aroCamara.material.color.copy(this.colorBorde); this.aroCamara.material.emissive.copy(this.colorBorde); }
    if (this.halo) this.halo.material.color.copy(this.colorBorde);
    this.cono.material.uniforms.uColor.value.copy(this.colorClave);

    // persona: animación base + postura
    if (this.mixer) {
      const pesoCam = this.caminando ? 1 : 0;
      this.accCaminar.setEffectiveWeight(THREE.MathUtils.lerp(this.accCaminar.getEffectiveWeight(), pesoCam, k));
      this.accReposo.setEffectiveWeight(1 - this.accCaminar.getEffectiveWeight());
      this.mixer.update(dt);
      this.sentadoK += (this.sentadoObj - this.sentadoK) * k;
      const nombres = new Set([...Object.keys(this.pose), ...Object.keys(this.poseActual)]);
      for (const n of nombres) {
        const hueso = this.huesos[n]; if (!hueso) continue;
        const obj = this.pose[n] || [0, 0, 0];
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(D(obj[0]), D(obj[1]), D(obj[2])));
        const act = this.poseActual[n] || (this.poseActual[n] = new THREE.Quaternion());
        act.slerp(q, k * 0.9);
        hueso.quaternion.multiply(act);
      }
      this.giroFigura += (this.giroObjetivo - this.giroFigura) * k;
      this.figura.rotation.y = this.giroFigura;
      this.figura.position.y = -0.44 * this.sentadoK;
      this.figura.position.z = -0.08 * this.sentadoK;
      // utilería en la mano
      for (const [nombre, u] of Object.entries(this.utileria)) {
        const visible = this.utilActual === nombre;
        u.obj.visible = visible; if (!visible) continue;
        const hueso = this.huesos[u.hueso]; hueso.updateWorldMatrix(true, false);
        const qm = new THREE.Quaternion(); hueso.getWorldQuaternion(qm);
        const p = new THREE.Vector3(); hueso.getWorldPosition(p);
        if (u.mundo) { // la cámara se mantiene derecha y mirando al frente, a la altura de los ojos
          const cabeza = new THREE.Vector3(); this.huesos.Head.getWorldPosition(cabeza);
          u.obj.position.set(cabeza.x, cabeza.y - 0.02, cabeza.z + 0.17).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0);
          u.obj.rotation.set(0, this.giroFigura, 0);
        } else {
          u.obj.position.copy(p).add(u.desp.clone().applyQuaternion(qm));
          u.obj.quaternion.copy(qm).multiply(new THREE.Quaternion().setFromEuler(u.rot));
          if (nombre === "cafe" || nombre === "celular") u.obj.rotation.set(nombre === "celular" ? -0.5 : 0, this.giroFigura + (nombre === "celular" ? 0.3 : 0), 0);
        }
      }
    }
    // sets: aparecen y desaparecen con suavidad
    for (const [nombre, g] of Object.entries(this.sets)) {
      const objetivo = nombre === this.setActual ? 1 : 0;
      g.userData.k += (objetivo - g.userData.k) * amortigua(dt, 4);
      g.visible = g.userData.k > 0.01;
      if (!g.visible) continue;
      const s = 0.85 + 0.15 * g.userData.k; g.scale.setScalar(s);
      g.traverse((o) => { if (o.material && o.material.transparent !== undefined && !o.userData.fija) { o.material.transparent = true; if (o.material.userData.op0 === undefined) o.material.userData.op0 = o.material.opacity; o.material.opacity = o.material.userData.op0 * g.userData.k; } });
      g.userData.anima?.(t);
    }
    this.giroAnillo += (this.giroAnilloObj - this.giroAnillo) * k;
    this.tAnillo = (this.tAnillo || 0) + (this.sobreObra ? 0 : dt * 0.05); // se detiene bajo el mouse
    if (this.anilloObras) this.anilloObras.rotation.y = this.giroAnillo + this.tAnillo;
    this.polvo.rotation.y = t * 0.02; this.polvo.position.y = Math.sin(t * 0.3) * 0.05;
    this.composer.render();
  }
}
