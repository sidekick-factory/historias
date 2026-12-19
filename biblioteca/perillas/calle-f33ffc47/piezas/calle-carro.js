// Carro de reparto con su caballo (Nueva York, 1849): caja pintada, ruedas con radios, carga de barriles y sacos y un
// caballo castaño enganchado a las varas. Avanza hacia +X, se ve de lado desde +Z. El origen está en el centro de la caja.
// partes: rueda_izq / rueda_der (rotation.z = −distancia / 0,55), patas_a / patas_b (rotation.z: balanceo; reposo = 0),
// cola, cabeza.
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

const HIERRO = '#2a2a35';

function rueda(q, radio, color) {
  q.cilindro({ radio, alto: 0.1, centro: true, gira: [90, 0, 0], lados: 18, color: HIERRO });
  q.cilindro({ radio: radio * 0.86, alto: 0.12, centro: true, gira: [90, 0, 0], lados: 18, color });
  for (let i = 0; i < 4; i++) q.caja({ tam: [radio * 0.13, radio * 1.7, 0.14], centro: true, gira: [0, 0, i * 45], color: tono(color, 0.75) });
  q.cilindro({ radio: radio * 0.2, alto: 0.2, centro: true, gira: [90, 0, 0], lados: 10, color: HIERRO });
}

