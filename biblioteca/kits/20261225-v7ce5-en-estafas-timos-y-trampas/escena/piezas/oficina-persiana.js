// Pieza del plató oficina: persiana veneciana de lamas de madera, recogida a medias. Trasera en z=0, nace en y=0 (borde
// inferior de la ventana + alto). Origen = centro-arriba. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_persiana', {
  mundo: 'comun',
  desc: 'Persiana veneciana (ancho × alto) colgada de un cabezal: lamas hasta `baja` (0..1) de su alto. Origen arriba. Mira a +Z.',
  op: { ancho: 1.4, alto: 1.6, baja: 0.55, color: '#e8d8b0', cabezal: '#6e4a2c' },
}, (o) => {
  const p = new Pieza('oficina_persiana');
  p.caja({ tam: [o.ancho + 0.1, 0.08, 0.1], en: [0, -0.04, 0], color: o.cabezal });
  const n = Math.round((o.alto * o.baja) / 0.07);
  for (let i = 0; i < n; i++) p.caja({ tam: [o.ancho, 0.05, 0.03], en: [0, -0.1 - i * 0.07, 0.01], gira: [-12, 0, 0], color: o.color, tinta: i % 2 === 0 });
  p.caja({ tam: [0.012, o.alto * o.baja, 0.01], en: [-o.ancho * 0.35, -o.alto * o.baja - 0.05, 0.03], color: '#8a6a3a', tinta: false });
  p.caja({ tam: [o.ancho + 0.04, 0.05, 0.05], en: [0, -n * 0.07 - 0.14, 0.02], color: o.cabezal });
  return p.fin();
});
