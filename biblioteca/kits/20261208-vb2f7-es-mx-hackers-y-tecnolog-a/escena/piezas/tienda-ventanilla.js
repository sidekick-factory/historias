// Ventanilla de gerencia: pared frontal de la oficina del gerente con una ventana larga (repisa, toldo de rayas y
// rótulo) y un tabique lateral a la derecha que se interna `fondo` m hacia -Z. El origen es el centro de la base de la
// pared frontal (cara de delante en z = +grosor/2). El gerente va detrás (z negativa); el público, delante.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('tienda_ventanilla', { mundo: 'comun', desc: 'Oficina-ventanilla del gerente: pared frontal con ventana larga, repisa, toldo de rayas y rótulo GERENCIA, más tabique derecho hacia -Z.',
  op: { ancho: 6, alto: 2.6, fondo: 3.2, hx: 0.5, hancho: 3.6, hy: 0.95, halto: 1.25, color: '#4fd1b8', zocalo: '#e23b3b', toldo: '#f2b632', toldo2: '#e23b3b', texto: 'MANAGER' } }, (o) => {
  const p = new Pieza('tienda_ventanilla', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, G = 0.22, D = o.fondo;
  p.muro({ tam: [W, H, G], huecos: [{ x: o.hx, y: o.hy, ancho: o.hancho, alto: o.halto }], textura: tex.enlucido({ color: o.color }) });
  p.caja({ tam: [W, 0.55, 0.04], en: [0, 0, G / 2], color: o.zocalo });                            // faldón rojo
  p.muro({ tam: [D, H, G], en: [W / 2 - G / 2, 0, -D / 2 - G / 2 + 0.0], gira: 90, textura: tex.enlucido({ color: o.color }) });  // tabique
  // repisa y marco de la ventana
  p.caja({ tam: [o.hancho + 0.3, 0.07, 0.5], en: [o.hx, o.hy - 0.07, G / 2 + 0.08], color: '#f3efe6' });
  p.caja({ tam: [o.hancho + 0.2, 0.06, 0.08], en: [o.hx, o.hy + o.halto, G / 2], color: '#f3efe6' });
  for (const s of [-1, 1]) p.caja({ tam: [0.06, o.halto, 0.08], en: [o.hx + s * (o.hancho / 2 + 0.07), o.hy, G / 2], color: '#f3efe6' });
  // toldo de rayas inclinado sobre la ventana
  const n = 12, ancho = (o.hancho + 0.5) / n;
  for (let i = 0; i < n; i++) p.caja({ tam: [ancho, 0.04, 0.55], en: [o.hx - (o.hancho + 0.5) / 2 + ancho * (i + 0.5), o.hy + o.halto + 0.2, G / 2 + 0.23], gira: [18, 0, 0], color: i % 2 ? o.toldo2 : o.toldo, funde: i > 0 });
  p.cartel({ texto: o.texto, tam: [2.2, 0.36], en: [o.hx, H - 0.28, G / 2 + 0.02], fondo: '#fff6dc', colorTexto: '#1f7a5b', borde: '#2a1a2e' });
  return p.fin();
});
