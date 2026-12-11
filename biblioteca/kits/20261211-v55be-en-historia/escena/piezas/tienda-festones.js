import { Pieza, registrar } from '../motor/src/motor.js';

// Friso de tela festoneada para el borde alto de las paredes de un pabellón (la espalda en z = 0, cuelga hacia abajo desde y = 0).
registrar('tienda_feston', { mundo: 'comun', desc: 'Friso de tela con festones y flecos dorados (largo x 0,5 m) que cuelga de y = 0 hacia abajo; espalda en z = 0.', op: { largo: 9, color: '#e9d9ae', borde: '#d9a521', n: 0 } }, (o) => {
  const p = new Pieza('tienda_feston');
  const L = o.largo, n = o.n || Math.round(L / 0.75), w = L / n;
  const bajo = [];
  for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) { const f = k / 6; bajo.push([-L / 2 + (i + f) * w, -0.12 - 0.3 * Math.sin(f * Math.PI)]); }
  bajo.push([L / 2, -0.12]);
  const forma = [[-L / 2, 0], [L / 2, 0], ...bajo.reverse()];
  p.extrusion({ forma, fondo: 0.07, en: [0, 0, 0.0], color: o.color, tinta: true });
  p.caja({ tam: [L, 0.07, 0.1], en: [0, -0.07, 0.0], color: o.borde, funde: true });
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + i * w + w / 2;
    p.esfera({ radio: 0.05, en: [x, -0.46, 0.07], lados: 8, color: o.borde });
  }
  return p.fin();
});
