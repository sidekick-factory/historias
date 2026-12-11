// Radiador de aletas bajo la ventana, de bloque de viviendas del este de Europa, con una toalla colgada.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_radiador', {
  mundo: 'comun',
  desc: 'Radiador blanco de aletas (`ancho` 1,3 × 0,6 m de alto, 0,1 de fondo) con tubos al suelo y una toalla colgada. Trasera en z = 0, apoyado en y = 0; sube con `alza`.',
  op: { ancho: 1.3, alto: 0.6, alza: 0.18, color: '#f2efe8', toalla: '#e0584a' },
}, (o) => {
  const p = new Pieza('piso_radiador');
  const n = Math.round(o.ancho / 0.1);
  const paso = o.ancho / n;
  for (let i = 0; i < n; i++) p.caja({ tam: [paso - 0.018, o.alto, 0.09], en: [-o.ancho / 2 + paso * (i + 0.5), o.alza, 0.07], color: o.color });
  p.caja({ tam: [o.ancho + 0.02, 0.04, 0.1], en: [0, o.alza - 0.02, 0.07], color: '#d9d4c8' });
  p.caja({ tam: [o.ancho + 0.02, 0.04, 0.1], en: [0, o.alza + o.alto - 0.02, 0.07], color: '#d9d4c8' });
  for (const sx of [-1, 1]) p.cilindro({ radio: 0.018, alto: o.alza, en: [sx * (o.ancho / 2 - 0.05), 0, 0.07], lados: 8, color: '#c9c4b8' });
  // toalla colgada con dos franjas
  p.caja({ tam: [0.34, 0.5, 0.02], en: [o.ancho * 0.18, o.alza + o.alto - 0.34, 0.142], color: o.toalla });
  p.caja({ tam: [0.34, 0.06, 0.022], en: [o.ancho * 0.18, o.alza + o.alto - 0.16, 0.143], color: '#fff3d8', funde: true, tinta: false });
  return p.fin();
});