registrar('calle_carro', {
  mundo: 'comun',
  desc: 'Carro de reparto neoyorquino de 1849 con caballo enganchado (caja 2,4 m + caballo; avanza hacia +X; de lado desde +Z). partes: rueda_izq, rueda_der, patas_a, patas_b, cola, cabeza.',
  op: { largo: 2.4, ancho: 1.3, color: '#2d5a3a', ruedas: '#b83a2a', caballo: '#8a4a22', carga: 'barriles' },
}, (o) => {
  const p = new Pieza('calle_carro');
  const L = o.largo, A = o.ancho, R = 0.55, yb = R + 0.1, madera = '#a9703c';
  const t = tex.tablones({ color: o.color, tablas: 4, vertical: false, metros: 0.9 });
  p.caja({ tam: [L, 0.1, A], en: [0, yb, 0], textura: t });
  for (const s of [-1, 1]) p.caja({ tam: [L, 0.5, 0.07], en: [0, yb + 0.1, s * (A / 2 - 0.035)], textura: t });
  for (const s of [-1, 1]) p.caja({ tam: [0.07, 0.5, A - 0.14], en: [s * (L / 2 - 0.035), yb + 0.1, 0], textura: t });
  p.caja({ tam: [L + 0.02, 0.06, 0.1], en: [0, yb + 0.58, A / 2 - 0.03], color: '#f2c230' });
  p.caja({ tam: [L + 0.02, 0.06, 0.1], en: [0, yb + 0.58, -A / 2 + 0.03], color: '#f2c230' });
  p.cilindro({ radio: 0.055, alto: A + 0.36, centro: true, en: [-L * 0.08, R, 0], gira: [90, 0, 0], lados: 8, color: HIERRO });
  // varas
  const hx = L / 2 + 1.95;
  for (const s of [-1, 1]) p.tubo({ puntos: [[L / 2 - 0.1, yb + 0.05, s * 0.4], [hx - 0.55, 1.12, s * 0.4]], radio: 0.045, lados: 6, curva: false, color: tono(madera, 0.85) });
  rueda(p.parte('rueda_izq', { en: [-L * 0.08, R, -(A / 2 + 0.13)] }), R, o.ruedas);
  rueda(p.parte('rueda_der', { en: [-L * 0.08, R, A / 2 + 0.13] }), R, o.ruedas);
  // carga
  const ys = yb + 0.1;
  if (o.carga === 'barriles') {
    p.pon(hacer('barril', { alto: 0.85, radio: 0.33 }), { en: [-0.55, ys, 0.12] });
    p.pon(hacer('barril', { alto: 0.85, radio: 0.33 }), { en: [0.25, ys, -0.2] });
    p.pon(hacer('barril', { alto: 0.85, radio: 0.33 }), { en: [0.55, ys, 0.28] });
    p.pon(hacer('saco', { alto: 0.7 }), { en: [-0.6, ys, -0.3] });
  } else if (o.carga === 'sacos') p.pon(hacer('fardo', { n: 4 }), { en: [0, ys, 0.1], escala: 0.9 });
  // asiento del carretero
  p.caja({ tam: [0.5, 0.08, A - 0.2], en: [-L / 2 + 0.55, yb + 0.55, 0], color: '#4a2f1d' });
  // ----- caballo -----
  const c = o.caballo, osc = tono(c, 0.6), K = 0.95;
  const y0 = 0.98;                                           // altura del lomo-cadera
  const cuerpo = p.parte('cuerpo', { en: [hx, 0, 0] });
  cuerpo.esfera({ radio: 0.5, escala: [1.05, 0.62, 0.5], en: [0, y0 + 0.12, 0], lados: 14, color: c });
  cuerpo.esfera({ radio: 0.46, escala: [0.9, 0.7, 0.55], en: [-0.5, y0 + 0.12, 0], lados: 12, color: c, funde: true });
  cuerpo.esfera({ radio: 0.42, escala: [0.9, 0.78, 0.55], en: [0.5, y0 + 0.18, 0], lados: 12, color: c, funde: true });
  // cuello y cabeza
  const cab = p.parte('cabeza', { en: [hx + 0.82, y0 + 0.52, 0] });
  cab.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.7, en: [0, -0.1, 0], gira: [0, 0, -38], lados: 8, color: c });
  cab.caja({ tam: [0.5, 0.22, 0.2], centro: true, en: [0.42, 0.52, 0], gira: [0, 0, -22], color: c });
  cab.caja({ tam: [0.12, 0.17, 0.21], centro: true, en: [0.67, 0.4, 0], gira: [0, 0, -22], color: osc });
  for (const s of [-1, 1]) { cab.caja({ tam: [0.05, 0.16, 0.05], centro: true, en: [0.3, 0.72, s * 0.07], color: c }); cab.esfera({ radio: 0.025, en: [0.45, 0.56, s * 0.105], lados: 6, color: '#1a1520' }); cab.caja({ tam: [0.1, 0.18, 0.02], centro: true, en: [0.4, 0.5, s * 0.115], color: HIERRO }); }
  cab.caja({ tam: [0.1, 0.5, 0.05], centro: true, en: [-0.04, 0.0, 0], gira: [0, 0, -38], color: osc });          // crin
  // collera y arneses
  p.cilindro({ radio: 0.34, radio2: 0.34, alto: 0.16, en: [hx + 0.62, y0 - 0.18, 0], gira: [0, 0, 90 - 12], lados: 10, color: '#5a2a1a' });
  p.caja({ tam: [1.0, 0.07, 0.62], en: [hx, y0 + 0.42, 0], color: '#2a1d1d' });
  // patas
  const pata = (q, x, z) => {
    q.cilindro({ radio: 0.075, radio2: 0.055, alto: 0.98, en: [x, -y0 + 0.02, z], lados: 6, color: c });
    q.cilindro({ radio: 0.08, alto: 0.1, en: [x, -y0 + 0.02, z], lados: 6, color: '#1a1520' });
  };
  const a = p.parte('patas_a', { en: [hx, y0, 0] }), b = p.parte('patas_b', { en: [hx, y0, 0] });
  pata(a, 0.62, 0.17); pata(a, -0.55, -0.17);
  pata(b, 0.62, -0.17); pata(b, -0.55, 0.17);
  const cola = p.parte('cola', { en: [hx - 0.95, y0 + 0.2, 0] });
  cola.cilindro({ radio: 0.07, radio2: 0.02, alto: 0.8, en: [-0.02, -0.7, 0], gira: [0, 0, 10], lados: 6, color: osc });
  cola.cilindro({ radio: 0.05, alto: 0.2, en: [0, -0.1, 0], lados: 6, color: osc });
  return p.fin();
});
