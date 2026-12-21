// Luminaria lineal de LED de techo (el origen es el techo; emite hacia abajo) con su carril.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('nube_luminaria', { mundo: 'actual', desc: 'Luminaria lineal de techo, 2,4 m.', op: { largo: 2.4, color: '#bfe4ff', fuerza: 1.6 } }, (o) => {
  const p = new Pieza('nube_luminaria');
  p.caja({ tam: [o.largo + 0.1, 0.05, 0.28], en: [0, -0.05, 0], color: '#8f9bc2' });
  p.caja({ tam: [o.largo, 0.02, 0.18], en: [0, -0.065, 0], emite: o.color, fuerza: o.fuerza, sombra: false, tinta: false });
  return p.fin();
});

registrar('nube_conductos', { mundo: 'actual', desc: 'Haz de tuberías de colores y bandeja de cables a lo largo de X, colgado del techo (origen = techo).', op: { largo: 9, colores: ['#ff8a00', '#2bd4ff', '#ff3d7f'], radio: 0.07, bajada: 0.35 } }, (o) => {
  const p = new Pieza('nube_conductos');
  const L = o.largo;
  o.colores.forEach((c, i) => {
    const z = (i - 1) * 0.2, y = -o.bajada + (i % 2) * 0.06;
    p.cilindro({ radio: o.radio, alto: L, lados: 10, en: [-L / 2, y, z], gira: [0, 0, -90], color: c });
    for (let k = 0; k <= 4; k++) p.cilindro({ radio: o.radio * 1.35, alto: 0.07, lados: 10, en: [-L / 2 + 0.3 + k * (L - 0.6) / 4, y, z], gira: [0, 0, -90], color: '#d9deee' });
  });
  // bandeja de cables
  p.caja({ tam: [L, 0.04, 0.45], en: [0, -o.bajada - 0.2, 0.55], color: '#9aa4c4' });
  p.caja({ tam: [L, 0.07, 0.03], en: [0, -o.bajada - 0.18, 0.78], color: '#9aa4c4', funde: true });
  // soportes
  for (let k = 0; k <= 4; k++) { const x = -L / 2 + 0.5 + k * (L - 1) / 4; p.caja({ tam: [0.04, o.bajada + 0.2, 0.04], en: [x, -o.bajada - 0.2, 0.55], color: '#7a86ad' }); }
  return p.fin();
});

registrar('nube_franja', { mundo: 'actual', desc: 'Franja luminosa pegada al suelo a lo largo de Z (largo m).', op: { largo: 8, ancho: 0.07, color: '#2bd4ff', fuerza: 1.8 } }, (o) => {
  const p = new Pieza('nube_franja');
  p.caja({ tam: [o.ancho, 0.012, o.largo], en: [0, 0.004, 0], color: o.color, emite: o.color, fuerza: o.fuerza, sombra: false, tinta: false });
  return p.fin();
});

registrar('nube_cables', { mundo: 'actual', desc: 'Manojo de cables de colores que bajan de un rack y cruzan el suelo (de `desde` a `hasta`, y = 0 en el suelo).', op: { desde: [0, 1.2, 0], hasta: [1, 0, 2], colores: ['#ff8a00', '#2bd4ff', '#ff3d7f', '#7dff6a'] } }, (o) => {
  const p = new Pieza('nube_cables');
  const [a, b] = [o.desde, o.hasta];
  o.colores.forEach((c, i) => {
    const d = (i - 1.5) * 0.045;
    p.tubo({ puntos: [[a[0] + d, a[1], a[2]], [a[0] + d, 0.04, a[2] + 0.25], [(a[0] + b[0]) / 2 + d * 2, 0.025, (a[2] + b[2]) / 2], [b[0] + d, 0.025, b[2]]], radio: 0.018, lados: 6, color: c, tinta: false });
  });
  return p.fin();
});
