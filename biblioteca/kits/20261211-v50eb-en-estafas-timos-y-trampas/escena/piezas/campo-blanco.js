// Diana de campo de tiro: tablón con círculos concéntricos rojo/blanco sobre un caballete de madera (1,2 × 1,4 m, tablero a 0,45 m).
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const tono = util.tono;

registrar('campo_blanco', {
  mundo: 'comun',
  desc: 'Diana de tiro: tablón con círculos rojo/blanco sobre caballete (1,2 × 1,4 m; el centro a 1,15 m). Mira a +Z. `agujeros` = disparos que ya tiene.',
  op: { ancho: 1.2, alto: 1.4, color: '#d9322e', fondo: '#f7f1e1', madera: '#a9703c', agujeros: 6, semilla: 1 },
}, (o) => {
  const p = new Pieza('campo_blanco');
  const W = o.ancho, H = o.alto, y0 = 0.45, g = 0.04;
  const cy = y0 + H / 2;

  const t = texturaPropia('campo_blanco:' + [o.color, o.fondo, o.agujeros, o.semilla].join('|'), null, [512, 600], (c, w, h, r) => {
    c.fillStyle = o.fondo; c.fillRect(0, 0, w, h);
    const cx = w / 2, cyy = h * 0.5, R = w * 0.47;
    for (let i = 6; i >= 1; i--) {
      c.beginPath(); c.arc(cx, cyy, (R * i) / 6, 0, Math.PI * 2);
      c.fillStyle = i % 2 === 0 ? o.color : o.fondo; c.fill();
      c.lineWidth = 5; c.strokeStyle = '#3a1a1a'; c.stroke();
    }
    c.beginPath(); c.arc(cx, cyy, R / 12, 0, Math.PI * 2); c.fillStyle = '#2a1414'; c.fill();
    // franja superior con el número
    c.fillStyle = '#2b2f3c'; c.fillRect(0, 0, w, h * 0.07);
    for (let k = 0; k < o.agujeros; k++) {
      const a = r() * Math.PI * 2, d = r() * R * 0.8;
      const x = cx + Math.cos(a) * d, y = cyy + Math.sin(a) * d;
      c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fillStyle = '#1b1010'; c.fill();
      c.strokeStyle = '#f7f1e1'; c.lineWidth = 2; c.stroke();
    }
    c.lineWidth = 14; c.strokeStyle = '#6e4a2c'; c.strokeRect(0, 0, w, h);
  }, o.semilla * 7 + 3);

  // tablero y marco
  p.caja({ tam: [W, H, 0.05], en: [0, y0, 0], textura: tex.madera({ color: o.madera }) });
  p.plano({ tam: [W - 0.04, H - 0.04], en: [0, cy, 0.027], textura: t, funde: true, tinta: false });
  // caballete: dos patas traseras inclinadas, una pata central delantera corta, travesaño
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.07, 1.56, 0.07], en: [sx * (W / 2 - 0.1), 0.72, -0.3], centro: true, gira: [15, 0, 0], color: tono(o.madera, 0.85) });
    p.caja({ tam: [0.08, y0 + 0.2, 0.08], en: [sx * (W / 2 - 0.1), 0, -0.02], color: tono(o.madera, 0.9) });
  }
  p.caja({ tam: [W - 0.1, 0.06, 0.05], en: [0, 0.3, -0.12], color: tono(o.madera, 0.75) });
  // remates del marco y número de la diana
  p.caja({ tam: [W + g, 0.05, 0.07], en: [0, y0 + H - 0.01, 0], color: tono(o.madera, 0.7) });
  p.caja({ tam: [W + g, 0.05, 0.07], en: [0, y0 - 0.03, 0], color: tono(o.madera, 0.7) });
  return p.fin();
});
