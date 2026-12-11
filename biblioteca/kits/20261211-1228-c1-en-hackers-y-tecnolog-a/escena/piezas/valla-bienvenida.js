// Rótulo de bienvenida de Las Vegas: rombo blanco con borde rojo sobre un poste, rematado por una estrella. Mira a +Z.
// Origen = pie del poste. Alto total unos 5,6 m.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

registrar('valla_bienvenida', { mundo: 'actual', desc: 'Rótulo en rombo «WELCOME TO FABULOUS LAS VEGAS NEVADA» sobre poste con estrella, unos 5,6 m. Mira a +Z.',
  op: { lado: 2.6 } }, (o) => {
  const p = new Pieza('valla_bienvenida');
  const S = 512;
  const t = texturaPropia('valla_bienvenida:rombo', null, [S, S], (g) => {
    g.clearRect(0, 0, S, S);
    const rombo = (ins, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(S / 2, ins); g.lineTo(S - ins, S / 2); g.lineTo(S / 2, S - ins); g.lineTo(ins, S / 2); g.closePath(); g.fill(); };
    rombo(4, '#1c2a6b'); rombo(22, '#e23b3b'); rombo(46, '#fffaf0');
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const l = (txt, y, tam, col) => { g.fillStyle = col; g.font = `900 ${tam}px Nunito, sans-serif`; g.fillText(txt, S / 2, y); };
    l('WELCOME', 150, 42, '#e23b3b'); l('TO FABULOUS', 196, 28, '#1c2a6b'); l('LAS VEGAS', 262, 54, '#e23b3b'); l('NEVADA', 322, 38, '#1c2a6b');
  });
  const D = o.lado * 1.2, y0 = 2.2, cy = y0 + D / 2;
  p.cilindro({ radio: 0.12, alto: cy, lados: 8, color: '#3a3f4d' });
  p.caja({ tam: [1.1, 0.25, 0.6], en: [0, 0, 0], color: '#8f98a8' });
  p.caja({ tam: [D * 0.66, D * 0.66, 0.14], centro: true, en: [0, cy, -0.04], gira: [0, 0, 45], color: '#1c2a6b' });
  p.plano({ tam: [D, D], textura: t, letrero: true, alfa: 0.5, sombra: false, en: [0, cy, 0.05] });
  const pts = [];
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.2 : 0.5, a = Math.PI / 2 + i * Math.PI / 5; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  p.extrusion({ forma: pts, fondo: 0.1, en: [0, y0 + D + 0.45, 0], color: '#ffd23f', emite: '#ffd23f', fuerza: 1.6 });
  return p.fin();
});
