// Pieza de plató «morgue»: extintor rojo de pared con manguera.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_extintor', { mundo: 'comun', desc: 'Extintor rojo de 0,6 m con manguera y soporte (espalda en z=0 aprox., nace en y=0).', op: { color: '#d62f2f' } }, (o) => {
  const p = new Pieza('morgue_extintor');
  p.cilindro({ radio: 0.09, alto: 0.46, lados: 12, en: [0, 0, 0.12], color: o.color });
  p.esfera({ radio: 0.09, en: [0, 0.46, 0.12], lados: 10, media: true, color: o.color });
  p.cilindro({ radio: 0.03, alto: 0.07, lados: 8, en: [0, 0.55, 0.12], color: '#26272e' });
  p.caja({ tam: [0.14, 0.03, 0.05], en: [0, 0.6, 0.12], color: '#26272e' });
  p.tubo({ puntos: [[0.03, 0.55, 0.12], [0.14, 0.45, 0.16], [0.13, 0.25, 0.2], [0.07, 0.2, 0.2]], radio: 0.014, color: '#26272e' });
  p.cilindro({ radio: 0.092, alto: 0.1, lados: 12, en: [0, 0.2, 0.12], color: '#f6f3ea', sombra: false });
  p.caja({ tam: [0.22, 0.04, 0.03], en: [0, 0.35, 0.03], color: '#6b7280' });
  return p.fin();
});
