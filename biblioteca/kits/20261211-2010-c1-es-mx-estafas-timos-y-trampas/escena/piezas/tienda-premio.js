// Cartel del premio gordo de la tienda: panel de pared con marquesina de bombillas, cifra y termómetro de nivel.
// Centrado en su origen (espalda en z = 0). Estado de reposo = final: cifra de 5 millones, barra llena y estrella `tope` encendida.
// partes: cifra1..cifra5 ($1,000,000 … $5,000,000; solo cifra5 visible), nivel (barra roja: scale.y de 0.03 a 1, nace abajo), tope (estrella).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_premio', {
  mundo: 'actual',
  desc: 'Panel de pared del premio gordo (2,1 × 1,3 m, centrado, espalda en z = 0): marquesina de bombillas, cifra «$5,000,000», termómetro. partes.cifra1..cifra5 (visible solo la 5), partes.nivel (scale.y 0..1), partes.tope (estrella que parpadea).',
  op: { ancho: 2.1, alto: 1.3, marco: '#f5b021', fondo: '#1c2d8c' },
}, (o) => {
  const p = new Pieza('tienda_premio');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W, H, 0.1], en: [0, 0, 0.05], centro: true, color: o.marco });
  p.caja({ tam: [W - 0.16, H - 0.16, 0.03], en: [0, 0, 0.105], centro: true, color: o.fondo });
  const zc = 0.125;
  p.cartel({ tam: [1.4, 0.26], texto: 'PREMIO GORDO', fondo: '#e0312a', colorTexto: '#fff3c4', borde: '#7a1a12', en: [-0.2, 0.42, zc] });
  p.cartel({ tam: [1.2, 0.18], texto: 'ACUMULADO', fondo: '#f5b021', colorTexto: '#7a1a12', borde: '#7a1a12', en: [-0.2, -0.36, zc] });
  const cifras = ['$1,000,000', '$2,000,000', '$3,000,000', '$4,000,000', '$5,000,000'];
  cifras.forEach((t, i) => {
    const c = p.parte('cifra' + (i + 1), { en: [-0.2, 0.02, zc + 0.002 * i] });
    c.cartel({ tam: [1.5, 0.46], texto: t, fondo: '#0d1a5c', colorTexto: '#ffd23a', borde: '#f5b021', en: [0, 0, 0] });
  });
  // termómetro
  const tx = 0.76;
  p.caja({ tam: [0.17, 0.8, 0.03], en: [tx, -0.38, 0.12], color: '#fff6df' });
  p.esfera({ radio: 0.12, en: [tx, -0.44, 0.15], color: '#e5271f', emite: '#ff3b2a', fuerza: 0.5 });
  for (let i = 0; i <= 6; i++) p.caja({ tam: [i % 2 ? 0.05 : 0.08, 0.014, 0.012], en: [tx - 0.15, -0.36 + i * 0.125, 0.125], color: o.marco, tinta: false });
  const nivel = p.parte('nivel', { en: [tx, -0.34, 0.145] });
  nivel.caja({ tam: [0.09, 0.74, 0.02], en: [0, 0, 0], color: '#ef2b22', emite: '#ff4a3a', fuerza: 0.45, tinta: false });
  // estrella del tope
  const tope = p.parte('tope', { en: [tx, 0.47, 0.17] });
  const estrella = (r1, r2) => { const f = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? r2 : r1; f.push([Math.cos(a) * r, Math.sin(a) * r]); } return f; };
  tope.extrusion({ forma: estrella(0.2, 0.1), fondo: 0.02, en: [0, 0, -0.02], color: '#e0312a', tinta: false });
  tope.extrusion({ forma: estrella(0.15, 0.075), fondo: 0.02, en: [0, 0, 0.0], color: '#ffe23a', emite: '#ffd23a', fuerza: 1.2, tinta: false });
  // marquesina de bombillas en el marco
  const bx = W / 2 - 0.04, by = H / 2 - 0.04;
  const nx = Math.round(W / 0.15), ny = Math.round(H / 0.15);
  for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) p.esfera({ radio: 0.024, lados: 8, en: [-bx + (i * 2 * bx) / nx, s * by, 0.115], color: '#fff3a6', emite: '#fff3a6', fuerza: 1.3, tinta: false, sombra: false });
  for (let j = 1; j < ny; j++) for (const s of [-1, 1]) p.esfera({ radio: 0.024, lados: 8, en: [s * bx, -by + (j * 2 * by) / ny, 0.115], color: '#fff3a6', emite: '#fff3a6', fuerza: 1.3, tinta: false, sombra: false });
  const g = p.fin();
  for (let i = 1; i <= 4; i++) g.userData.partes['cifra' + i].visible = false;
  return g;
});
