// Balda de pared con libros, un robotito de juguete y un cactus; y una guirnalda de bombillas de colores. Todo con prefijo cuarto_.
import { Pieza, util, registrar } from '../motor/src/motor.js';

registrar('cuarto_balda', {
  mundo: 'actual',
  desc: 'Balda de pared de 1,1 m (espalda en z = 0, origen en el centro del borde inferior) con libros de colores, un robotito y un cactus.',
  op: { largo: 1.1, madera: '#7a4a2c' },
}, (o) => {
  const p = new Pieza('cuarto_balda');
  p.caja({ tam: [o.largo, 0.035, 0.2], en: [0, 0, 0.1], color: o.madera });
  for (const s of [-1, 1]) p.caja({ tam: [0.03, 0.12, 0.03], en: [s * (o.largo / 2 - 0.1), -0.12, 0.03], color: '#2c2e3a', funde: true });
  const libros = [['#e8318a', 0.26], ['#f6c820', 0.3], ['#2f9fd6', 0.24], ['#7b3fd0', 0.28], ['#ffffff', 0.22]];
  let x = -o.largo / 2 + 0.07;
  libros.forEach(([c, h], i) => { const w = 0.045 + (i % 2) * 0.015; p.caja({ tam: [w, h, 0.15], en: [x + w / 2, 0.035, 0.11], color: c }); x += w + 0.004; });
  p.caja({ tam: [0.04, 0.26, 0.15], en: [x + 0.12, 0.035, 0.11], gira: [0, 0, -14], color: '#18a8ff' });
  // robotito
  const rx = o.largo / 2 - 0.3;
  p.caja({ tam: [0.1, 0.1, 0.08], en: [rx, 0.035, 0.1], color: '#c8ccd8' });
  p.caja({ tam: [0.085, 0.07, 0.07], en: [rx, 0.135, 0.1], color: '#e6e9f2' });
  p.caja({ tam: [0.02, 0.02, 0.01], en: [rx - 0.02, 0.16, 0.138], color: '#e8318a', emite: '#e8318a', fuerza: 1.5, funde: true });
  p.caja({ tam: [0.02, 0.02, 0.01], en: [rx + 0.02, 0.16, 0.138], color: '#e8318a', emite: '#e8318a', fuerza: 1.5, funde: true });
  p.caja({ tam: [0.006, 0.05, 0.006], en: [rx, 0.205, 0.1], color: '#2c2e3a', funde: true });
  p.esfera({ radio: 0.015, en: [rx, 0.265, 0.1], color: '#f6c820' });
  // cactus
  const cx = o.largo / 2 - 0.12;
  p.cilindro({ radio: 0.04, radio2: 0.032, alto: 0.06, lados: 10, en: [cx, 0.035, 0.1], color: '#e8318a' });
  p.cilindro({ radio: 0.026, alto: 0.12, lados: 8, en: [cx, 0.095, 0.1], color: '#3aa35a' });
  p.cilindro({ radio: 0.014, alto: 0.05, lados: 8, en: [cx + 0.03, 0.14, 0.1], color: '#3aa35a', gira: [0, 0, -50] });
  return p.fin();
});

registrar('cuarto_guirnalda', {
  mundo: 'actual',
  desc: 'Guirnalda de bombillas de colores que cuelga de dos puntos sobre una pared (trasera en z = 0; `desde`/`hasta` en x, y relativos a `en`).',
  op: { largo: 2.6, caida: 0.18, n: 11, luz: false },
}, (o) => {
  const p = new Pieza('cuarto_guirnalda');
  const L = o.largo, pts = [];
  const cat = (u) => [(u - 0.5) * L, -4 * o.caida * u * (1 - u), 0.01];
  for (let i = 0; i <= 12; i++) pts.push(cat(i / 12));
  p.tubo({ puntos: pts, radio: 0.004, curva: true, color: '#1b1c26', tinta: false });
  const col = ['#ffd43b', '#ff3f8e', '#4dd2ff', '#ffffff', '#b57bff', '#ffd43b', '#ff3f8e', '#4dd2ff', '#ffffff', '#b57bff', '#ffd43b'];
  for (let i = 0; i < o.n; i++) {
    const u = (i + 0.5) / o.n, [x, y, z] = cat(u);
    p.esfera({ radio: 0.026, en: [x, y - 0.035, z + 0.02], emite: col[i % col.length], fuerza: 2.4, color: col[i % col.length], sombra: false });
  }
  if (o.luz) p.luz({ en: [0, -o.caida, 0.4], color: '#ffd9a0', fuerza: 0.8, alcance: 3 });
  return p.fin();
});
