// Barracón de dos plantas de una base militar: bloque caqui de hormigón, ventanas (algunas encendidas), puerta de acero
// en el centro de la fachada (+Z) con tejadillo, lámpara y rótulo. La hoja de la puerta es partes.hoja (bisagra a la
// izquierda; rotation.y negativa la abre hacia fuera). Fachada en z = fondo/2.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('base_barracon', {
  mundo: 'actual',
  desc: 'Barracón militar de 2 plantas (16 × 6 m, 6,6 de alto), caqui, con puerta de acero central (partes.hoja), lámpara y rótulo. Fachada a +Z.',
  op: { ancho: 16, fondo: 6, altoPiso: 3.1, color: '#c9b277', puerta: '#55708a', texto: 'COMPUTER CENTER', encendidas: 0.45, luz: true, semilla: 3 },
}, (o) => {
  const p = new Pieza('base_barracon', { tinta: 'edificio' });
  const r = util.azar(o.semilla), W = o.ancho, D = o.fondo, P = o.altoPiso, H = P * 2, zf = D / 2;
  const muro = tex.hormigon({ color: o.color, metros: 3, semilla: o.semilla });
  p.caja({ tam: [W, H, D], textura: muro });
  p.caja({ tam: [W + 0.06, 0.45, D + 0.06], color: util.tono(o.color, 0.62) });                  // zócalo
  p.caja({ tam: [W + 0.12, 0.16, D + 0.12], en: [0, P - 0.08, 0], color: util.tono(o.color, 0.8) });   // forjado
  p.caja({ tam: [W + 0.3, 0.45, D + 0.3], en: [0, H, 0], color: util.tono(o.color, 0.72) });        // pretil
  p.caja({ tam: [W - 0.2, 0.06, D - 0.2], en: [0, H + 0.3, 0], color: '#4a4c58', funde: true });
  // ventanas de la fachada (se salta la columna de la puerta)
  const n = 8, vano = W / n;
  for (let f = 0; f < 2; f++) for (let i = 0; i < n; i++) {
    const x = -W / 2 + (i + 0.5) * vano;
    if (Math.abs(x) < 1.3) continue;
    const y = f * P + 1.0;
    p.caja({ tam: [1.25, 1.25, 0.08], en: [x, y - 0.08, zf + 0.02], color: '#e9e4d2' });
    const luz = r() < o.encendidas;
    if (luz) p.plano({ tam: [1.05, 1.05], en: [x, y + 0.545, zf + 0.07], emite: '#ffd27a', fuerza: r.entre(1.4, 1.9), sombra: false, tinta: false });
    else p.plano({ tam: [1.05, 1.05], en: [x, y + 0.545, zf + 0.07], color: '#27365a', sombra: false, funde: true });
    p.caja({ tam: [0.05, 1.05, 0.04], en: [x, y + 0.02, zf + 0.09], color: '#e9e4d2', funde: true });
    p.caja({ tam: [1.4, 0.08, 0.2], en: [x, y - 0.12, zf + 0.1], color: util.tono(o.color, 0.7) });
  }
  // dos ventanas en cada costado
  for (const s of [-1, 1]) for (let f = 0; f < 2; f++) for (const u of [-1.4, 1.4]) {
    p.plano({ tam: [1.0, 1.0], en: [s * (W / 2 + 0.02), f * P + 1.55, u], gira: s * 90, ...(r() < o.encendidas ? { emite: '#ffd27a', fuerza: 1.5 } : { color: '#27365a' }), sombra: false, tinta: false });
  }
  // puerta de acero
  p.caja({ tam: [1.6, 2.45, 0.1], en: [0, 0, zf + 0.02], color: '#2e3442' });
  const hoja = p.parte('hoja', { en: [-0.6, 0.02, zf + 0.09] });
  hoja.caja({ tam: [1.2, 2.25, 0.07], en: [0.6, 0, 0], color: o.puerta });
  hoja.caja({ tam: [0.36, 0.5, 0.02], en: [0.6, 1.45, 0.04], color: '#9fd0f0', funde: true });
  hoja.caja({ tam: [0.9, 0.06, 0.03], en: [0.6, 0.9, 0.045], color: '#c9ced8', funde: true });   // barra antipánico
  hoja.esfera({ radio: 0.05, en: [1.05, 1.05, 0.06], color: '#f2c230' });
  // tejadillo, lámpara y rótulo
  p.caja({ tam: [2.4, 0.14, 1.1], en: [0, 2.62, zf + 0.55], color: util.tono(o.color, 0.6) });
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * 1.1, 2.7, zf + 1.05], [s * 1.1, 3.05, zf + 0.02]], radio: 0.025, lados: 5, curva: false, color: '#3a3d4a' });
  p.caja({ tam: [0.42, 0.08, 0.26], en: [0, 2.52, zf + 0.45], emite: '#fff1c4', fuerza: 3.2, sombra: false });
  if (o.luz) p.luz({ en: [0, 2.3, zf + 0.9], color: '#ffe0a8', fuerza: 2.2, alcance: 7 });
  if (o.texto) p.cartel({ texto: o.texto, tam: [3.6, 0.5], en: [0, 3.35, zf + 0.04], fondo: '#2c3a24', colorTexto: '#f6f0d8', borde: '#141a10' });
  // bajantes
  for (const s of [-1, 1]) p.cilindro({ radio: 0.06, alto: H + 0.2, lados: 8, en: [s * (W / 2 - 0.25), 0, zf + 0.1], color: '#7d8494' });
  return p.fin();
});
