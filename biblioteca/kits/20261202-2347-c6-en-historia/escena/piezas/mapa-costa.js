// Plató «mapa»: la costa de tierra firme vista desde el cielo: `mapa_playa` (la franja de arena ondulada con su espuma, a lo
// largo de X, en coordenadas del mundo: ponla en [0, 0, 0]) y `mapa_pueblo` (el pueblo viejo de casitas de adobe con sus
// patios; origen = centro del pueblo).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
import { ORILLA } from './mapa-comun.js';

const { tono, azar } = util;
export const orillaEn = (x) => ORILLA - 1 + 1.6 * Math.sin(x * 0.07) + 0.8 * Math.sin(x * 0.19 + 1);
const tierraEn = (x) => ORILLA + 10 + 2 * Math.sin(x * 0.09 + 2);

function franja(desde, hasta, X = 130, n = 70) {
  const a = [], b = [];
  for (let i = 0; i <= n; i++) { const x = -X + (2 * X * i) / n; a.push([x, desde(x)]); b.push([x, hasta(x)]); }
  return [...a, ...b.reverse()].map(([x, z]) => [x, -z]);
}

registrar('mapa_playa', {
  mundo: 'naturaleza',
  desc: 'Playa de la costa del mapa cenital: arena ondulada con orla de espuma y arena mojada, a lo largo de X; en coordenadas del mundo del plató.',
  op: { color: '#f0d58c' },
}, (o) => {
  const p = new Pieza('mapa_playa', { tinta: 'suelo' });
  const fl = { gira: [-90, 0, 0], fondo: 0.05, tinta: false, sombra: false };
  p.extrusion({ ...fl, forma: franja((x) => orillaEn(x) - 1.3, (x) => orillaEn(x) + 2), en: [0, 0.08, 0], color: '#f6fcff', emite: '#ffffff', fuerza: 0.25 });
  p.extrusion({ ...fl, forma: franja((x) => orillaEn(x) - 0.5, (x) => orillaEn(x) + 2.5), en: [0, 0.11, 0], color: '#d6bb7c' });
  p.extrusion({ ...fl, forma: franja((x) => orillaEn(x) + 0.4, tierraEn), en: [0, 0.14, 0], textura: tex.tierra({ color: o.color, metros: 4, piedras: 20, semilla: 7 }) });
  return p.fin();
});

registrar('mapa_pueblo', {
  mundo: 'medieval',
  desc: 'Pueblo viejo de la costa en miniatura (unos 50 × 22 m): casitas de adobe con azotea, tapias de patio y un pozo; deja libre el camino del centro (x = 0).',
  op: { ancho: 50, fondo: 22, n: 20, semilla: 4 },
}, (o) => {
  const p = new Pieza('mapa_pueblo', { tinta: 'edificio' });
  const r = azar(o.semilla), casas = [[5.5, 0.5]];   // el primero es el pozo
  for (let i = 0; i < 800 && casas.length < o.n + 1; i++) {
    const x = r.entre(-o.ancho / 2, o.ancho / 2), z = r.entre(-o.fondo / 2, o.fondo / 2);
    if (Math.abs(x) < 3.6) continue;
    if (casas.every(([a, b]) => Math.hypot(a - x, b - z) > 4.6)) casas.push([x, z]);
  }
  const colores = ['#e7cf9f', '#f1e0bd', '#d8b583', '#ecd6ab', '#f6ead0', '#cfa877'];
  for (const [x, z] of casas.slice(1)) {
    const w = r.entre(2.2, 3.4), d = r.entre(2.0, 3.0), h = r.entre(1.6, 2.6), g = r.entre(-12, 12), c = r.elige(colores);
    p.caja({ tam: [w, h, d], en: [x, 0, z], gira: g, color: c });
    p.caja({ tam: [w + 0.18, 0.14, d + 0.18], en: [x, h, z], gira: g, color: tono(c, 1.07), funde: true });
    if (r() < 0.5) { // patio con tapia
      const pz = z + d / 2 + 1.1;
      for (const [tx, tz, tw, td] of [[0, 1.1, w + 0.4, 0.22], [-(w / 2 + 0.1), 0, 0.22, 2.2], [w / 2 + 0.1, 0, 0.22, 2.2]]) p.caja({ tam: [tw, 0.7, td], en: [x + tx, 0, pz + tz], gira: g, color: tono(c, 0.92) });
    }
    if (r() < 0.3) p.caja({ tam: [w * 0.5, 0.06, d * 0.5], en: [x + w * 0.15, h + 0.7, z], gira: g, color: r.elige(['#e0703a', '#2fa3a0', '#c9a15a']) });
  }
  // el pozo de la plaza
  p.cilindro({ radio: 0.9, alto: 0.7, en: [5.5, 0, 0.5], lados: 12, color: '#bdb8ae' });
  p.cilindro({ radio: 0.6, alto: 0.05, en: [5.5, 0.66, 0.5], lados: 12, color: '#2b5f9e', funde: true });
  return p.fin();
});
