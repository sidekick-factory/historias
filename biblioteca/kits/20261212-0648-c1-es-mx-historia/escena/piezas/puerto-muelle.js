// puerto_muelle — muelle de tablones nevado sobre pilotes, con barandilla opcional, norayas y cuerdas (Boston, 1776).
// La cubierta queda a 0,4 m; `x0..x1` y `z0..z1` son sus bordes. `baranda`: z de la barandilla (o null).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('puerto_muelle', { mundo: 'comun', desc: 'Muelle de tablones nevado sobre pilotes (cubierta a 0,4 m). `x0,x1,z0,z1`, `baranda` (z) o null, `nieve`: 0..1.', op: { x0: -7, x1: 5, z0: 0, z1: 6, baranda: null, nieve: 1, semilla: 1 } }, (o) => {
  const p = new Pieza('puerto_muelle');
  const r = azar(o.semilla + 5);
  const W = o.x1 - o.x0, D = o.z1 - o.z0, cx = (o.x0 + o.x1) / 2, cz = (o.z0 + o.z1) / 2;
  const MAD = '#9a6a3a', OSC = '#5e3d22', NIEVE = '#f1f6ff';
  // cubierta de tablones y vigas debajo
  p.caja({ tam: [W, 0.16, D], en: [cx, 0.24, cz], textura: tex.tablones({ color: '#a8743f' }) });
  for (const z of [o.z0 + 0.2, o.z1 - 0.2]) p.caja({ tam: [W + 0.1, 0.2, 0.22], en: [cx, 0.02, z], color: OSC });
  // pilotes
  for (let x = o.x0 + 0.3; x <= o.x1 - 0.2; x += 2) for (const z of [o.z0 + 0.25, o.z1 - 0.25]) {
    const alto = 1.75 + r.entre(-0.1, 0.05);
    p.cilindro({ radio: 0.17, alto, lados: 8, en: [x, -1.5, z], color: tono(OSC, r.entre(0.9, 1.1)), plana: true });
  }
  // nieve sobre la cubierta: manchas irregulares, dejando ver los tablones al centro
  if (o.nieve > 0) {
    const n = Math.round(W * D * 0.45 * o.nieve);
    for (let i = 0; i < n; i++) {
      const w = r.entre(0.35, 0.95), d = r.entre(0.25, 0.7);
      const x = Math.min(o.x1 - w, Math.max(o.x0 + w, r.entre(o.x0, o.x1))), z = Math.min(o.z1 - d, Math.max(o.z0 + d, r.entre(o.z0, o.z1)));
      p.esfera({ radio: 1, media: true, achata: 0.06 + 0.02 * (i % 3), lados: 10, escala: [w, 1, d], gira: r.entre(0, 180), en: [x, 0.395 + 0.003 * (i % 4), z], color: i % 2 ? NIEVE : '#e3ecfb', tinta: false, sombra: false });
    }
    // borde de nieve a lo largo del lado de delante
    p.caja({ tam: [W, 0.035, 0.3], en: [cx, 0.4, o.z1 - 0.18], color: NIEVE, tinta: false });
  }
  // norayas en el borde de delante
  for (const x of [o.x0 + 1.0, o.x1 - 1.2]) {
    p.cilindro({ radio: 0.14, alto: 0.34, lados: 8, en: [x, 0.4, o.z1 - 0.45], color: '#2f3340' });
    p.esfera({ radio: 0.19, achata: 0.5, en: [x, 0.76, o.z1 - 0.45], color: '#3d4150' });
    p.esfera({ radio: 0.17, achata: 0.5, en: [x, 0.82, o.z1 - 0.45], color: NIEVE, tinta: false });
  }
  // barandilla
  if (o.baranda != null) {
    const z = o.baranda;
    const xs = []; for (let x = o.x0 + 0.2; x <= o.x1 - 0.1; x += 1.5) xs.push(x);
    for (const x of xs) {
      p.caja({ tam: [0.13, 0.95, 0.13], en: [x, 0.4, z], color: MAD });
      p.caja({ tam: [0.16, 0.05, 0.16], en: [x, 1.35, z], color: NIEVE, tinta: false });
    }
    const a = xs[0], b = xs[xs.length - 1];
    p.caja({ tam: [b - a + 0.2, 0.1, 0.12], en: [(a + b) / 2, 1.25, z], color: '#8a5a33' });
    p.caja({ tam: [b - a + 0.2, 0.07, 0.1], en: [(a + b) / 2, 0.85, z], color: '#8a5a33' });
    p.caja({ tam: [b - a + 0.2, 0.035, 0.15], en: [(a + b) / 2, 1.35, z], color: NIEVE, tinta: false });
  }
  return p.fin();
});

function tono(hex, k) { const n = parseInt(hex.slice(1), 16); const c = (v) => Math.max(0, Math.min(255, Math.round(v * k))); return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => c(v).toString(16).padStart(2, '0')).join(''); }
