// Prolongación del suelo del laboratorio hacia la cámara (la sala no tiene pared de frente): mismas baldosas, mismo reparto
// de losas que el suelo de la sala (empieza en z = 4.75), con una franja de seguridad amarilla y negra.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('lab_suelo', {
  mundo: 'actual',
  desc: 'Suelo de baldosas que continúa el de la sala hacia la cámara (empieza en z = 4,75 si se pone en z = 4,75 + fondo/2).',
  op: { ancho: 12.5, fondo: 8, color: '#f2e3b8', color2: '#e0c88a', junta: '#a8946a', n: 4, metros: 2.4 },
}, (o) => {
  const p = new Pieza('lab_suelo', { tinta: 'suelo' });
  const t = tex.baldosa({ color: o.color, color2: o.color2, junta: o.junta, n: o.n, metros: o.metros });
  p.plano({ suelo: true, tam: [o.ancho, o.fondo], textura: t, uv: [0, -o.fondo / o.metros, 1, 1], sombra: false });
  return p.fin();
});
