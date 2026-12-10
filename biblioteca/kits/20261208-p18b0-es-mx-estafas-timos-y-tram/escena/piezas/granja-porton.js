// Puerta de la valla de la granja: dos pilares, arco con letrero y dos hojas de reja.
// partes.hoja_izq.rotation.y = a y partes.hoja_der.rotation.y = -a (radianes) las abren hacia dentro (−Z).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('granja_porton', {
  mundo: 'comun',
  desc: 'Entrada de recinto industrial: dos pilares de 3,6 m a `ancho` + 0,3 de distancia, viga con letrero arriba y dos hojas de reja metálica (2 m) que abren hacia dentro (−Z) con `abierta` en grados. partes.hoja_izq / hoja_der. Mira a +Z.',
  op: { ancho: 5, alto: 3.6, texto: 'BAYONNE TANK FARM', color: '#2a57c9', reja: '#5d6b7d', abierta: 70 },
}, (o) => {
  const p = new Pieza('granja_porton');
  const W = o.ancho, H = o.alto, a2 = W / 2;
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.32, H, 0.32], en: [sx * (a2 + 0.16), 0, 0], color: o.color });
    p.caja({ tam: [0.4, 0.12, 0.4], en: [sx * (a2 + 0.16), H, 0], color: '#f2c230', funde: true });
    p.esfera({ radio: 0.12, en: [sx * (a2 + 0.16), H + 0.24, 0], color: '#f2c230', lados: 10 });
  }
  p.caja({ tam: [W + 0.64, 0.22, 0.24], en: [0, H - 0.5, 0], color: o.color });
  p.cartel({ texto: o.texto, tam: [W * 0.92, 0.62], en: [0, H + 0.02, 0.06], fondo: '#fff6dc', colorTexto: '#c0392b' });
  p.cartel({ texto: o.texto, tam: [W * 0.92, 0.62], en: [0, H + 0.02, -0.06], gira: [0, 180, 0], fondo: '#fff6dc', colorTexto: '#c0392b' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.06, 0.66, 0.06], en: [sx * W * 0.4, H - 0.4, 0], color: o.color, funde: true });
  const hoja = (nom, sx) => {
    const h = p.parte(nom, { en: [sx * a2, 0, 0], gira: [0, -sx * (o.abierta || 0), 0] });
    const L = a2 - 0.05, c = (x) => -sx * x;
    for (const y of [0.12, 1.0, 1.95]) h.caja({ tam: [L, 0.07, 0.07], en: [c(L / 2), y, 0], color: o.reja });
    for (const x of [0.04, L - 0.04]) h.caja({ tam: [0.08, 2.0, 0.08], en: [c(x), 0.06, 0], color: o.reja });
    for (let i = 1; i < 16; i++) h.cilindro({ radio: 0.016, alto: 1.86, lados: 5, en: [c((i * L) / 16), 0.12, 0], color: o.reja, funde: true });
    h.caja({ tam: [0.5, 0.36, 0.02], en: [c(L / 2), 1.3, 0.05], color: '#f2c230' });
  };
  hoja('hoja_izq', -1); hoja('hoja_der', 1);
  // la hoja izquierda abre girando +a; la derecha, −a
  return p.fin();
});
