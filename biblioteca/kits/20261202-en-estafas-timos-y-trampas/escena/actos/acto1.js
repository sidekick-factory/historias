// acto1 · gancho y situación (planos 1–5, p0–p42, 0,00–12,56 s). Plan en ../../planos.md.
import '../piezas/sobre.js';
import { hacer, THREE } from '../motor/src/motor.js';
import { T, rampa, suave, lleva, limita } from '../ayudas.js';

// ---------- azar con semilla (función pura) ----------
const R = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const mezcla = (a, b, k) => a.map((v, j) => v + (b[j] - v) * k);

// ---------- plano 2: el sobre que sale de la pantalla ----------
function sobreDelCuarto(plato) {
  let p = plato.piezas.sobre_acto1;
  if (!p) {
    p = plato.pon(['sobre', { id: 'sobre_acto1', en: [0, 1.3, -1.6] }]);
    plato.reposo(p, { visible: false });
  }
  return p;
}

// ---------- plano 3: la nube de cientos de sobres (instanciados, una malla por material) ----------
const N = 220;
const SALIDA = [2.4, 26.5, 30];          // donde aparece el sobre que viene del plano 2 (delante de la cámara)
// fachadas con ventanas: [x0, x1, y0, y1, z0, z1] (una de las dos medidas fijas = la cara de la fachada)
const FACHADAS = [
  [-7, 7, 2.5, 18, -12.3, -12.3],        // edificio de la pantalla
  [-23, -11.5, 2.5, 24, -10.8, -10.8],   // fondo izquierda
  [11.5, 22.5, 2.5, 27, -10.3, -10.3],   // fondo derecha
  [-14.3, -14.3, 2.5, 15, -4, 10],       // lateral izquierdo
  [14.3, 14.3, 2.5, 21, -6, 10],         // lateral derecho
];
const DESTINOS = Array.from({ length: N }, (_, i) => {
  const f = FACHADAS[Math.floor(R(i, 2) * FACHADAS.length)];
  const piso = Math.floor(f[2] / 3.2 + R(i, 3) * ((f[3] - f[2]) / 3.2));
  return [f[0] + (f[1] - f[0]) * R(i, 4), (piso + 0.5) * 3.2, f[4] + (f[5] - f[4]) * R(i, 5)];
});

