// Cajas de pizza apiladas (de cartón, con el dibujo en la tapa); la de arriba puede ir abierta con media pizza dentro.
import { Pieza, registrar, texturaPropia, util } from '../motor/src/motor.js';

const { tono } = util;

function texTapa(color, tinta) {
  return texturaPropia('guarida-tapa:' + color + tinta, null, 256, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.strokeStyle = tinta; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
    g.fillStyle = tinta; g.beginPath(); g.arc(w / 2, h / 2 - 12, 62, 0, 7); g.fill();
    g.fillStyle = color; g.beginPath(); g.moveTo(w / 2, h / 2 - 12); g.arc(w / 2, h / 2 - 12, 50, -2.2, -0.9); g.closePath(); g.fill();
    g.fillStyle = tinta; g.font = '900 40px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('PIZZA', w / 2, h - 52);
  });
}
function texPizza() {
  return texturaPropia('guarida-pizza-dentro', null, 256, (g, w, h) => {
    g.fillStyle = '#e9d6a8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#d9a441'; g.beginPath(); g.arc(w / 2, h / 2, 118, 0, 7); g.fill();
    g.fillStyle = '#e8463a'; g.beginPath(); g.arc(w / 2, h / 2, 104, 0, 7); g.fill();
    g.fillStyle = '#ffe07a'; g.beginPath(); g.arc(w / 2, h / 2, 98, 0, 7); g.fill();
    const pep = [[90, 80], [160, 90], [120, 140], [80, 170], [170, 165], [130, 200], [200, 120]];
    g.fillStyle = '#c92c3a'; for (const [x, y] of pep) { g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); }
    // dos porciones que faltan
    g.fillStyle = '#e9d6a8'; g.beginPath(); g.moveTo(w / 2, h / 2); g.arc(w / 2, h / 2, 122, -0.2, 1.05); g.closePath(); g.fill();
  });
}

registrar('guarida_pizza', {
  mundo: 'comun',
  desc: 'Pila de `n` cajas de pizza de cartón (0,42 × 0,42 m, 5 cm cada una) con el dibujo en la tapa; `abierta` deja la de arriba abierta con la pizza a medio comer. partes.tapa.',
  op: { n: 3, tam: 0.42, color: '#e6cf9c', tinta: '#c0262f', abierta: false, semilla: 1 },
}, (o) => {
  const p = new Pieza('guarida_pizza');
  const T = o.tam, H = 0.05, r = util.azar(o.semilla);
  const tapa = texTapa(o.color, o.tinta);
  for (let i = 0; i < o.n; i++) {
    const g = r.entre(-12, 12), dx = r.entre(-0.03, 0.03), dz = r.entre(-0.03, 0.03), y = i * H;
    const ultima = i === o.n - 1;
    p.caja({ tam: [T, H - 0.004, T], en: [dx, y, dz], gira: g, color: tono(o.color, 0.9 + (i % 2) * 0.08) });
    if (!(ultima && o.abierta)) p.plano({ suelo: true, tam: [T - 0.02, T - 0.02], en: [dx, y + H - 0.003, dz], gira: [0, g, 0], textura: tapa, funde: true });
    else {
      p.plano({ suelo: true, tam: [T - 0.04, T - 0.04], en: [dx, y + H - 0.002, dz], gira: [0, g, 0], textura: texPizza(), funde: true });
      const tp = p.parte('tapa', { en: [dx, y + H, dz], gira: [0, g, 0] });
      tp.caja({ tam: [T, T, 0.012], en: [0, 0, -T / 2], color: o.color });
      tp.plano({ tam: [T - 0.03, T - 0.03], en: [0, T / 2, -T / 2 + 0.008], color: '#d8c08a', funde: true });
    }
  }
  return p.fin();
});
