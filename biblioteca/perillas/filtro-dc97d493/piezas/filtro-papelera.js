// Papelera gigante del plató «filtro» (2,5 m) rebosando de sobres. `en` = centro de la base. Partes: monton (la colmo).
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';
import './sobre.js';

registrar('filtro_papelera', { mundo: 'comun', desc: 'Papelera de rejilla gigante (2,5 m) rebosando de sobres y bolas de papel.',
  op: { alto: 2.5, radio: 1.25, color: '#e2453a', aro: '#ffd23f', semilla: 7 } }, (o) => {
  const p = new Pieza('filtro_papelera');
  const H = o.alto, R = o.radio, Rb = R * 0.8;
  p.torno({ perfil: [[0.01, 0], [Rb, 0], [Rb, 0.04], [R, H - 0.1], [R + 0.08, H - 0.08], [R + 0.08, H], [R - 0.05, H]], lados: 32, color: o.color });
  // rejilla: ranuras verticales oscuras y aros
  const n = 18;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, yA = 0.35, yB = H - 0.35;
    const rA = Rb + (R - Rb) * (yA / H) + 0.012, rB = Rb + (R - Rb) * (yB / H) + 0.012;
    p.tubo({ puntos: [[Math.sin(a) * rA, yA, Math.cos(a) * rA], [Math.sin(a) * rB, yB, Math.cos(a) * rB]], radio: 0.035, curva: false, color: '#7a1d24', tinta: false });
  }
  for (const y of [0.18, H - 0.22]) {
    const rr = Rb + (R - Rb) * (y / H) + 0.02;
    p.cilindro({ radio: rr, radio2: rr + 0.01, alto: 0.12, en: [0, y - 0.06, 0], color: o.aro, lados: 32 });
  }
  // colmo de papel y sobres
  const r = util.azar(o.semilla);
  const m = p.parte('monton', { en: [0, H - 0.05, 0] });
  m.esfera({ radio: R - 0.02, media: true, achata: 0.42, color: '#efe6cf' });
  for (let i = 0; i < 24; i++) {
    const ang = r() * Math.PI * 2, rad = Math.sqrt(r()) * (R - 0.25);
    const h = 0.52 * Math.sqrt(Math.max(0, 1 - (rad / R) ** 2));
    m.pon(hacer('sobre', { ribete2: r() < 0.5 ? '#2456c8' : '#e23b3b', color: r() < 0.3 ? '#fff1c9' : '#fbf7ec' }),
      { en: [Math.sin(ang) * rad, h - 0.12, Math.cos(ang) * rad], gira: [r.entre(-60, 40), r.entre(-90, 90), r.entre(-40, 40)], escala: r.entre(0.9, 1.25) });
  }
  return p.fin();
});
