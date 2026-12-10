import { Pieza, registrar } from '../motor/src/motor.js';

// Losa alta y oscura con franjas de luz: la «arquitectura» del vacío de la cabeza.
registrar('mente_monolito', { mundo: 'comun', desc: 'Losa alta con franjas luminosas.', op: { alto: 6, ancho: 1.6, fondo: 0.8, color: '#26388f', luz: '#46d6ff', franjas: 3 } }, (o) => {
  const p = new Pieza('mente_monolito');
  p.caja({ tam: [o.ancho, o.alto, o.fondo], en: [0, 0, 0], color: o.color });
  for (let i = 0; i < o.franjas; i++) {
    const y = o.alto * (0.25 + i * (0.6 / Math.max(1, o.franjas - 1)));
    p.caja({ tam: [o.ancho * 0.7, 0.07, 0.03], en: [0, y, o.fondo / 2 + 0.012], color: o.luz, emite: o.luz, fuerza: 1.2, tinta: false, sombra: false });
  }
  p.caja({ tam: [0.06, o.alto * 0.9, 0.03], en: [o.ancho / 2 - 0.12, o.alto * 0.04, o.fondo / 2 + 0.012], color: o.luz, emite: o.luz, fuerza: 1.0, tinta: false, sombra: false });
  // ventanitas de luz: la losa deja de ser un plano liso
  const nx = Math.max(2, Math.round(o.ancho / 0.45)), ny = Math.floor(o.alto / 0.7);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if ((i * 7 + j * 13 + Math.round(o.alto)) % 3 === 0) continue;
    const x = (i - (nx - 1) / 2) * (o.ancho * 0.7 / nx) * 1.25;
    p.caja({ tam: [0.16, 0.16, 0.02], centro: true, en: [x - 0.1, 0.5 + j * 0.7 * 0.97, o.fondo / 2 + 0.01], color: o.luz, emite: o.luz, fuerza: 0.45, tinta: false, sombra: false });
  }
  return p.fin();
});