function nube(plato) {
  let g = plato.piezas.nube_acto1;
  if (g) return g;
  const muestra = hacer('sobre', {});
  muestra.updateMatrixWorld(true);
  const grupo = new THREE.Group(); grupo.name = 'nube×' + N;
  const bases = [];
  muestra.traverse((x) => {
    if (!x.isMesh) return;
    const im = new THREE.InstancedMesh(x.geometry, x.material, N);
    im.castShadow = false; im.receiveShadow = false; im.layers.mask = x.layers.mask; im.renderOrder = x.renderOrder;
    im.userData = { tinta: x.userData.tinta, tids: (x.userData.tids || 1) + N * 3 };
    im.frustumCulled = false;
    bases.push(x.matrixWorld.clone());
    grupo.add(im);
  });
  grupo.userData.bases = bases;
  g = plato.pon([() => grupo, { id: 'nube_acto1' }]);
  plato.reposo(g, { visible: false });
  return g;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ');
const _p = new THREE.Vector3(), _s = new THREE.Vector3();

function vuela(g, t, cam) {
  g.visible = true;
  const t20 = T('p20');
  const ims = g.children, bases = g.userData.bases;
  for (let i = 0; i < N; i++) {
    const t0 = t20 + 0.12 + (i === 0 ? 0 : 0.05 + 1.4 * R(i, 1));
    const dur = 0.75 + 0.55 * R(i, 6);
    const k = limita((t - t0) / dur);
    let pos, esc;
    if (t < t0) {
      pos = SALIDA; esc = i === 0 ? 3.2 : 0;     // antes de salir, solo se ve el primero
    } else {
      const d = DESTINOS[i];
      const medio = [SALIDA[0] + (d[0] - SALIDA[0]) * 0.45 + (R(i, 7) - 0.5) * 22, SALIDA[1] + 0.5 + R(i, 8) * 3, SALIDA[2] + (d[2] - SALIDA[2]) * 0.45];
      const e = k * k * (3 - 2 * k) * 0.6 + k * 0.4;
      pos = e < 0.5 ? mezcla(SALIDA, medio, e * 2) : mezcla(medio, d, (e - 0.5) * 2);
      const nace = limita((t - t0) / 0.12);
      const entra = 1 - limita((k - 0.85) / 0.15);
      esc = (i === 0 ? 3.2 : 1.6 + R(i, 9) * 0.6) * (i === 0 ? 1 : nace) * entra;
    }
    const dx = cam.position.x - pos[0], dy = cam.position.y - pos[1], dz = cam.position.z - pos[2];
    const yaw = Math.atan2(dx, dz), pitch = Math.atan2(dy, Math.hypot(dx, dz));
    _e.set(-pitch * 0.85 + Math.sin(t * 7 + i) * 0.25, yaw + Math.sin(t * 5 + i * 2) * 0.35, Math.sin(t * 9 + i * 3) * 0.45, 'YXZ');
    _q.setFromEuler(_e);
    _p.set(pos[0], pos[1], pos[2]);
    _s.setScalar(Math.max(esc, 1e-4));
    _m.compose(_p, _q, _s);
    for (let m = 0; m < ims.length; m++) ims[m].setMatrixAt(i, _m.clone().multiply(bases[m]));
  }
  for (const im of ims) im.instanceMatrix.needsUpdate = true;
}

export default [
  // ---- 1 · p0–p12 · «He wrote the dumbest scam email ever, and made it dumb on purpose.» ----
  {
    plato: 'cuarto', de: 0,
    camara: [
      { pos: [-0.2, 1.5, 1.7], mira: [-0.35, 1.32, -1.4], focal: 28, empuje: 0.1 },
      { t: 'p3', a: 'timador', plano: 'medio', lado: 30, focal: 40, desplaza: [-0.12, 0], empuje: 0.06 },
    ],
    actores: {
      timador: {
        en: [-1.05, 0, -1.15], mira: 'der', pose: 'teclear', expresion: 'pillo', cara: [0.6, -0.1],
        acciones: [
          { t: 'p3', bote: true, expresion: 'risa' },                  // «dumbest»: se ríe de lo que escribe
          { t: 'p5', expresion: 'pillo' },
          { t: 'p10', cara: [-0.1, 0.05], expresion: 'guino', pose: 'jarras' },   // «dumb»: se vuelve a cámara y guiña
        ],
      },
    },
    efectos: [
      { tipo: 'chispas', en: [-0.75, 0.85, -1.3], t: 'p3', escala: 0.8 },
      { tipo: 'bombilla', sobre: 'timador', t: 'p11' },
    ],
  },

  // ---- 2 · p13–p19 · «You see, his plan is one email,» ----
  {
    plato: 'cuarto', de: 'p13',
    camara: [
      { pos: [0.35, 0.98, -0.45], mira: [-0.1, 1.38, -1.7], focal: 26, empuje: 0.07 },   // baja, junto al teclado
    ],
    actores: {
      timador: {
        en: [-1.05, 0, -1.15], mira: 'der', pose: 'teclear', expresion: 'pillo', cara: [0.6, -0.1],
        acciones: [
          { t: 'p16', bote: true },                                     // «plan»: pulsa la tecla
          { t: 'p17', pose: 'senalar', expresion: 'contento', cara: [0.7, 0.1] },   // señala la pantalla: ¡ahí va!
        ],
      },
    },
    efectos: [
      { tipo: 'destello', en: [0, 1.45, -1.6], t: 'p18', escala: 1.4 },
      { tipo: 'velocidad', en: [0, 1.45, -1.3], t: 'p19', dur: 0.7, escala: 1.2 },
    ],
    alFotograma(_, { t, plato, camara }) {
      const p = sobreDelCuarto(plato);
      if (t < T('p18')) return;
      const sale = suave(t, 'p18', 'p18+0.25');
      const ida = rampa(t, 'p19', 'p20');
      const a = [0, 1.42, -1.6];
      const fwd = new THREE.Vector3(); camara.getWorldDirection(fwd);
      const b = [camara.position.x + fwd.x * 0.32, camara.position.y + fwd.y * 0.32 - 0.03, camara.position.z + fwd.z * 0.32];
      const e = ida * ida;
      lleva(p, mezcla(a, b, e), { camara, escala: 1.3 * sale, gira: [-8 + 8 * e, 0, Math.sin(t * 9) * 10 * (1 - e)] });
    },
  },

  // ---- 3 · p20–p24 · «sent to millions of strangers.» ----
  {
    plato: 'ciudad', de: 'p20', luz: 'noche', multitudes: [],
    transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [3, 27, 40], mira: [0, 18, -14], focal: 24, empuje: 0.02 },
      { t: 'p20+0.15', pos: [4, 40, 44], mira: [0, 13, -16], focal: 24, mov: 'suave', dur: 1.6, empuje: 0.02 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [-3, 11.2, -12.2], t: 'p22', escala: 8, dur: 1.6 },
      { tipo: 'brillos', en: [-14.2, 8, 3], t: 'p22+0.3', escala: 8, dur: 1.4 },
      { tipo: 'brillos', en: [16, 17.6, -10.2], t: 'p23', escala: 9, dur: 1.2 },
      { tipo: 'brillos', en: [14.2, 11.2, 0], t: 'p24', escala: 8, dur: 1 },
      { tipo: 'brillos', en: [3.5, 5, -12.2], t: 'p24+0.2', escala: 8, dur: 0.9 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      if (piezas.pantallon) piezas.pantallon.visible = false;   // el «LOL» es del plano 11: aquí aún no
      vuela(nube(plato), t, camara);
    },
  },

  // ---- 4 · p25–p34 · «"Dear friend, I am a prince with thirty million dollars.» ----
  {
    plato: 'palacio', de: 'p25', transicion: 'fundido',
    camara: [
      { pos: [0, 1.6, 2.6], mira: [0, 1.2, -2.25], focal: 32, empuje: 0.05 },
      { t: 'p32', pos: [1.3, 1.75, 0.9], mira: [0.55, 0.85, -2.1], focal: 32, empuje: 0.07 },
    ],
    actores: {
      principe: {
        en: 'principe', mira: 'der', pose: 'saludar', expresion: 'orgulloso', cara: [0, 0.05], habla: ['p25', 'p34f'],
        acciones: [
          { t: 'p26', bote: true, expresion: 'contento' },              // «friend»
          { t: 'p30', pose: 'jarras', expresion: 'orgulloso', bote: true },   // «prince»
          { t: 'p32', pose: 'abrir', expresion: 'codicia' },            // «thirty million»: enseña el oro
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [1.35, 0.7, -1.8], t: 'p33', escala: 1.4, n: 7, dur: 1.4 },
    ],
  },

  // ---- 5 · p35–p42 · «Send a small fee, and half is yours."» ----
  {
    plato: 'palacio', de: 'p35',
    camara: [
      { a: 'principe', plano: 'medio', lado: -8, focal: 50, empuje: 0.07 },
      { t: 'p40', pos: [0.95, 2.45, 1.5], mira: [0.45, 0.3, -1.3], focal: 32, empuje: 0.08 },
    ],
    actores: {
      principe: {
        en: 'principe', mira: 'der', pose: 'llamar', expresion: 'codicia', cara: [0, 0.05], habla: ['p35', 'p42f'],
        acciones: [
          { t: 'p37', bote: true, expresion: 'pillo' },                 // «small»
          { t: 'p40', pose: 'empujar', expresion: 'contento' },         // «half»: empuja el oro hacia cámara
          { t: 'p42', pose: 'ofrecer', expresion: 'risa' },             // «yours»
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [0.85, 0.6, -1.3], t: 'p40+0.15', n: 14 },
      { tipo: 'brillos', en: [0.85, 0.7, -1.2], t: 'p41', escala: 1.2, dur: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p40', 'p41');
      if (k > 0) piezas.oro2.position.set(1.35 - 0.5 * k, 0.01, -1.95 + 0.7 * k);
    },
  },
];
