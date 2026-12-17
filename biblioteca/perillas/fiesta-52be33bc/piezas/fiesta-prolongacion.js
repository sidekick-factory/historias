// Prolonga la sala de fiesta (9 × 7 m) hacia la cámara: suelo, techo y las dos paredes de z = +3.5 hasta z = +3.5 + largo, para que los
// planos generales (cámara fuera de la sala, a z ≈ 7) no vean el vacío por arriba ni por abajo. Debe llevar los MISMOS colores que `sala`.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('fiesta_prolongacion', { mundo: 'comun', desc: 'Suelo, techo y paredes laterales que continúan la sala de fiesta hacia la cámara (z de +3,5 a +3,5+largo).',
  op: { ancho: 9, alto: 3.4, largo: 7, z0: 3.5, pared: '#f08a2c', suelo: '#e2b98b', techo: '#6a2a7a', zocalo: '#fff0c8', zocaloAlto: 0.5 } }, (o) => {
  const p = new Pieza('fiesta_prolongacion', { tinta: 'suelo' });
  const W = o.ancho, H = o.alto, L = o.largo, G = 0.25, zc = o.z0 + L / 2;
  p.plano({ suelo: true, tam: [W + G * 2, L], en: [0, 0, zc], textura: tex.baldosa({ color: o.suelo }), sombra: false });
  p.plano({ suelo: true, tam: [W + G * 2, L], en: [0, H, zc], gira: [180, 0, 0], color: o.techo, sombra: false });
  for (const s of [-1, 1]) {
    p.muro({ tam: [L, H, G], en: [s * (W / 2 + G / 2), 0, zc], gira: -90, textura: tex.enlucido({ color: o.pared }), sombra: false });
    p.caja({ tam: [L, o.zocaloAlto, 0.05], en: [s * (W / 2 - 0.02), 0, zc], gira: -90, color: o.zocalo, sombra: false });
  }
  return p.fin();
});
