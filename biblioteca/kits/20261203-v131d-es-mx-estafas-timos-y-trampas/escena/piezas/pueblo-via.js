// Vía de tren a lo largo de X: lecho de grava, traviesas de madera y dos carriles (ancho de vía 1,44 m; cabeza del
// carril a y = 0,2). `en` = centro de la vía. Va con 'pueblo-tren' (puesto en el mismo `en`).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('pueblo-via', {
  mundo: 'comun',
  desc: 'Vía de tren de `largo` m a lo largo de X: grava, traviesas y carriles (cabeza a 0,2 m).',
  op: { largo: 60, grava: '#b49a86', traviesa: '#7a4f33', carril: '#7d8296' },
}, (o) => {
  const p = new Pieza('pueblo-via');
  const L = o.largo;
  p.caja({ tam: [L, 0.04, 3.2], en: [0, 0.01, 0], color: o.grava, tinta: false });
  const n = Math.floor(L / 0.75);
  for (let i = 0; i < n; i++) p.caja({ tam: [0.26, 0.08, 2.4], en: [-L / 2 + 0.375 + i * 0.75, 0.04, 0], color: o.traviesa, funde: i > 0 });
  for (const s of [-1, 1]) {
    p.caja({ tam: [L, 0.08, 0.1], en: [0, 0.12, s * 0.72], color: o.carril });
    p.caja({ tam: [L, 0.02, 0.06], en: [0, 0.2, s * 0.72], color: '#d9dde8', funde: true, tinta: false });
  }
  return p.fin();
});
