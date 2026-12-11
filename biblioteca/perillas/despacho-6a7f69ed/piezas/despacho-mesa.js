// Mesa grande de despacho (nogal, tapa de cuero verde, dos cajoneras con tiradores dorados). 3 × 1,3 m, alto 0,78. Los visitantes quedan en +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('despacho_mesa', { mundo: 'comun', desc: 'Mesa de despacho enorme de nogal y cuero verde (3 × 1,3 m, alto 0,78); el frente tallado mira a +Z.', op: { largo: 3, fondo: 1.3, madera: '#6b3418', cuero: '#1f7a4d', oro: '#e3b33d' } }, (o) => {
  const p = new Pieza('despacho_mesa');
  const L = o.largo, F = o.fondo, A = 0.78;
  // tablero
  p.caja({ tam: [L, 0.07, F], en: [0, A - 0.07, 0], color: o.madera });
  p.caja({ tam: [L - 0.3, 0.012, F - 0.3], en: [0, A, 0], color: o.cuero, sombra: false });
  // cajoneras laterales
  for (const s of [-1, 1]) {
    const cx = s * (L / 2 - 0.45);
    p.caja({ tam: [0.9, A - 0.07, F - 0.1], en: [cx, 0, 0], color: o.madera });
    for (let i = 0; i < 3; i++) {
      const y = 0.12 + i * 0.21;
      p.caja({ tam: [0.78, 0.17, 0.02], en: [cx, y, F / 2 - 0.045], color: '#8a4a26' });
      p.caja({ tam: [0.22, 0.04, 0.04], en: [cx, y + 0.065, F / 2 - 0.02], color: o.oro });
    }
  }
  // frente central tallado (hueco de las rodillas con panel)
  p.caja({ tam: [L - 1.8, 0.62, 0.06], en: [0, 0.08, -F / 2 + 0.1], color: '#552811' });
  p.caja({ tam: [L - 2.1, 0.5, 0.02], en: [0, 0.14, F / 2 - 0.55], color: '#7a3d1d', sombra: false });
  // zócalo
  p.caja({ tam: [L - 0.1, 0.06, F - 0.05], en: [0, 0, 0], color: '#3a1b0b', sombra: false });
  return p.fin();
});

registrar('despacho_sillon', { mundo: 'comun', desc: 'Sillón de despacho de respaldo muy alto en cuero (1,45 m). Quien se sienta mira a +Z.', op: { color: '#8a1f2c', madera: '#4a230f' } }, (o) => {
  const p = new Pieza('despacho_sillon');
  p.caja({ tam: [0.8, 0.14, 0.75], en: [0, 0.42, 0], color: o.color });
  p.caja({ tam: [0.9, 0.34, 0.8], en: [0, 0.08, 0], color: o.madera });
  p.caja({ tam: [0.8, 0.8, 0.14], en: [0, 0.56, -0.34], color: o.color });
  p.caja({ tam: [0.9, 0.12, 0.2], en: [0, 1.3, -0.34], color: o.madera });
  for (const s of [-1, 1]) p.caja({ tam: [0.12, 0.28, 0.7], en: [s * 0.46, 0.56, 0], color: o.madera });
  return p.fin();
});
