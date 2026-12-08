// Atraque: bolardo de hierro, cabo tendido y rollo de cuerda.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('muelle_bolardo', { mundo: 'comun', desc: 'Bolardo de hierro de 0,55 m (cabeza ancha) para amarrar un barco.', op: { color: '#2f3442', alto: 0.55 } }, (o) => {
  const p = new Pieza('muelle_bolardo');
  const h = o.alto;
  p.torno({ perfil: [[0.24, 0], [0.2, h * 0.14], [0.13, h * 0.3], [0.13, h * 0.66], [0.27, h * 0.78], [0.27, h * 0.96], [0.001, h]], lados: 12, color: o.color });
  return p.fin();
});

registrar('muelle_cabo', { mundo: 'comun', desc: 'Cabo tendido entre dos puntos (`desde`, `hasta`, relativos a la pieza) con una pequeña comba (`caida`).', op: { desde: [0, 0.4, 0], hasta: [2, 0.8, -2], caida: 0.25, radio: 0.04, color: '#c9a469' } }, (o) => {
  const p = new Pieza('muelle_cabo');
  const [a, b] = [o.desde, o.hasta], pts = [];
  for (let i = 0; i <= 8; i++) {
    const k = i / 8;
    pts.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(Math.PI * k) * o.caida, a[2] + (b[2] - a[2]) * k]);
  }
  p.tubo({ puntos: pts, radio: o.radio, color: o.color });
  return p.fin();
});

registrar('muelle_rollo', { mundo: 'comun', desc: 'Rollo de cuerda gruesa en el suelo (0,7 m de diámetro, 0,25 de alto).', op: { color: '#c9a469' } }, (o) => {
  const p = new Pieza('muelle_rollo');
  p.cilindro({ radio: 0.36, alto: 0.24, lados: 14, color: o.color });
  p.cilindro({ radio: 0.14, alto: 0.02, lados: 10, en: [0, 0.24, 0], color: '#6a5030' });
  for (let i = 0; i < 3; i++) p.cilindro({ radio: 0.375, alto: 0.03, lados: 14, en: [0, 0.04 + i * 0.08, 0], color: util.tono(o.color, 0.82) });
  p.tubo({ puntos: [[0.3, 0.2, 0.0], [0.55, 0.12, 0.2], [0.85, 0.03, 0.35], [1.2, 0.03, 0.3]], radio: 0.045, color: o.color });
  return p.fin();
});
