// Encimera de cocina corrida (plató cocina): muebles bajos con cajones y puertas, encimera, fregadero con grifo y
// fogones con horno opcionales. Mira a +Z; la trasera en z = −fondo/2 (pégala a la pared). Encimera a `alto`.
//   ['cocina-encimera', { en: [x, 0, zPared + fondo/2], ancho: 3.4, fregadero: 1.5, fogones: 2.8 }]  (x en coordenadas de la pieza)
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('cocina-encimera', { mundo: 'comun', desc: 'Encimera de cocina con muebles bajos, fregadero y fogones con horno (x de cada uno relativa a la pieza). Mira a +Z.', op: { ancho: 3.4, alto: 0.95, fondo: 0.6, color: '#7cc4ef', encimera: '#f4e6c8', tirador: '#ffc93c', fregadero: null, fogones: null, trapo: '#ff6b6b' } }, (o) => {
  const p = new Pieza('cocina-encimera');
  const W = o.ancho, H = o.alto, D = o.fondo, zf = D / 2 - 0.04;   // zf: cara de los muebles
  p.caja({ tam: [W - 0.04, 0.1, D - 0.1], en: [0, 0, -0.05], color: '#3a3d4a' });                      // zócalo
  p.caja({ tam: [W, H - 0.14, D - 0.04], en: [0, 0.1, -0.02], color: o.color });                       // cuerpo
  p.caja({ tam: [W + 0.04, 0.045, D + 0.03], en: [0, H - 0.045, 0], textura: tex.marmol({ color: o.encimera }) });
  const n = Math.max(1, Math.round(W / 0.6)), mw = W / n, claro = '#ffffff';
  for (let i = 0; i < n; i++) {
    const cx = -W / 2 + mw * (i + 0.5);
    if (o.fogones != null && Math.abs(cx - o.fogones) < mw / 2) {
      // horno: panel de mandos, puerta con ventanilla y asa
      p.caja({ tam: [mw - 0.04, 0.12, 0.02], en: [cx, H - 0.2, zf], color: '#f3efe6' });
      for (let k = 0; k < 4; k++) p.cilindro({ radio: 0.022, alto: 0.03, lados: 10, en: [cx - 0.18 + k * 0.12, H - 0.14, zf + 0.01], gira: [90, 0, 0], color: '#2b2f3c', funde: true });
      p.caja({ tam: [mw - 0.06, 0.58, 0.025], en: [cx, 0.14, zf], color: '#f3efe6' });
      p.caja({ tam: [mw - 0.22, 0.28, 0.01], en: [cx, 0.24, zf + 0.015], color: '#2b2333', emite: '#ff9a3c', fuerza: 0.35, funde: true });
      p.tubo({ puntos: [[cx - mw / 2 + 0.1, 0.66, zf + 0.02], [cx - mw / 2 + 0.1, 0.66, zf + 0.06], [cx + mw / 2 - 0.1, 0.66, zf + 0.06], [cx + mw / 2 - 0.1, 0.66, zf + 0.02]], radio: 0.012, curva: false, color: '#c9ced8' });
      if (o.trapo) { // trapo colgado del asa
        const t = tex.tela({ color: o.trapo, metros: 0.3 });
        p.caja({ tam: [0.2, 0.34, 0.012], en: [cx + 0.06, 0.34, zf + 0.07], gira: [4, 0, 3], textura: t });
        p.caja({ tam: [0.2, 0.04, 0.014], en: [cx + 0.06, 0.4, zf + 0.072], gira: [4, 0, 3], color: claro, funde: true });
      }
    } else {
      // cajón arriba y puerta abajo, con su moldura y tirador
      p.caja({ tam: [mw - 0.05, 0.17, 0.022], en: [cx, H - 0.27, zf], color: o.color });
      p.caja({ tam: [0.14, 0.025, 0.02], en: [cx, H - 0.2, zf + 0.02], color: o.tirador });
      p.caja({ tam: [mw - 0.05, H - 0.5, 0.022], en: [cx, 0.13, zf], color: o.color });
      p.caja({ tam: [mw - 0.17, H - 0.64, 0.01], en: [cx, 0.2, zf + 0.015], color: '#a8dcfa', funde: true });
      p.esfera({ radio: 0.022, en: [cx + mw / 2 - 0.08, H - 0.45, zf + 0.03], lados: 10, color: o.tirador });
    }
  }
  if (o.fregadero != null) { // seno de acero y grifo de cuello de cisne
    const x = o.fregadero;
    p.caja({ tam: [0.62, 0.008, 0.42], en: [x, H, 0], color: '#c9ced8', tinta: true });
    p.caja({ tam: [0.54, 0.004, 0.34], en: [x, H + 0.008, 0], color: '#6d7688', funde: true, tinta: false });
    p.tubo({ puntos: [[x, H, -D / 2 + 0.07], [x, H + 0.3, -D / 2 + 0.07], [x, H + 0.33, -D / 2 + 0.18], [x, H + 0.24, -D / 2 + 0.24]], radio: 0.016, color: '#d4dae4' });
    for (const s of [-1, 1]) p.cilindro({ radio: 0.025, alto: 0.06, lados: 8, en: [x + s * 0.1, H, -D / 2 + 0.07], color: s < 0 ? '#e23b3b' : '#2a7de1' });
  }
  if (o.fogones != null) { // placa con cuatro fuegos
    const x = o.fogones;
    p.caja({ tam: [0.6, 0.015, 0.5], en: [x, H, 0], color: '#2b2f3c' });
    for (const [dx, dz, r] of [[-0.14, 0.11, 0.075], [0.14, 0.11, 0.06], [-0.14, -0.12, 0.06], [0.14, -0.12, 0.075]]) {
      p.cilindro({ radio: r, alto: 0.012, lados: 16, en: [x + dx, H + 0.015, dz], color: '#55596a', funde: true });
      p.cilindro({ radio: r * 0.45, alto: 0.014, lados: 12, en: [x + dx, H + 0.016, dz], color: '#8a8fa0', funde: true });
    }
  }
  return p.fin();
});
