import { Pieza, registrar } from '../motor/src/motor.js';

// Rejilla de luz sobre el suelo del vacío: líneas finas que emiten + dos anillos que marcan el escenario.
registrar('mente_rejilla', { mundo: 'comun', desc: 'Rejilla luminosa de suelo con anillos concéntricos.', op: { medio: 16, paso: 1.5, color: '#3d8bff', anillos: [4.6, 8.5, 13] } }, (o) => {
  const p = new Pieza('mente_rejilla', { tinta: 'suelo' });
  const m = o.medio, ancho = 0.07;
  for (let x = -m; x <= m + 0.01; x += o.paso) {
    p.caja({ tam: [ancho, 0.004, m * 2], en: [x, 0.04, 0], color: o.color, emite: o.color, fuerza: 0.85, tinta: false, sombra: false });
  }
  for (let z = -m; z <= m + 0.01; z += o.paso) {
    p.caja({ tam: [m * 2, 0.004, ancho], en: [0, 0.04, z], color: o.color, emite: o.color, fuerza: 0.85, tinta: false, sombra: false });
  }
  // anillos: segmentos cortos que emiten, para no tapar la rejilla
  o.anillos.forEach((r, i) => {
    const n = Math.round(r * 9), long = (2 * Math.PI * r) / n + 0.02;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      p.caja({ tam: [long, 0.004, 0.12], centro: true, en: [Math.cos(a) * r, 0.045 + i * 0.002, Math.sin(a) * r], gira: -a * 180 / Math.PI + 90, color: '#7fd0ff', emite: '#7fd0ff', fuerza: 1.2, tinta: false, sombra: false });
    }
  });
  return p.fin();
});
