// Cables por el suelo: `trazos` = lista de caminos [[x, z], ...] pegados al suelo (2 cm por encima).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('lab_cables', {
  mundo: 'actual',
  desc: 'Cables de datos tirados por el suelo del laboratorio: `trazos` es una lista de caminos [[x, z], ...].',
  op: { trazos: [], radio: 0.02, colores: ['#1d2340', '#7d8aa6', '#1f9bb5', '#2b2f3c', '#e83a8a'] },
}, (o) => {
  const p = new Pieza('lab_cables');
  o.trazos.forEach((t, i) => {
    p.tubo({ puntos: t.map(([x, z]) => [x, o.radio + 0.004, z]), radio: o.radio, lados: 6, color: o.colores[i % o.colores.length], sombra: false });
  });
  return p.fin();
});
