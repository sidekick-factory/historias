// plaza_canal — tramo de canal a lo largo de X: agua con reflejos del amanecer entre dos muros de ladrillo bajos con
// bolardos. Pegado al suelo (el agua a 2 cm, los muros a 0,22 m). Origen en el centro; `largo` en X, `ancho` del agua en Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('plaza_canal', { mundo: 'comun', desc: 'Canal de Ámsterdam: agua entre dos muros de ladrillo bajos, con bolardos y reflejos de luz.', op: { largo: 30, ancho: 4, color: '#2b7aa8', reflejo: '#ffb070', muro: '#9a4a36', cierre: 0 } }, (o) => {
  const p = new Pieza('plaza_canal', { tinta: 'suelo' });
  const L = o.largo, A = o.ancho;
  p.plano({ tam: [L, A], suelo: true, en: [0, 0.03, 0], textura: tex.agua({ color: o.color, metros: 6 }), tinta: false, sombra: false });
  // reflejos: franjas largas de luz rosa y naranja del cielo
  for (let i = 0; i < 9; i++) {
    const x = ((i * 0.618) % 1 - 0.5) * L * 0.9, z = (((i * 0.37) % 1) - 0.5) * A * 0.7;
    p.plano({ tam: [1.8 + (i % 3) * 1.1, 0.14], suelo: true, en: [x, 0.04, z], color: i % 2 ? o.reflejo : '#ff9aa8', alfa: 0.55, emite: i % 2 ? o.reflejo : '#ff9aa8', fuerza: 0.5, tinta: false, sombra: false });
  }
  for (const s of [-1, 1]) {
    p.caja({ tam: [L, 0.24, 0.5], en: [0, 0, s * (A / 2 + 0.25)], textura: tex.ladrillo({ color: o.muro }), tinta: true });
    p.caja({ tam: [L, 0.07, 0.62], en: [0, 0.24, s * (A / 2 + 0.25)], color: '#e6dcc4' });
    for (let x = -L / 2 + 1.5; x < L / 2; x += 5) { p.cilindro({ radio: 0.11, alto: 0.5, lados: 8, en: [x, 0.3, s * (A / 2 + 0.25)], color: '#2d2a38' }); p.esfera({ radio: 0.11, en: [x, 0.8, s * (A / 2 + 0.25)], color: '#2d2a38' }); }
  }
  if (o.cierre) { const x = o.cierre * (L / 2 + 0.25); p.caja({ tam: [0.5, 0.24, A + 1.5], en: [x, 0, 0], textura: tex.ladrillo({ color: o.muro }) }); p.caja({ tam: [0.62, 0.07, A + 1.6], en: [x, 0.24, 0], color: '#e6dcc4' }); }
  return p.fin();
});
