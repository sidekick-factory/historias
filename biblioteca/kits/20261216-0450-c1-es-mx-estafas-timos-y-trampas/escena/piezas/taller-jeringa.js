// Pieza del plató «taller»: jeringa gigante de atrezo (0,7 m de punta a pulgar) con émbolo y líquido azul.
// Tumbada a lo largo de X (aguja hacia +X), origen en el centro de su eje (el montador la lleva a la mano con `lleva`).
// partes.embolo (pulgar + vástago + tope: position.x = 0.26 * (1 - k), con k entre 0.5 y 1 para no atravesar la brida)
//        partes.liquido (scale.x = k; el líquido se acorta hacia la aguja)
//        partes.gota (OCULTA: gota azul en la punta de la aguja; `visible = true`)
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('taller_jeringa', {
  mundo: 'comun',
  desc: 'Jeringa gigante de atrezo (0,7 m) con émbolo y líquido azul. A lo largo de X, aguja a +X. partes.embolo, liquido, gota (oculta).',
  op: { liquido: '#3f86f0', pulgar: '#e83f3f' },
}, (o) => {
  const p = new Pieza('taller_jeringa');
  const X = [0, 0, 90];
  const ej = (o2) => ({ centro: true, gira: [0, 0, -90], ...o2 });   // cilindro con el eje a lo largo de X (la "punta" a +X)
  // cuerpo transparente + graduación
  p.cilindro(ej({ radio: 0.062, alto: 0.35, lados: 16, en: [-0.025, 0, 0], color: '#d9efff', cristal: 0.28 }));
  for (let i = 0; i < 8; i++) p.caja({ tam: [0.005, i % 2 ? 0.02 : 0.034, 0.004], en: [-0.18 + i * 0.04, 0.0, 0.064], centro: true, color: '#1a2a5a', tinta: false, sombra: false });
  p.cilindro(ej({ radio: 0.09, alto: 0.014, lados: 16, en: [-0.2, 0, 0], color: '#f2f4fa' }));            // brida
  p.cilindro(ej({ radio: 0.058, radio2: 0.022, alto: 0.06, lados: 14, en: [0.18, 0, 0], color: '#f2f4fa' })); // cono
  p.cilindro(ej({ radio: 0.03, radio2: 0.02, alto: 0.05, lados: 10, en: [0.225, 0, 0], color: '#2f6fd0' })); // cubo de la aguja
  p.cilindro(ej({ radio: 0.012, radio2: 0.002, alto: 0.15, lados: 8, en: [0.325, 0, 0], color: '#dfe5ee' })); // aguja
  const li = p.parte('liquido', { en: [0.15, 0, 0] });
  li.cilindro(ej({ radio: 0.052, alto: 0.26, lados: 14, en: [-0.13, 0, 0], color: o.liquido, emite: o.liquido, fuerza: 0.5 }));
  const em = p.parte('embolo');
  em.cilindro(ej({ radio: 0.054, alto: 0.04, lados: 14, en: [-0.13, 0, 0], color: '#2a2a35' }));          // tope de goma
  em.cilindro(ej({ radio: 0.014, alto: 0.2, lados: 8, en: [-0.25, 0, 0], color: '#f2f4fa' }));              // vástago
  em.caja({ tam: [0.012, 0.1, 0.02], en: [-0.2, 0, 0], centro: true, color: '#f2f4fa' });                  // aletas
  em.cilindro(ej({ radio: 0.07, alto: 0.022, lados: 16, en: [-0.35, 0, 0], color: o.pulgar }));            // pulgar
  const go = p.parte('gota', { en: [0.4, -0.012, 0] });
  go.esfera({ radio: 0.02, achata: 1.5, lados: 8, color: o.liquido, emite: o.liquido, fuerza: 0.6 });
  const g = p.fin();
  g.userData.partes.gota.visible = false;
  return g;
});
export default 'taller_jeringa';
