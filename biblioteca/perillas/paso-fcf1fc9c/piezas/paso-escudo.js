// Pieza «paso_escudo»: escudo romano (scutum) caído en el suelo, rojo con umbón dorado, algo ladeado y con una esquina levantada.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('paso_escudo', { mundo: 'medieval', desc: 'Escudo romano rojo (scutum, 0,8 x 1,2 m) tirado en el suelo, con umbón dorado.', op: { color: '#d3322a', borde: '#f2c230', cuero: '#6e4a2c' } }, (o) => {
  const p = new Pieza('paso_escudo');
  const q = p.parte('cuerpo', { en: [0, 0.07, 0], gira: [0, 0, 0] });
  // tablero ligeramente abombado: tres lamas inclinadas, de frente hacia arriba (y), tumbado
  q.caja({ tam: [0.82, 0.07, 1.2], en: [0, 0, 0], color: o.color });
  q.caja({ tam: [0.9, 0.05, 1.28], en: [0, -0.03, 0], color: o.borde });
  q.caja({ tam: [0.74, 0.085, 1.12], en: [0, 0.005, 0], color: o.color });
  q.caja({ tam: [0.1, 0.095, 1.0], en: [0, 0.01, 0], color: '#f6ecd2' });
  q.caja({ tam: [0.62, 0.095, 0.1], en: [0, 0.012, 0], color: '#f6ecd2' });
  q.esfera({ radio: 0.17, media: true, en: [0, 0.05, 0], escala: [1, 0.8, 1], lados: 12, color: '#f2c230', emite: '#c8962a', fuerza: 0.5 });
  q.cilindro({ radio: 0.05, alto: 0.04, en: [0, 0.14, 0], lados: 8, color: '#ffe27a' });
  // ladeado, con un canto apoyado en una piedrecilla
  p.caja({ tam: [0.2, 0.1, 0.16], en: [0.3, 0, 0.42], color: '#8f86b8', gira: [0, 20, 0] });
  const g = p.fin();
  g.userData.partes.cuerpo.rotation.set(0.1, 0.5, -0.07);
  g.userData.partes.cuerpo.position.set(0, 0.1, 0);
  return g;
});
