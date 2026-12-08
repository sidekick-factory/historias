// Torre de carpetas y cajas de archivo apiladas a lo loco, con el sello rojo «ULTRASECRETO». Base en y = 0; mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const MANILA = ['#f2d38a', '#efc56f', '#f5dfa6'];
const CARPETAS = ['#f2d38a', '#f0b9a0', '#a9cdf0', '#f5dfa6', '#c9e3a6'];

registrar('oficina_archivos', { mundo: 'comun', desc: 'Torre de carpetas y cajas de archivo (`alto` de 1 a 2,5 m; `ancho` × `fondo`) con el sello rojo `sello` en las cajas. Cambia con `semilla`. Mira a +Z.',
  op: { alto: 2, ancho: 0.62, fondo: 0.42, sello: 'ULTRASECRETO', semilla: 1 } }, (o) => {
  const p = new Pieza('oficina_archivos');
  const r = util.azar(o.semilla * 7 + 3);
  const W = o.ancho, D = o.fondo;
  let y = 0, i = 0;
  while (y < o.alto - 0.05) {
    const queda = o.alto - y;
    const caja = i % 2 === 0 || queda < 0.12;
    const dx = r.entre(-0.035, 0.035), dz = r.entre(-0.02, 0.02), g = r.entre(-5, 5);
    if (caja) {
      const h = Math.min(queda, r.entre(0.27, 0.34));
      const w = W * r.entre(0.92, 1), c = r.elige(MANILA);
      p.caja({ tam: [w, h, D], en: [dx, y, dz], gira: [0, g, 0], color: c });
      p.caja({ tam: [w + 0.012, Math.min(0.05, h * 0.2), D + 0.012], en: [dx, y + h - Math.min(0.05, h * 0.2), dz], gira: [0, g, 0], color: c, funde: true });
      if (h > 0.18) {
        const rad = (g * Math.PI) / 180, fx = Math.sin(rad) * (D / 2 + 0.008), fz = Math.cos(rad) * (D / 2 + 0.008);
        p.cartel({ texto: o.sello, tam: [w * 0.82, h * 0.42], en: [dx + fx, y + h * 0.45, dz + fz], gira: [0, g, r.entre(-7, 7)], fondo: '#f6e7bd', colorTexto: '#d42222', borde: '#d42222' });
      }
      y += h;
    } else {
      const n = 3 + Math.floor(r() * 4);
      for (let k = 0; k < n; k++) {
        const h = 0.035, w = W * r.entre(0.95, 1.08);
        p.caja({ tam: [w, h, D * r.entre(0.92, 1.05)], en: [dx + r.entre(-0.03, 0.03), y, dz], gira: [0, g + r.entre(-6, 6), 0], color: r.elige(CARPETAS), funde: k > 0 && k % 2 === 0 });
        // hojas que asoman
        if (k % 2) p.caja({ tam: [w * 0.8, 0.012, 0.05], en: [dx + r.entre(-0.08, 0.08), y + 0.012, dz + D / 2 + 0.005], color: '#ffffff', funde: true });
        y += h;
      }
      // etiqueta roja en el lomo del fajo
      p.caja({ tam: [0.14, n * 0.035 * 0.8, 0.006], en: [dx + W * 0.25, y - n * 0.035 * 0.9, dz + D / 2 + 0.025], color: '#d42222' });
    }
    i++;
  }
  // una carpeta suelta encima, torcida, con su sello
  p.caja({ tam: [W * 0.7, 0.025, D * 0.8], en: [0.03, y, 0.02], gira: [0, 14, 0], color: '#f0b9a0' });
  return p.fin();
});
