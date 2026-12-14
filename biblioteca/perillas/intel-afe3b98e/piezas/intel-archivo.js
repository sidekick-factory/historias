// intel_archivo: archivador metálico de 4 cajones (0,5 × 0,62 m, 1,44 de alto) con el cajón de arriba animable.
// partes.cajon: su position.z es lo que sale (0 = cerrado; 0,4 = abierto con carpetas a la vista). `abierto` lo deja así de entrada.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('intel_archivo', { mundo: 'actual', desc: 'Archivador de 4 cajones; partes.cajon (el de arriba) se desliza en Z y, abierto, enseña carpetas.', op: { color: '#7d8bab', abierto: 0, cajones: 4 } }, (o) => {
  const p = new Pieza('intel_archivo');
  const w = 0.5, d = 0.62, ch = 0.34, n = o.cajones, h = n * ch + 0.08;
  p.caja({ tam: [w, h, d], color: o.color });
  p.caja({ tam: [w + 0.03, 0.03, d + 0.03], en: [0, h, 0], color: tono(o.color, 0.78) });
  p.caja({ tam: [w + 0.02, 0.05, d + 0.02], en: [0, 0, 0], color: tono(o.color, 0.6) });
  const frente = (y, c) => {
    p.caja({ tam: [w - 0.05, ch - 0.04, 0.03], en: [0, y, d / 2], color: c });
    p.caja({ tam: [0.16, 0.026, 0.035], en: [0, y + ch * 0.62, d / 2 + 0.03], color: '#2c2f3c' });
    p.caja({ tam: [0.1, 0.06, 0.008], en: [0, y + ch * 0.25, d / 2 + 0.031], color: '#f6f3ea', funde: true });
  };
  for (let i = 0; i < n - 1; i++) frente(0.06 + i * ch, tono(o.color, i % 2 ? 1.12 : 1.04));
  const yTop = 0.06 + (n - 1) * ch;
  // el hueco oscuro que queda al abrir el cajón de arriba
  p.caja({ tam: [w - 0.05, ch - 0.04, 0.012], en: [0, yTop, d / 2 + 0.002], color: '#151827' });
  const c = p.parte('cajon', { en: [0, yTop, o.abierto] });
  c.caja({ tam: [w - 0.05, ch - 0.04, 0.03], en: [0, 0, d / 2 + 0.016], color: tono(o.color, 1.12) });
  c.caja({ tam: [0.16, 0.026, 0.035], en: [0, ch * 0.62, d / 2 + 0.05], color: '#2c2f3c' });
  c.caja({ tam: [0.1, 0.06, 0.008], en: [0, ch * 0.25, d / 2 + 0.051], color: '#f6f3ea', funde: true });
  // bandeja con carpetas (queda dentro del cuerpo mientras está cerrado)
  const bw = w - 0.1, bd = d - 0.06;
  c.caja({ tam: [bw, 0.02, bd], en: [0, 0.01, 0], color: '#444a5e' });
  for (const s of [-1, 1]) c.caja({ tam: [0.02, ch - 0.08, bd], en: [s * (bw / 2 - 0.01), 0.01, 0], color: '#444a5e', funde: true });
  c.caja({ tam: [bw, ch - 0.08, 0.02], en: [0, 0.01, -bd / 2 + 0.01], color: '#444a5e', funde: true });
  const cols = ['#e8c86a', '#f3ead7', '#6aa0d6', '#e8c86a', '#e0793a', '#f3ead7', '#e8c86a'];
  for (let i = 0; i < 7; i++) c.caja({ tam: [bw - 0.04, 0.27 - (i % 3) * 0.02, 0.014], en: [0, 0.03, d / 2 - 0.1 - i * 0.065], gira: [(i % 2 ? 4 : -3), 0, 0], color: cols[i], tinta: false });
  return p.fin();
});
