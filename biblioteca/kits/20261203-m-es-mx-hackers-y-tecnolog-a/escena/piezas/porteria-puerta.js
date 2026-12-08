// Puerta del vestíbulo: marco, interior (oscuro o luminoso), hoja(s) con placa; opcional cadenas + candado y luz saliendo.
// En local: origen en el centro de la base de la puerta, pegada a la pared (z = 0), mira a +Z.
// partes.hoja (bisagra a la izquierda; abre con rotation.y NEGATIVA = hacia la cámara) y, si `doble`, partes.hoja_der (rotation.y POSITIVA).
import { Pieza, registrar, texturaPropia, util } from '../motor/src/motor.js';

const { tono } = util;
const METAL = '#9aa6c0', ORO = '#f2d64a';

registrar('porteria_puerta', {
  mundo: 'comun',
  desc: 'Puerta del vestíbulo (1 × 2,3 m) con marco, interior, placa, cadenas y candado opcionales y luz saliendo opcional. partes.hoja (y hoja_der si doble).',
  op: { ancho: 1.0, alto: 2.3, color: '#1fb5a8', marco: '#f0e6ff', texto: 'PUERTA', colorPlaca: '#f2d64a', colorTextoPlaca: '#1b1f4a', interior: '#10133a',
        doble: false, abierta: 0, cadenas: false, luz: null, tamPlaca: [0.8, 0.26] },
}, (o) => {
  const p = new Pieza('porteria_puerta');
  const w = o.ancho, h = o.alto, m = 0.1, f = 0.16;
  // marco
  for (const s of [-1, 1]) p.caja({ tam: [m, h + m, f], en: [s * (w / 2 + m / 2), 0, f / 2], color: o.marco, funde: s > 0 });
  p.caja({ tam: [w + m * 2, m, f], en: [0, h, f / 2], color: o.marco, funde: true });
  // interior (lo que se ve al abrir)
  if (o.luz) {
    p.caja({ tam: [w, h, 0.03], en: [0, 0, 0.015], color: '#ffd24a', emite: '#ffd24a', fuerza: 1.2, sombra: false });
    const t = texturaPropia('porteria-resplandor', null, [128, 256], (g, W, H) => {
      const gr = g.createRadialGradient(W / 2, H * 0.62, 6, W / 2, H * 0.62, H * 0.62);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#fff6c0'); gr.addColorStop(1, '#ffd24a');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,0.55)';   // rayas de luz que salen
      for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(W / 2, H * 0.7); g.lineTo(W * (i / 4), H); g.lineTo(W * ((i + 0.35) / 4), H); g.fill(); }
    });
    p.plano({ tam: [w - 0.02, h - 0.02], en: [0, h / 2, 0.034], textura: t, emite: true, fuerza: 1.5, sombra: false });
  }
  else p.caja({ tam: [w, h, 0.03], en: [0, 0, 0.015], color: o.interior });
  // hoja(s)
  const hoja = (nombre, bisagra, lado, ang) => {
    const ancho = o.doble ? w / 2 : w;
    const hj = p.parte(nombre, { en: [bisagra, 0, 0.09], gira: ang });
    const cx = lado * ancho / 2;
    hj.caja({ tam: [ancho - 0.012, h - 0.012, 0.07], en: [cx, 0.006, 0], color: o.color });
    for (const y of [0.3, 1.1]) hj.caja({ tam: [ancho * 0.62, y < 1 ? 0.62 : 0.6, 0.03], en: [cx, y, 0.04], color: tono(o.color, 1.18) });
    hj.cilindro({ radio: 0.026, alto: 0.08, centro: true, gira: [90, 0, 0], lados: 8, en: [lado * (ancho - 0.12), 1.05, 0.07], color: ORO });
    return { hj, cx, ancho };
  };
  const a = o.abierta;
  const L = hoja('hoja', -w / 2, 1, -a);
  if (o.doble) hoja('hoja_der', w / 2, -1, a);
  // placa (en la hoja izquierda o única)
  if (o.texto) {
    const [pw, ph] = o.tamPlaca;
    L.hj.cartel({ texto: o.texto, tam: [Math.min(pw, L.ancho - 0.14), ph], en: [L.cx, 1.97, 0.0565], fondo: o.colorPlaca, colorTexto: o.colorTextoPlaca, borde: '#4a3a10' });
  }
  if (o.cadenas) {
    const hc = L.hj;
    const eslabon = (x, y, ang, k) => hc.caja({ tam: k % 2 ? [0.15, 0.07, 0.045] : [0.07, 0.13, 0.03], centro: true, en: [x, y, 0.075], gira: [0, 0, ang], color: k % 2 ? METAL : '#6d7896', funde: k > 0 });
    const cad = (x0, y0, x1, y1) => {
      const n = 15, ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      for (let i = 0; i <= n; i++) eslabon(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, ang, i);
    };
    cad(0.04, 0.12, w - 0.04, 2.1); cad(w - 0.04, 0.12, 0.04, 2.1);
    cad(0.04, 1.12, w - 0.04, 1.12);
    // candado grande en el cruce
    const cx = w / 2, cy = 1.1;
    hc.cilindro({ radio: 0.04, alto: 0.2, centro: true, en: [cx, cy + 0.2, 0.09], lados: 8, color: '#c9d0e4' });
    hc.tubo({ puntos: [[cx - 0.1, cy + 0.08, 0.09], [cx - 0.1, cy + 0.3, 0.09], [cx, cy + 0.38, 0.09], [cx + 0.1, cy + 0.3, 0.09], [cx + 0.1, cy + 0.08, 0.09]], radio: 0.032, color: '#d9deec' });
    hc.caja({ tam: [0.34, 0.28, 0.1], centro: true, en: [cx, cy, 0.1], color: ORO });
    hc.caja({ tam: [0.1, 0.1, 0.02], centro: true, en: [cx, cy + 0.02, 0.155], color: '#2b2230', funde: true });
    hc.caja({ tam: [0.04, 0.09, 0.02], centro: true, en: [cx, cy - 0.06, 0.155], color: '#2b2230', funde: true });
  }
  if (o.luz) p.luz({ en: [0, 1.3, 1.2], color: o.luz, fuerza: 2.4, alcance: 8 });
  return p.fin();
});
