// rio_montoncito: montoncito de arena dorada en el remanso; pivote en la base (y = 0, el lecho del río): el montador lo
// hace crecer con escala (0 = bajo el agua, 1 = asoma 26 cm). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('rio_montoncito', {
  mundo: 'comun',
  desc: 'Montoncito de arena dorada (0,7 m de ancho; asoma 26 cm sobre un agua en y = 0,024). Pivote en la base: crece con escala.',
  op: { radio: 0.34, alto: 0.27, color: '#f7c948', sombra2: '#e0a92e' },
}, (o) => {
  const p = new Pieza('rio_montoncito');
  const R = o.radio, H = o.alto;
  p.esfera({ radio: R, media: true, lados: 12, plana: true, escala: [1.15, H / R, 0.95], color: o.color });
  p.esfera({ radio: R * 0.55, media: true, lados: 10, plana: true, en: [R * 0.75, 0, R * 0.35], escala: [1.2, (H * 0.55) / (R * 0.55), 1], color: o.color, funde: true });
  p.esfera({ radio: R * 0.45, media: true, lados: 10, plana: true, en: [-R * 0.7, 0, -R * 0.3], escala: [1.1, (H * 0.5) / (R * 0.45), 1], color: o.color, funde: true });
  // granos y vetas para que se lea como arena
  const pts = [[0.1, 0.8, 0.3], [-0.3, 0.55, 0.5], [0.4, 0.5, -0.2], [-0.15, 0.7, -0.4], [0.25, 0.35, 0.65], [-0.5, 0.3, 0.1], [0.6, 0.25, 0.3], [0.0, 0.92, -0.05]];
  for (const [x, ky, z] of pts) {
    const r2 = Math.max(0, 1 - ky * ky), X = x * R * 1.1, Z = z * R * 0.9;
    p.esfera({ radio: 0.022, lados: 5, en: [X, ky * H + 0.005, Z], color: o.sombra2, tinta: false, sombra: false });
    if (r2 < 0) break;
  }
  p.esfera({ radio: R * 0.3, lados: 8, en: [-R * 0.1, H * 0.86, R * 0.15], escala: [1.4, 0.25, 1], color: '#fff1b8', tinta: false, sombra: false });
  return p.fin();
});
