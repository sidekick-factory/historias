// La barra de arena sumergida y la tierra firme de la que sale. El corte del fondo se ve de frente (cara en z = +0,5 la barra,
// z = +1,5 la tierra); entre las dos queda una rendija de agua de 1 m donde viven algas y peces.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar, tono } from '../motor/src/util.js';
import { hBarra, hTierra, capas, rango, COL_CAPAS } from './arena-perfil.js';

// Barra: origen en la BASE (lecho) y en su eje (z = 0 local): escalar en y/z la hace crecer hacia arriba y hacia el fondo.
// Local: x de −9 (tierra) a 5,2 (punta, que apunta a la isla), cresta a y = 4,2, ancho z de −2,5 a +2,5.
registrar('arena_barra', { mundo: 'comun', desc: 'Barra de arena sumergida en capas (cuña de 14 m, cresta a 4,2 sobre su base, 5 m de ancho), la punta en +X. Origen en la base y el eje; partes.brillo0..5 (destellos).', op: { ancho: 5 } }, (o) => {
  const p = new Pieza('arena_barra', { tinta: 'edificio' });
  const xs = rango(-9, 5.2, 0.4);
  for (const c of capas(hBarra, xs, 0.8)) p.extrusion({ forma: c.forma, fondo: o.ancho, color: c.color });
  const r = azar(7);
  const z0 = o.ancho / 2 + 0.02;
  // guijarros y conchas en el corte de la cara frontal
  for (let i = 0; i < 26; i++) {
    const x = r.entre(-8.4, 4.2), y = r.entre(0.35, Math.max(0.5, hBarra(x) - 0.3));
    const palido = r() < 0.4;
    p.esfera({ radio: r.entre(0.1, 0.19), lados: 10, en: [x, y, z0], escala: [1.2, 0.7, 0.18], color: palido ? '#f6e6ee' : r() < 0.5 ? '#8a4f2c' : '#b0683a' });
  }
  // ondulaciones de arena sobre la cresta (rompen la línea recta)
  for (let x = -8.4; x < 3; x += 1.15) {
    p.esfera({ radio: r.entre(0.5, 0.75), lados: 12, en: [x + r.entre(-0.2, 0.2), hBarra(x) + 0.02, r.entre(-2.0, 1.6)], escala: [1.7, 0.3, 1.1], color: tono('#ffd96a', r.entre(0.94, 1.04)), tinta: false });
  }
  // destellos de luna en el agua sobre la cresta
  const pos = [[-6.5, 0.1, 1.9], [-3.8, 0.2, 2.1], [-1.2, 0.15, 1.7], [1.1, 0.25, 2.0], [2.6, 0.1, 1.3], [-0.2, 0.3, 1.0]];
  pos.forEach(([x, dy, z], i) => {
    const h = p.parte('brillo' + i, { en: [x, hBarra(x) + dy + 0.18, z] });
    h.esfera({ radio: 0.11, lados: 8, color: '#ffffff', emite: '#fff6c8', fuerza: 2.6, tinta: false, sombra: false });
  });
  // charcos de luz: luna fría sobre la cresta y un toque cálido hacia la punta
  p.luz({ en: [-3, 6.4, 3.2], color: '#a8ecff', fuerza: 1.5, alcance: 11 });
  p.luz({ en: [3.2, 5.4, 2.6], color: '#ffe3a0', fuerza: 0.9, alcance: 8 });
  p.anima((t, g) => {
    pos.forEach((q, i) => { const k = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 + i * 1.7)); g.userData.partes['brillo' + i].scale.setScalar(k); });
  });
  return p.fin();
});

// La tierra firme (a la izquierda): playa que baja hasta la cresta. Origen en el lecho; cara frontal a z = +0,5 local.
registrar('arena_tierra', { mundo: 'comun', desc: 'Tierra firme en corte: playa en capas de sedimento de x = −45 a −9, de 31 m de fondo, con la cara frontal en z = +0,5 local.', op: { fondo: 31 } }, (o) => {
  const p = new Pieza('arena_tierra', { tinta: 'edificio' });
  const xs = [-45, -36, -28, -20, -17, -15, -13.5, -12, -10.5, -9];
  const col = ['#f8cf5a', '#f0b040', '#e08a34', '#c46a30', '#a04a2e'];
  for (const c of capas(hTierra, xs, 1.15, col)) p.extrusion({ forma: c.forma, fondo: o.fondo, color: c.color, en: [0, 0, -(o.fondo / 2 - 0.5)] });
  const r = azar(11);
  for (let i = 0; i < 18; i++) {
    const x = r.entre(-34, -9.6), y = r.entre(0.4, hTierra(x) - 0.4);
    p.esfera({ radio: r.entre(0.11, 0.22), lados: 10, en: [x, y, 0.52], escala: [1.2, 0.7, 0.18], color: r() < 0.4 ? '#f6e6ee' : '#7a4a2a' });
  }
  return p.fin();
});
