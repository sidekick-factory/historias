// Pilar de hormigón de la entrada (0,55 × 2,9 m) con franjas de aviso y un piloto ámbar arriba.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('base_pilar', {
  mundo: 'actual',
  desc: 'Pilar de hormigón de 0,55 × 0,55 × 2,9 m con franjas amarillas y negras abajo y piloto ámbar arriba.',
  op: { alto: 2.9, color: '#b9b8b0' },
}, (o) => {
  const p = new Pieza('base_pilar', { tinta: 'edificio' });
  p.caja({ tam: [0.55, o.alto, 0.55], textura: tex.hormigon({ color: o.color, metros: 2 }) });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.57, 0.2, 0.57], en: [0, 0.1 + i * 0.4, 0], color: '#f2c230', funde: true });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.57, 0.2, 0.57], en: [0, 0.3 + i * 0.4, 0], color: '#23232c', funde: true });
  p.caja({ tam: [0.7, 0.12, 0.7], en: [0, o.alto, 0], color: '#8d8c86' });
  p.esfera({ radio: 0.11, media: true, en: [0, o.alto + 0.12, 0], emite: '#ffb43a', fuerza: 3.2, sombra: false });
  return p.fin();
});
