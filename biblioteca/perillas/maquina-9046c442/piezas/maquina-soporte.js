// Bastidor del cartel de pared flotante: dos postes y un marco oscuro detrás del cartel. El origen es el centro del
// cartel (la marca `cartel`); el cartel mira a +Z con su trasera en z = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('maquina_soporte', {
  mundo: 'comun',
  desc: 'Bastidor de dos postes con marco oscuro y bombillas para un cartel de pared de 2,0 × 0,8 m; origen en el centro del cartel; el poste baja `alto` m.',
  op: { ancho: 2.0, altoCartel: 0.8, alto: 1.6, color: '#2a2a46', bombilla: '#ffd36b' },
}, (o) => {
  const p = new Pieza('maquina_soporte');
  const W = o.ancho, H = o.altoCartel;
  p.caja({ tam: [W + 0.3, H + 0.3, 0.1], en: [0, 0, -0.07], centro: true, color: o.color });
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.12, o.alto + H / 2, 0.12], en: [sx * (W / 2 + 0.02), -o.alto, -0.09], color: '#3a3a64' });
    p.cilindro({ radio: 0.14, alto: 0.06, en: [sx * (W / 2 + 0.02), -o.alto, -0.09], lados: 8, color: '#6d6dc4', funde: true });
  }
  const rx = W / 2 + 0.1, ry = H / 2 + 0.1;
  p.tubo({ puntos: [[-rx, -ry, 0.02], [rx, -ry, 0.02], [rx, ry, 0.02], [-rx, ry, 0.02]], cerrado: true, curva: false, radio: 0.022, lados: 5, emite: '#ffd36b', fuerza: 2.2, tinta: false, sombra: false });
  const n = 7;
  for (let i = 0; i < n; i++) {
    const x = -W / 2 - 0.05 + (i / (n - 1)) * (W + 0.1);
    p.esfera({ radio: 0.04, lados: 6, en: [x, H / 2 + 0.2, 0.0], emite: o.bombilla, fuerza: 2.6, tinta: false, sombra: false });
  }
  p.luz({ en: [0, 0.2, 1.3], color: '#ffe3a0', fuerza: 0.8, alcance: 3.5 });
  return p.fin();
});
