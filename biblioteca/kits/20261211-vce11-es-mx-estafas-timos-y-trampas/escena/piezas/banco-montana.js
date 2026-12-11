// Montaña de fajos de billetes: cuatro gradas de fajos apilados (5 m de ancho en la base, 2,2 m de alto), con fajos sueltos
// por los bordes, un derrame delante y monedas arriba. Se sube por detrás (-Z) y la cima (plana, 1,6 x 1,1 m) queda a 2,2 m.
import { Pieza, registrar, tex, texturaPropia, util } from '../motor/src/motor.js';

const { azar, tono } = util;

function texFajos(color) {
  return texturaPropia('banco_fajos_' + color, 1.2, 512, (g, w, h, r) => {
    const filas = 6, cols = 3, fh = h / filas, fw = w / cols;
    g.fillStyle = tono(color, 0.55); g.fillRect(0, 0, w, h);
    for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
      const x = i * fw + (j % 2) * fw * 0.5 - fw * 0.5, k = 0.85 + r() * 0.3;
      for (const dx of [0, w]) {
        g.fillStyle = tono(color, k); g.fillRect(x + dx + 3, j * fh + 3, fw - 6, fh - 6);
        g.fillStyle = '#fff1cf'; g.fillRect(x + dx + fw * 0.4, j * fh + 3, fw * 0.2, fh - 6);
        g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x + dx + 3, j * fh + 3, fw - 6, 6);
        g.fillStyle = 'rgba(20,60,30,0.35)'; g.fillRect(x + dx + 3, j * fh + fh - 9, fw - 6, 6);
      }
    }
  });
}

function fajo(p, en, gira, s, color) {
  p.caja({ tam: [s, s * 0.22, s * 0.46], en, gira, color });
  p.caja({ tam: [s * 0.2, s * 0.235, s * 0.475], en, gira, color: '#fff6dc', funde: true });
}

registrar('banco_montana', {
  mundo: 'comun',
  desc: 'Montaña de fajos de billetes de 5 m de base y 2,2 m de alto, de gradas (se trepa por detrás, -Z); cima plana a y = 2,2.',
  op: { color: '#4fae5a', semilla: 3, escala: 1 },
}, (o) => {
  const p = new Pieza('banco_montana');
  const r = azar(o.semilla), t = texFajos(o.color);
  const gradas = [[5.0, 3.8, 0, 0], [4.0, 3.1, 0.55, -0.1], [3.0, 2.4, 1.1, -0.25], [2.0, 1.7, 1.65, -0.4]];
  for (const [ax, az, y, dz] of gradas) p.caja({ tam: [ax, 0.56, az], en: [0, y, dz], textura: t });
  // fajos sueltos en el borde de cada grada (rompen la línea recta)
  gradas.forEach(([ax, az, y, dz], k) => {
    const n = 11 - k * 2;
    for (let i = 0; i < n; i++) {
      const lado = i % 4, u = r.entre(-0.45, 0.45);
      const x = lado < 2 ? u * ax : (lado === 2 ? -1 : 1) * (ax / 2 - 0.15), z = dz + (lado < 2 ? (lado === 0 ? 1 : -1) * (az / 2 - 0.15) : u * az);
      const s = r.entre(0.5, 0.75);
      fajo(p, [x, y + 0.56, z], r.entre(-40, 40), s, i % 3 === 0 ? tono(o.color, 0.88) : o.color);
    }
  });
  // un segundo piso de fajos sueltos sobre la cima
  for (let i = 0; i < 6; i++) fajo(p, [r.entre(-0.7, 0.7), 2.21 + (i > 3 ? 0.15 : 0), r.entre(-0.6, 0.3) - 0.4], r.entre(-60, 60), 0.6, o.color);
  // derrame delante (+Z): torres de fajos desiguales
  const torres = [[-2.2, 2.1, 5], [-1.2, 2.3, 3], [0.6, 2.2, 7], [2.0, 2.15, 4], [2.7, 1.9, 2]];
  torres.forEach(([x, z, n], i) => {
    for (let k = 0; k < n; k++) fajo(p, [x + r.entre(-0.04, 0.04), k * 0.14 + 0.01, z], r.entre(-14, 14) + i * 8, 0.62, k % 2 ? tono(o.color, 0.9) : o.color);
  });
  // fajos tirados por el suelo
  for (let i = 0; i < 6; i++) fajo(p, [r.entre(-2.9, 2.9), 0.01, r.entre(1.5, 2.8)], r.entre(0, 180), 0.5, o.color);
  return p.fin();
});
