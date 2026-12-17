// Pastel de cumpleaños de dos pisos con una vela. `en` = centro de la BASE (poner sobre la mesa a y = tablero). Mira a +Z.
// partes: base (piso de abajo; scale.y < 1 lo "desinfla"), arriba (piso de arriba con fresas y vela; position.y baja si se hunde),
//         arriba.userData.partes.llama (la llama). Opciones: ancho 1.1, color (piso bajo), color2 (piso alto), crema, vela (true), luz (true).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('fiesta_pastel', { mundo: 'comun', desc: 'Pastel de dos pisos con crema, fresas y una vela encendida (atrezo grande, 1,1 m de ancho). partes.base, partes.arriba (con .partes.llama).',
  op: { ancho: 1.1, color: '#ff6fa0', color2: '#ffd23f', crema: '#fff4e0', vela: true, luz: true } }, (o) => {
  const p = new Pieza('fiesta_pastel');
  const R = o.ancho / 2, k = o.ancho / 1.1, hb = 0.25 * k, ha = 0.21 * k, y0 = 0.035 * k;
  // plato / peana
  p.cilindro({ radio: R * 1.22, alto: 0.03 * k, lados: 28, color: '#e8eef6' });
  p.cilindro({ radio: R * 0.5, alto: 0.035 * k, lados: 16, color: '#c9d2de', en: [0, 0.03 * k, 0] });
  // piso de abajo
  const b = p.parte('base', { en: [0, y0, 0] });
  b.cilindro({ radio: R, alto: hb, lados: 28, color: o.color });
  b.cilindro({ radio: R * 1.025, alto: 0.045 * k, lados: 28, color: '#7a3b1e' });                       // faja de chocolate
  b.cilindro({ radio: R * 1.03, alto: 0.05 * k, lados: 28, en: [0, hb - 0.05 * k, 0], color: o.crema });   // crema de arriba
  for (let i = 0; i < 16; i++) {                                                                          // gotas de crema
    const a = (i / 16) * Math.PI * 2, l = (0.05 + 0.04 * ((i * 7) % 3)) * k;
    b.esfera({ radio: 0.032 * k, lados: 8, en: [Math.cos(a) * R * 1.03, hb - 0.05 * k - l * 0.4, Math.sin(a) * R * 1.03], escala: [1, 1 + l * 12, 1], color: o.crema, funde: true });
  }
  for (let i = 0; i < 10; i++) {                                                                          // grageas en el piso de abajo
    const a = (i / 10) * Math.PI * 2 + 0.3;
    b.esfera({ radio: 0.026 * k, lados: 6, en: [Math.cos(a) * R * 1.0, hb * 0.5, Math.sin(a) * R * 1.0], color: ['#ffd23f', '#3ad1c4', '#ffffff', '#8a5cf0'][i % 4], tinta: false });
  }
  // piso de arriba
  const A = p.parte('arriba', { en: [0, y0 + hb, 0] });
  const r2 = R * 0.62;
  A.cilindro({ radio: r2, alto: ha, lados: 24, color: o.color2 });
  A.cilindro({ radio: r2 * 1.03, alto: 0.04 * k, lados: 24, color: '#e3394f' });                          // cinta roja
  A.cilindro({ radio: r2 * 1.03, alto: 0.05 * k, lados: 24, en: [0, ha - 0.05 * k, 0], color: o.crema });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    A.esfera({ radio: 0.028 * k, lados: 8, en: [Math.cos(a) * r2 * 1.03, ha - 0.07 * k - (i % 2) * 0.03 * k, Math.sin(a) * r2 * 1.03], escala: [1, 1.6, 1], color: o.crema, funde: true });
  }
  for (let i = 0; i < 7; i++) {                                                                           // fresas
    const a = (i / 7) * Math.PI * 2 + 0.2;
    A.esfera({ radio: 0.052 * k, lados: 8, en: [Math.cos(a) * r2 * 0.66, ha + 0.03 * k, Math.sin(a) * r2 * 0.66], achata: 1.15, color: '#e0213a' });
    A.esfera({ radio: 0.02 * k, lados: 5, en: [Math.cos(a) * r2 * 0.66, ha + 0.085 * k, Math.sin(a) * r2 * 0.66], color: '#2f9e44', tinta: false });
  }
  if (o.vela) {
    const hv = 0.22 * k;
    A.cilindro({ radio: 0.026 * k, alto: hv, lados: 10, en: [0, ha, 0], color: '#ffffff' });
    for (let i = 0; i < 3; i++) A.cilindro({ radio: 0.0275 * k, alto: 0.03 * k, lados: 10, en: [0, ha + 0.03 * k + i * 0.065 * k, 0], color: '#3d7fd9', funde: true });
    const ll = A.parte('llama', { en: [0, ha + hv + 0.045 * k, 0] });
    ll.esfera({ radio: 0.045 * k, lados: 8, achata: 1.7, color: '#ffb52e', emite: '#ffb52e', fuerza: 2.8, tinta: false, sombra: false });
    ll.esfera({ radio: 0.022 * k, lados: 6, achata: 1.5, en: [0, -0.01 * k, 0.012], color: '#fff3b0', emite: '#fff3b0', fuerza: 3, tinta: false, sombra: false });
    if (o.luz) p.luz({ en: [0, y0 + hb + ha + hv + 0.16 * k, 0.1], color: '#ffc470', fuerza: 1.3, alcance: 3.6 });
  }
  p.anima((t, g) => {
    const a = g.userData.partes && g.userData.partes.arriba, ll = a && a.userData.partes && a.userData.partes.llama;
    if (ll) { ll.scale.set(1 + 0.08 * Math.sin(t * 17), 1 + 0.16 * Math.sin(t * 13 + 1), 1); ll.rotation.z = 0.08 * Math.sin(t * 9); }
  });
  return p.fin();
});
