// rio_hojas: hojas de otoño que bajan con la corriente, rodean la roca y se quedan girando en el remanso de detrás.
// Marco propio: el origen es el centro de la roca, +X es aguas abajo (la corriente) y Z el través del río. Ponla con el
// mismo `en` que la roca y el mismo `gira` que el río. Todo es función pura de t (ciclos que se repiten).
import { Pieza, registrar } from '../motor/src/motor.js';

const COLORES = ['#e8452c', '#f28c1e', '#ffcf2e', '#f5a623', '#d8362f', '#ffd23f', '#e8602c', '#f7b733', '#ff7a2a', '#ffe14d'];

// Catmull-Rom por una lista de puntos [x, z]; k de 0 a 1 recorre todo el camino (tramos iguales).
function camino(p, k) {
  const n = p.length - 1, s = Math.min(n - 1e-6, Math.max(0, k * n)), i = Math.floor(s), u = s - i;
  const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)];
  const f = (j) => 0.5 * (2 * b[j] + (-a[j] + c[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * u * u * u);
  return [f(0), f(1)];
}
// El mismo camino recorrido a velocidad constante: k de 0 a 1 es la fracción de longitud.
function porLongitud(pts) {
  const N = 240, muestras = [], acum = [0];
  for (let i = 0; i <= N; i++) muestras.push(camino(pts, i / N));
  for (let i = 1; i <= N; i++) acum.push(acum[i - 1] + Math.hypot(muestras[i][0] - muestras[i - 1][0], muestras[i][1] - muestras[i - 1][1]));
  const total = acum[N];
  return (k) => {
    const d = Math.min(1, Math.max(0, k)) * total;
    let a = 0, b = N;
    while (b - a > 1) { const m = (a + b) >> 1; if (acum[m] < d) a = m; else b = m; }
    const u = (d - acum[a]) / Math.max(1e-9, acum[b] - acum[a]);
    return [muestras[a][0] + (muestras[b][0] - muestras[a][0]) * u, muestras[a][1] + (muestras[b][1] - muestras[a][1]) * u];
  };
}
const lim = (x) => Math.min(1, Math.max(0, x));
const suave = (x) => { const k = lim(x); return k * k * (3 - 2 * k); };
const mod = (a, b) => ((a % b) + b) % b;

registrar('rio_hojas', {
  mundo: 'comun',
  desc: 'Diez hojas de otoño (0,3 m) que bajan por el río, rodean la roca y se quedan girando en el remanso. Origen = centro de la roca; +X aguas abajo. partes.hoja0..9.',
  op: { tam: 0.3, centro: 2.6, separa: 0.48, arriba: -12, abajo: 9, vel: 1.5, semilla: 1 },
}, (o) => {
  const p = new Pieza('rio_hojas');
  const L = o.tam, W = L * 0.55;
  const forma = [];
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 2; const x = Math.cos(a) * L / 2, y = Math.sin(a) * W / 2 * (1 - 0.35 * Math.cos(a)) * (Math.abs(Math.cos(a)) > 0.92 ? 0.6 : 1); forma.push([x, y]); }

  for (let i = 0; i < 10; i++) {
    const h = p.parte('hoja' + i, { en: [0, 0.05 + i * 0.004, 0] });
    const col = COLORES[i % COLORES.length];
    h.extrusion({ forma, fondo: 0.012, gira: [-90, 0, 0], en: [0, 0, 0], color: col });
    h.caja({ tam: [L * 0.82, 0.006, 0.018], en: [0, 0.012, 0], color: '#8a3a16', tinta: false, sombra: false });
    h.caja({ tam: [L * 0.22, 0.012, 0.022], en: [-L * 0.6, 0.004, 0], color: '#7a4a20', tinta: false });

  }
  // Las dos corrientes de vuelta detrás de la roca: +Z gira en un sentido y −Z en el otro (como en un río de verdad).
  const C = (s) => [o.centro, s * o.separa];
  // Hojas que se quedan: 3 fijas girando siempre, 5 que llegan, giran un rato y se van; 2 que pasan de largo.
  const plan = [
    { tipo: 'fija', s: 1, r: 0.36, f: 0.0 }, { tipo: 'fija', s: -1, r: 0.42, f: 2.2 }, { tipo: 'fija', s: 1, r: 0.5, f: 3.6 },
    { tipo: 'llega', s: -1, z0: -0.5, llega: 39.4 }, { tipo: 'llega', s: 1, z0: 0.6, llega: 41.2 }, { tipo: 'llega', s: -1, z0: -0.3, llega: 44.3 },
    { tipo: 'llega', s: 1, z0: 0.3, llega: 49.1 }, { tipo: 'llega', s: -1, z0: -0.8, llega: 53.9 },
    { tipo: 'pasa', z0: 2.05, f: 0.0 }, { tipo: 'pasa', z0: -1.9, f: 5.1 },
  ];
  const TA = (2.6 - o.arriba) / o.vel, TG = 12, TS = 6, P = TA + TG + TS;   // llegar, girar, salir
  const giro = (s, r, th) => [C(s)[0] + Math.cos(th) * r, C(s)[1] + Math.sin(th) * r];
  const pon = (g, x, z, rot, k) => { g.position.x = x; g.position.z = z; g.rotation.y = rot; g.scale.setScalar(Math.max(0.001, k)); g.visible = k > 0.01; };
  // Caminos fijos de cada hoja que llega (entrada y salida), recorridos a velocidad constante.
  const r0 = 0.5;
  for (const [i, q] of plan.entries()) {
    if (q.tipo !== 'llega') continue;
    const s = q.s, w = s === 1 ? -1.05 : 1.05;
    q.w = w; q.th0 = s === 1 ? Math.PI / 2 : -Math.PI / 2;      // entra por fuera de su remolino, yendo aguas abajo
    const ent = giro(s, r0, q.th0);
    q.entra = porLongitud([[o.arriba - 1, q.z0], [o.arriba, q.z0], [-3.2, q.z0 * 1.2 + s * 0.3], [-1.3, s * 1.45], [0.3, s * 1.62], [1.6, s * 1.25], ent, [ent[0] + 0.5, ent[1] - s * 0.05]].slice(0, 7));
    q.thF = q.th0 + w * TG; q.rF = r0 - 0.14 + 0.04 * Math.sin(TG * 1.3 + i);
    const a = giro(s, q.rF, q.thF), b = giro(s, q.rF + 0.45, q.thF + w * 0.7);
    q.sale = porLongitud([a, b, [C(s)[0] + 1.5, s * 1.35], [4.5, s * 1.95], [o.abajo, s * 2.2]]);
  }
  p.anima((t, g) => {
    const P_ = g.userData.partes;
    plan.forEach((q, i) => {
      const h = P_['hoja' + i];
      const w = q.s === 1 ? -1.05 : 1.05;   // velocidad angular (rad/s): +Z en sentido horario, −Z al revés
      if (q.tipo === 'fija') {
        const th = q.f + t * w * (0.55 / q.r) * 0.5, r = q.r + 0.05 * Math.sin(t * 0.9 + q.f);
        const [x, z] = giro(q.s, r, th);
        pon(h, x, z, -th * 1.6 + q.f, 1);
        return;
      }
      if (q.tipo === 'pasa') {
        const T = (o.abajo - o.arriba) / (o.vel * 1.25), tau = mod(t + q.f, T), x = o.arriba + tau * o.vel * 1.25;
        const z = q.z0 + Math.sign(q.z0) * 0.45 * Math.exp(-(((x - 0.3) / 1.6) ** 2)) + 0.12 * Math.sin(tau * 1.7 + q.f);
        pon(h, x, z, q.f + tau * 0.9, suave(tau / 0.8) * suave((T - tau) / 0.8));
        return;
      }
      // llega: el ciclo está fijado para que entre en el remanso en t = q.llega (y cada P segundos)
      const tau = mod(t - (q.llega - TA), P);
      let x, z, rot, k = 1;
      const spin = (i * 1.3) + tau * 0.8;
      if (tau < TA) {
        [x, z] = q.entra(tau / TA);
        rot = spin; k = suave(tau / 0.8);
      } else if (tau < TA + TG) {
        const d = tau - TA, th = q.th0 + q.w * d, r = r0 - 0.14 * suave(d / 3) + 0.04 * Math.sin(d * 1.3 + i);
        [x, z] = giro(q.s, r, th); rot = spin - (th - q.th0) * 1.6;
      } else {
        const d = tau - TA - TG;
        [x, z] = q.sale(d / TS);
        rot = spin - (q.thF - q.th0) * 1.6; k = suave((TS - d) / 0.8);
      }
      pon(h, x, z, rot, k);
    });
  });
  return p.fin();
});
