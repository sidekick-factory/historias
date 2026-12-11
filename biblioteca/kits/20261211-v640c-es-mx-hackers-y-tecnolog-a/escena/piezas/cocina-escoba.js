// Escoba de dibujo apoyada: el origen es la esquina de abajo a la izquierda del cepillo (la que toca el suelo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_escoba', {
  mundo: 'comun',
  desc: 'Escoba de 1,35 m (cepillo de paja de 0,32 m de ancho mirando a +Z, palo de color). partes.palo lleva todo, con el pivote en la esquina izquierda del cepillo: rotation.z = inclinación (positiva = la punta hacia −X). `inclina` en grados.',
  op: { inclina: 25, palo: '#2fa7a0', paja: '#ecd06a', cinta: '#d6404c' },
}, (o) => {
  const p = new Pieza('cocina_escoba');
  const e = p.parte('palo', { en: [0, 0, 0], gira: [0, 0, o.inclina] });
  const X = 0.16;
  e.extrusion({ forma: [[X - 0.16, 0], [X + 0.16, 0], [X + 0.08, 0.26], [X - 0.08, 0.26]], fondo: 0.06, color: o.paja, en: [0, 0, 0] });
  for (let i = -5; i <= 5; i++) e.caja({ tam: [0.006, 0.2, 0.004], en: [X + i * 0.026, 0.012, 0.031], gira: [0, 0, -i * 2.6], color: '#c9a842', tinta: false, sombra: false });
  for (const [y, w] of [[0.16, 0.2], [0.21, 0.175]]) e.caja({ tam: [w, 0.028, 0.068], en: [X, y, 0], color: o.cinta });
  e.cilindro({ radio: 0.05, radio2: 0.028, alto: 0.06, en: [X, 0.25, 0], lados: 12, color: o.cinta });
  e.cilindro({ radio: 0.0165, alto: 1.06, en: [X, 0.3, 0], lados: 10, color: o.palo });
  e.esfera({ radio: 0.022, en: [X, 1.36, 0], color: '#f6c32c' });
  return p.fin();
});
