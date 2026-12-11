// Olla con tapa o tetera, para el fogón o la encimera.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_olla', {
  mundo: 'comun',
  desc: '`tipo`: "olla" (0,22 m de alto, 0,15 de radio, con tapa y asas; lunares blancos) o "tetera" (0,28 m, con pico hacia +X y asa arriba).',
  op: { tipo: 'olla', color: '#e2434b', lunares: true },
}, (o) => {
  const p = new Pieza('cocina_olla');
  if (o.tipo === 'tetera') {
    p.torno({ perfil: [[0, 0], [0.1, 0], [0.12, 0.04], [0.12, 0.12], [0.09, 0.17], [0.05, 0.19], [0.0, 0.19]], lados: 20, color: o.color });
    p.cilindro({ radio: 0.018, alto: 0.03, en: [0, 0.19, 0], lados: 10, color: '#2f3340' });
    p.tubo({ puntos: [[0.1, 0.06, 0], [0.16, 0.1, 0], [0.2, 0.17, 0]], radio: 0.018, color: o.color, lados: 8 });
    p.tubo({ puntos: [[-0.07, 0.17, 0], [-0.05, 0.27, 0], [0.05, 0.27, 0], [0.07, 0.17, 0]], radio: 0.012, color: '#2f3340', lados: 8 });
  } else {
    p.cilindro({ radio: 0.15, alto: 0.17, lados: 22, color: o.color });
    if (o.lunares) for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4; p.esfera({ radio: 0.018, en: [Math.sin(a) * 0.151, 0.06 + (i % 2) * 0.06, Math.cos(a) * 0.151], achata: 0.25, gira: [90, (a * 180) / Math.PI, 0], color: '#ffffff', tinta: false, sombra: false, funde: true }); }
    p.cilindro({ radio: 0.155, radio2: 0.12, alto: 0.04, en: [0, 0.17, 0], lados: 22, color: o.color });
    p.esfera({ radio: 0.025, en: [0, 0.22, 0], color: '#2f3340' });
    for (const s of [-1, 1]) p.caja({ tam: [0.06, 0.025, 0.05], en: [s * 0.17, 0.13, 0], color: '#2f3340' });
  }
  return p.fin();
});
