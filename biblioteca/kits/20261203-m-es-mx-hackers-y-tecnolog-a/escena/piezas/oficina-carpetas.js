// Torre de carpetas apiladas (0,5 m de ancho, `alto` m) con rótulo «SDINET» en el lomo y sellos rojos «TOP SECRET».
// El frente da a +Z. `sellos: false` la deja sin sellos rojos (solo rótulos).
import { Pieza, registrar, util } from '../motor/src/motor.js';

const COLORES = ['#e8a317', '#2f6fd8', '#2fa855', '#8a3fc7', '#e9d9b0', '#d6402f', '#f2c230', '#3aa6c9'];

registrar('oficina_carpetas', { mundo: 'actual', desc: 'Torre de carpetas con rótulo SDINET y sellos TOP SECRET (frente a +Z).', op: { alto: 3.0, semilla: 1, sellos: true } }, (o) => {
  const p = new Pieza('oficina_carpetas');
  const r = util.azar(o.semilla * 7.7);
  let y = 0, i = 0;
  while (y < o.alto - 0.06) {
    const th = 0.075 + r() * 0.03;
    const jx = (r() - 0.5) * 0.07, jz = (r() - 0.5) * 0.05, ry = (r() - 0.5) * 7;
    const w = 0.5 + r() * 0.06, d = 0.36;
    const c = COLORES[Math.floor(r() * COLORES.length)];
    p.caja({ tam: [w, th, d], en: [jx, y, jz], gira: [0, ry, 0], color: c });
    const a = (ry * Math.PI) / 180, fz = d / 2 + 0.006;
    const fx = jx + Math.sin(a) * fz, fzz = jz + Math.cos(a) * fz;
    if (i % 5 === 2 && o.sellos) {
      p.cartel({ tam: [0.3, th * 0.8], texto: 'TOP SECRET', fondo: '#d42222', colorTexto: '#ffffff', borde: '#7a0f0f', en: [fx + Math.cos(a) * 0.06, y + th * 0.5, fzz - Math.sin(a) * 0.06], gira: [0, ry + (r() - 0.5) * 6, 0] });
    } else if (i % 3 === 0) {
      p.cartel({ tam: [0.2, th * 0.72], texto: 'SDINET', fondo: '#f6f3ea', colorTexto: '#1d3a8a', borde: '#bcb8a8', en: [fx - Math.cos(a) * 0.1, y + th * 0.5, fzz + Math.sin(a) * 0.1], gira: [0, ry, 0] });
    }
    y += th; i++;
  }
  // un par de hojas asomando arriba
  p.caja({ tam: [0.42, 0.01, 0.3], en: [0.02, y, 0.02], gira: [0, 14, 2], color: '#fffaf0' });
  p.caja({ tam: [0.4, 0.01, 0.3], en: [-0.03, y + 0.01, 0.0], gira: [0, -20, -3], color: '#f2ecd8' });
  return p.fin();
});
