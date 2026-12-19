// Terminal de lotería de la tienda: máquina azul con pantalla, teclado, tira de boleto saliendo y rótulo «LOTERÍA» arriba.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_terminal', {
  mundo: 'actual',
  desc: 'Terminal de lotería de mostrador (0,5 × 0,9 m con su rótulo amarillo «LOTERÍA» encima, 0,7 de ancho): cuerpo azul, pantalla que emite, teclas, ranura con tira de boleto. Mira a +Z; se apoya en y = 0.',
  op: { color: '#2f5fe0', rotulo: 'LOTTERY', pantalla: '$1' },
}, (o) => {
  const p = new Pieza('tienda_terminal');
  p.caja({ tam: [0.5, 0.04, 0.36], color: '#1a2468' });
  p.caja({ tam: [0.42, 0.14, 0.3], en: [0, 0.04, 0], color: o.color });
  p.caja({ tam: [0.42, 0.3, 0.14], en: [0, 0.18, -0.08], color: o.color });
  p.pantalla({ tam: [0.34, 0.2], tipo: 'texto', texto: o.pantalla, acento: '#ffd23a', fondo: '#17205c', en: [0, 0.34, -0.008], fuerza: 1.3 });
  p.caja({ tam: [0.36, 0.018, 0.04], en: [0, 0.21, -0.008], color: '#f6b021', funde: false });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) p.caja({ tam: [0.055, 0.02, 0.038], en: [-0.12 + i * 0.08, 0.18, 0.0 + j * 0.05 + 0.02], color: (i === 3 && j === 2) ? '#e0312a' : (i === 3 && j === 1 ? '#ff9a2a' : '#fff1d0') });
  p.caja({ tam: [0.22, 0.03, 0.012], en: [0, 0.075, 0.153], color: '#10163f' });
  p.caja({ tam: [0.1, 0.004, 0.17], en: [0, 0.07, 0.24], gira: [10, 0, 0], color: '#fffaf0' });
  p.caja({ tam: [0.1, 0.0055, 0.035], en: [0, 0.0715, 0.285], gira: [10, 0, 0], color: '#e0312a', funde: true });
  // poste y rótulo
  p.cilindro({ radio: 0.014, alto: 0.2, en: [0, 0.48, -0.1], lados: 8, color: '#2b2f3c' });
  p.caja({ tam: [0.74, 0.25, 0.03], en: [0, 0.66, -0.115], color: '#1c2d8c' });
  p.cartel({ tam: [0.7, 0.21], texto: o.rotulo, fondo: '#ffcf2a', colorTexto: '#d6221c', borde: '#1c2d8c', en: [0, 0.775, -0.098] });
  for (const s of [-1, 1]) p.esfera({ radio: 0.026, lados: 8, en: [s * 0.37, 0.9, -0.115], color: '#ff4a3a', emite: '#ff4a3a', fuerza: 1.3, tinta: false });
  return p.fin();
});
