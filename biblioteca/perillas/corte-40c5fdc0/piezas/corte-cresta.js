// corte_cresta: la barra de arena escondida, vista en corte. Un lomo alargado (a lo largo de Z, hacia el fondo) que sube
// `alto` m desde el fondo del mar; su cara del corte (z = 0 local, mirando a +Z) enseña las capas de arena, con conchas y
// guijarros metidos. Origen = centro de la BASE en la cara del corte: ponla con `en: [0, -6, zCorte]` y crece con escala y
// desde el fondo. Cada capa es una parte (`capa1` abajo … `capa6` arriba), con el pivote en su base.
//   g.userData.crece(k)   k de 0 a 1: las capas salen una a una, de abajo arriba (cada una crece en altura en su turno).
import { Pieza, registrar } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';

const { azar, tono } = util;

// Perfil de campana: cima plana de ±cima m, hombros redondos, falda que se abre hasta ±base en el fondo.
const P = 2, Q = 2.2;
/** Medio ancho de la cresta a una altura `y` sobre su base (0 = fondo, alto = cima). */
export function anchoCresta(y, { alto = 6, cima = 1.2, base = 4.4 } = {}) {
  const v = Math.min(1, Math.max(0, y / alto));
  return cima + (base - cima) * Math.pow(Math.max(0, 1 - Math.pow(v, 1 / Q)), 1 / P);
}
/** Altura de la superficie de la cresta (sobre su base) a una distancia x del eje. */
export function alturaCresta(x, { alto = 6, cima = 1.2, base = 4.4 } = {}) {
  const a = Math.abs(x);
  if (a <= cima) return alto;
  if (a >= base) return 0;
  const s = (a - cima) / (base - cima);
  return alto * Math.pow(1 - Math.pow(s, P), Q);
}

const COLORES = ['#d6923c', '#efb853', '#d99c45', '#f4c867', '#e3a94c', '#fad883'];

registrar('corte_cresta', {
  mundo: 'comun',
  desc: 'Cresta de arena en corte (8,8 m de base, cima plana de 2,4 m, 6 de alto, 3,5 hacia el fondo) con seis capas de color en la cara del corte (+Z). Origen en el centro de la base, en la cara. partes.capa1..capa6; userData.crece(k).',
  op: { alto: 6, cima: 1.2, base: 4.4, largo: 3.5, capas: 6, colores: COLORES, semilla: 3 },
}, (o) => {
  const p = new Pieza('corte_cresta', { tinta: 'edificio' });
  const r = azar(o.semilla), H = o.alto, n = o.capas, dh = H / n, L = o.largo;
  const hw = (y) => anchoCresta(y, o);
  const capas = [];
  for (let i = 0; i < n; i++) {
    const y0 = i * dh, y1 = (i + 1) * dh;
    const parte = p.parte(`capa${i + 1}`, { en: [0, y0, 0] });
    capas.push(parte);
    // bordes de la capa: ondulados en la cara (la onda se apaga al llegar a las faldas); la última acaba en la cima plana
    const onda = (yb, k) => (x) => {
      if (k === 0 || k === n) return yb;
      const h = hw(yb), t = Math.max(0, 1 - (x / h) * (x / h));
      return yb + 0.13 * t * Math.sin(x * 1.35 + k * 1.9);
    };
    const abajo = onda(y0, i), arriba = onda(y1, i + 1);
    const M = 14, forma = [];
    const hb = hw(y0), ht = hw(y1);
    for (let k = 0; k <= M; k++) { const x = -hb + (2 * hb * k) / M; forma.push([x, abajo(x) - y0]); }
    const K = 8, ys = [];
    for (let k = 1; k < K; k++) ys.push(y0 + dh * (1 - (1 - k / K) * (1 - k / K)));
    for (const y of ys) forma.push([hw(y), y - y0]);
    for (let k = M; k >= 0; k--) { const x = -ht + (2 * ht * k) / M; forma.push([x, arriba(x) - y0]); }
    for (const y of ys.slice().reverse()) forma.push([-hw(y), y - y0]);
    const col = o.colores[i % o.colores.length];
    parte.extrusion({ forma, fondo: L, en: [0, 0, -L / 2], color: col });
    // lo metido en la arena, en la cara del corte (1 cm por delante)
    const m = 3 + Math.floor(r() * 3);
    for (let k = 0; k < m; k++) {
      const yy = r.entre(0.2, dh - 0.2), lim = hw(y0 + yy) - 0.35;
      if (lim < 0.3) continue;
      const x = r.entre(-lim, lim);
      const t = r();
      if (t < 0.4) { // concha: abanico claro
        parte.esfera({ radio: 0.075, lados: 8, en: [x, yy, 0.0], escala: [1.3, 0.85, 0.3], color: r() < 0.5 ? '#fff2dc' : '#ffc9d6', sombra: false });
      } else if (t < 0.8) { // guijarro
        parte.esfera({ radio: r.entre(0.06, 0.11), lados: 7, plana: true, en: [x, yy, 0.0], escala: [1.3, 0.8, 0.3], color: tono(col, r.entre(0.55, 0.7)), sombra: false });
      } else { // veta fina
        parte.caja({ tam: [r.entre(0.5, 1.1), 0.035, 0.02], centro: true, en: [x, yy, 0.012], gira: [0, 0, r.entre(-6, 6)], color: tono(col, 1.14), tinta: false, sombra: false });
      }
    }
  }
  const g = p.fin();
  const partes = capas.map((_, i) => g.userData.partes[`capa${i + 1}`]);
  g.userData.crece = (k) => {
    partes.forEach((c, i) => {
      const s = Math.min(1, Math.max(0, k * n - i));
      c.visible = s > 0;
      c.scale.y = Math.max(0.001, s);
    });
  };
  return g;
});
