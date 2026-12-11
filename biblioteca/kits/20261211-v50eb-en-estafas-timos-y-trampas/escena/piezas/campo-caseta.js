// Caseta de madera del campo de tiro (3,4 × 2,6 m, 3,1 m de alto con el tejado). La puerta y el rótulo miran a +Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const tono = util.tono;

registrar('campo_caseta', {
  mundo: 'comun',
  desc: 'Caseta de madera de campo de tiro con tejado a dos aguas, puerta, ventana con postigo y rótulo. Mira a +Z.',
  op: { ancho: 3.4, fondo: 2.6, alto: 2.3, color: '#c98f4f', tejado: '#b5473a', texto: 'SHOOTING' },
}, (o) => {
  const p = new Pieza('campo_caseta', { tinta: 'edificio' });
  const W = o.ancho, F = o.fondo, H = o.alto;
  p.caja({ tam: [W, 0.12, F], en: [0, 0, 0], color: '#6b6258' });
  p.caja({ tam: [W, H, F], en: [0, 0.12, 0], textura: tex.tablones({ color: o.color }) });
  // tejado
  p.tejado({ tam: [W + 0.6, 1.0, F + 0.6], en: [0, H + 0.12, 0], color: o.tejado, textura: tex.tejas({ color: o.tejado }) });
  // puerta oscura con marco, a la izquierda
  p.caja({ tam: [0.96, 1.85, 0.06], en: [-0.85, 0.12, F / 2 + 0.01], color: '#5b3a29' });
  p.caja({ tam: [0.78, 1.7, 0.04], en: [-0.85, 0.12, F / 2 + 0.05], color: '#7a4e32', funde: true });
  p.esfera({ radio: 0.05, en: [-0.55, 1.05, F / 2 + 0.1], color: '#f6c32c', lados: 8 });
  // ventanilla de despacho de municiones con postigo abierto y mostrador
  p.caja({ tam: [1.2, 0.8, 0.05], en: [0.7, 1.15, F / 2 + 0.01], color: '#2a2f45' });
  p.caja({ tam: [1.4, 0.07, 0.35], en: [0.7, 0.98, F / 2 + 0.17], color: '#8a5a34' });
  p.caja({ tam: [1.3, 0.08, 0.4], en: [0.7, 1.99, F / 2 + 0.18], gira: [-25, 0, 0], color: '#c0392b' });
  // rótulo sobre la puerta
  p.cartel({ texto: o.texto, tam: [1.5, 0.42], en: [0, H - 0.1, F / 2 + 0.03], fondo: '#2a57c9', colorTexto: '#ffffff', borde: '#f6f3ea' });
  // chimenea de tubo
  p.cilindro({ radio: 0.1, alto: 0.7, en: [-0.9, H + 0.6, -0.3], color: '#4a4a60', lados: 8 });
  return p.fin();
});
