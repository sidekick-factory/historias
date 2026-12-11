// Pieza de plató «morgue»: sábana blanca sobre un cuerpo tumbado en la losa (para el plano 2 se puede subir con partes.tela).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_sabana', { mundo: 'comun', desc: 'Sábana blanca con el bulto de un cuerpo (pies, rodillas), 1,2 m desde el pie (x=0) hacia +X; apoyada a y = 0 (ponla a la altura de la losa). partes.tela: escala x la alarga/recoge desde el pie.', op: { largo: 1.2, alto: 1, ancho: 0.8, color: '#fbfdff' } }, (o) => {
  const p = new Pieza('morgue_sabana');
  const L = o.largo, A = 0.24 * o.alto;
  const t = p.parte('tela', { en: [0, 0, 0] });
  const f = [[0, 0], [0.0, 0.5], [0.08, 0.95], [0.2, 1.0], [0.3, 0.7], [0.45, 0.62], [0.55, 0.85], [0.68, 0.7], [0.82, 0.66], [0.95, 0.5], [1, 0.25], [1, 0]]
    .map(([x, y]) => [x * L, y * A]);
  t.extrusion({ forma: f, fondo: o.ancho, bisel: 0.015, color: o.color });
  // el borde caído por delante: la sábana cuelga por el frente de la losa
  t.caja({ tam: [L * 0.96, 0.34, 0.025], en: [L / 2, -0.3, o.ancho / 2 + 0.012], color: '#e6eef8', funde: true });
  for (let i = 0; i < 4; i++) t.caja({ tam: [0.02, 0.34, 0.03], en: [L * (0.12 + i * 0.25), -0.3, o.ancho / 2 + 0.02], color: '#cfd9ea', funde: true, tinta: false });
  return p.fin();
});
