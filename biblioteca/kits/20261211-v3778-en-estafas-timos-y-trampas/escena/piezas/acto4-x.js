// Una X roja grande de tiza («nadie ganó»), de pie, para ponerla sobre el boleto en el plano 15 (acto4). Origen: su centro, z = 0.
import { Pieza, registrar } from '../motor/src/motor.js';
registrar('acto4_x', {
  mundo: 'dinero',
  desc: 'X roja grande (1,5 m) de dos trazos gruesos para tachar algo en una pared. Origen en su centro.',
  op: { tam: 1.5, color: '#e0262b' },
}, (o) => {
  const p = new Pieza('acto4_x');
  const L = o.tam * 1.35;
  for (const a of [45, -45]) {
    p.caja({ tam: [L, 0.17, 0.05], en: [0, 0, 0], centro: true, gira: [0, 0, a], color: o.color, emite: o.color, fuerza: 0.7 });
  }
  return p.fin();
});

// Cartel de tiza (placa verde oscuro con borde y texto amarillo) para rotular algo en la pizarra: «$1», «> $1»... Origen: su centro, z = 0.
import { texturaPropia } from '../motor/src/motor.js';
import { F } from './pizarra-tiza.js';
registrar('acto4_cartel', {
  mundo: 'dinero',
  desc: 'Placa de tiza con un texto corto en amarillo (ej. «> $1»). Origen en su centro; mira a +Z.',
  op: { texto: '$1', ancho: 1.1, alto: 0.62 },
}, (o) => {
  const p = new Pieza('acto4_cartel');
  const tex = texturaPropia('a4-cartel:' + o.texto, null, [512, 288], (g, w, h) => {
    g.fillStyle = '#10302b'; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 36); g.fill();
    g.strokeStyle = '#ffe14d'; g.lineWidth = 12; g.stroke();
    g.fillStyle = '#ffe14d'; g.font = `900 ${o.texto.length > 3 ? 150 : 190}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.texto, w / 2, h / 2 + 10);
  });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0], textura: tex, emite: true, fuerza: 1.0, tinta: false, sombra: false });
  return p.fin();
});
