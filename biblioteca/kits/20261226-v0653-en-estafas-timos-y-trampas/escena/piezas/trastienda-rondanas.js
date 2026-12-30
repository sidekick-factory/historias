// Rondanas (arandelas) de acero: montón de discos plateados con agujero, del tamaño de medio dólar (aquí algo exagerado
// para que se vean). `barril: true` lo pone rebosando de un barril abierto. Mira a +Z; el origen es el centro de la base.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const PLATA = '#a9bbd2';

function disco(R, n = 14) {
  const f = [], h = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; f.push([Math.cos(a) * R, Math.sin(a) * R]); }
  for (let i = 0; i < 8; i++) { const a = -(i / 8) * Math.PI * 2; h.push([Math.cos(a) * R * 0.42, Math.sin(a) * R * 0.42]); }
  return { forma: f, agujeros: [h] };
}

/** Pone un montón de rondanas en la pieza `p`: `radioMonton` m de radio, `altoMonton` m de cúpula, base en y = `y0`. */
export function montonRondanas(p, { n = 40, R = 0.04, radioMonton = 0.3, altoMonton = 0.18, y0 = 0, centro = [0, 0], semilla = 1, brillo = 0.14 } = {}) {
  const r = util.azar(semilla);
  const d = disco(R);
  const lista = [];
  for (let i = 0; i < n; i++) {
    // espiral de girasol: reparto parejo en el círculo; las del centro, más altas
    const rho = Math.sqrt((i + 0.5) / n) * radioMonton, a = i * 2.39996;
    const x = Math.cos(a) * rho + r.entre(-0.01, 0.01), z = Math.sin(a) * rho + r.entre(-0.01, 0.01);
    const k = 1 - (rho / radioMonton) ** 2;
    lista.push({ x, z, y: y0 + 0.012 + altoMonton * Math.pow(k, 0.8) + r.entre(0, 0.02) });
  }
  lista.sort((u, v) => u.y - v.y);
  for (const q of lista) {
    const incl = r.entre(8, 38), dir = r.entre(0, 360);
    p.extrusion({
      ...d, fondo: 0.014, bisel: 0.003, en: [centro[0] + q.x, q.y, centro[1] + q.z],
      gira: [-90 + (Math.cos(dir * 0.01745) * incl), r.entre(0, 360), Math.sin(dir * 0.01745) * incl],
      color: r() < 0.25 ? '#8fa2bb' : PLATA, emite: '#b9d0ee', fuerza: brillo,
    });
    // el destello del acero: una chispa blanca en el canto de una de cada tres
    if (r() < 0.4) p.esfera({ radio: 0.0075, lados: 6, en: [centro[0] + q.x + r.entre(-R, R) * 0.7, q.y + 0.012, centro[1] + q.z + r.entre(-R, R) * 0.7], color: '#ffffff', emite: '#ffffff', fuerza: 3, tinta: false, sombra: false });
  }
}

registrar('trastienda_rondanas', {
  mundo: 'dinero',
  desc: 'Montón de rondanas de acero brillantes (discos plateados con agujero). `barril: true` = barril abierto rebosante; `n` = cuántas.',
  op: { n: 46, radio: 0.04, ancho: 0.34, alto: 0.2, barril: true, color: '#8a5a34' },
}, (o) => {
  const p = new Pieza('trastienda_rondanas');
  let y0 = 0;
  if (o.barril) {
    const H = 0.78, Rb = 0.36;
    p.cilindro({ radio: Rb * 0.92, radio2: Rb, alto: H, lados: 16, color: o.color });
    p.cilindro({ radio: Rb * 0.945, alto: 0.05, lados: 16, en: [0, 0.14, 0], color: '#4a4a60', radio2: Rb * 0.945 });
    p.cilindro({ radio: Rb * 1.0, alto: 0.05, lados: 16, en: [0, H - 0.2, 0], color: '#4a4a60', radio2: Rb * 1.0 });
    p.cilindro({ radio: Rb * 0.97, alto: 0.04, lados: 16, en: [0, H - 0.04, 0], color: '#6a6a82', radio2: Rb });
    p.cilindro({ radio: Rb * 0.9, alto: 0.01, lados: 16, en: [0, H - 0.03, 0], color: '#2a1d14' });
    y0 = H - 0.02;
  }
  montonRondanas(p, { n: o.n, R: o.radio, radioMonton: o.ancho, altoMonton: o.alto, y0, semilla: 3 });
  return p.fin();
});
