// Extintor rojo de pie con su manguera y una placa de señal encima (opcional).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mecanico_extintor', {
  mundo: 'comun',
  desc: 'Extintor rojo de 0,6 m con válvula, manguera y boquilla negra. `senal: true` le pone la placa roja en la pared detrás (a 1,4 m; trasera en z = -0,15).',
  op: { color: '#e8302a', senal: true },
}, (o) => {
  const p = new Pieza('mecanico_extintor');
  p.cilindro({ radio: 0.1, alto: 0.5, en: [0, 0, 0], color: o.color, lados: 14 });
  p.esfera({ radio: 0.1, en: [0, 0.5, 0], media: true, color: o.color, lados: 14, funde: true });
  p.cilindro({ radio: 0.03, alto: 0.08, en: [0, 0.58, 0], color: '#2b2e3a', lados: 8 });
  p.caja({ tam: [0.16, 0.025, 0.04], en: [0.04, 0.65, 0], color: '#2b2e3a' });
  p.cilindro({ radio: 0.101, alto: 0.12, en: [0, 0.22, 0], color: '#f2f2ea', lados: 14, funde: true });
  p.tubo({ puntos: [[-0.02, 0.62, 0.03], [-0.13, 0.5, 0.06], [-0.13, 0.25, 0.1], [-0.08, 0.15, 0.12]], radio: 0.015, color: '#1d1f28' });
  if (o.senal) {
    p.caja({ tam: [0.3, 0.42, 0.02], en: [0, 1.25, -0.15], color: o.color });
    p.cartel({ texto: 'EXTINTOR', tam: [0.28, 0.09], en: [0, 1.38, -0.135], fondo: o.color, colorTexto: '#ffffff', borde: o.color });
  }
  return p.fin();
});
