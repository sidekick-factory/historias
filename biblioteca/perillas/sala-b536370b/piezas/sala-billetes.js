// Montón de billetes verdes que crece: `partes.monton` tiene su pivote en la base (escala y desde el montador).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('sala_billetes', {
  mundo: 'dinero',
  desc: 'Montón de fajos de billetes verdes (~0,6 m de ancho, `alto` 1,0 m) con billetes sueltos al pie. partes.monton: pivote en la base (scale.y de 0,05 a 1 lo hace crecer; el pie de billetes sueltos queda fuera). Base en y = 0.',
  op: { alto: 1.0, color: '#4fae4a', semilla: 1 },
}, (o) => {
  const p = new Pieza('sala_billetes');
  const r = util.azar(o.semilla);
  const m = p.parte('monton', { en: [0, 0, 0] });
  const capas = 10, fh = o.alto / capas, verde2 = util.tono(o.color, 0.84), claro = '#8fdc7c';
  for (let c = 0; c < capas; c++) {
    const nx = Math.max(1, Math.round(4 * (1 - c / (capas + 1)))), nz = c < 6 ? 2 : 1;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = (i - (nx - 1) / 2) * 0.2 + r.entre(-0.012, 0.012), z = (j - (nz - 1) / 2) * 0.12 + r.entre(-0.012, 0.012);
      const g = r.entre(-12, 12) + (c % 2 ? 6 : 0);
      const col = (c + i + j) % 3 === 0 ? verde2 : (c + i) % 4 === 1 ? claro : o.color;
      m.caja({ tam: [0.19, fh * 0.98, 0.115], en: [x, c * fh, z], gira: g, color: col, emite: col, fuerza: 0.3 });
      m.caja({ tam: [0.04, fh * 1.02, 0.122], en: [x, c * fh - fh * 0.01, z], gira: g, color: '#fff3c9', funde: true });
    }
  }
  // billetes sueltos que asoman por los lados del montón
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283 + 0.3, h = o.alto * (0.25 + 0.55 * ((i * 3) % 6) / 5);
    m.caja({ tam: [0.18, 0.006, 0.09], en: [Math.cos(a) * 0.3, h, Math.sin(a) * 0.17], gira: [r.entre(-15, 15), a * 57 + 90, r.entre(-25, 25)], color: '#9be58a', emite: '#9be58a', fuerza: 0.3 });
  }
  // billetes sueltos al pie (fuera del monton: no se escalan)
  for (let i = 0; i < 9; i++) {
    const a = r() * 6.283, d = r.entre(0.3, 0.5);
    p.caja({ tam: [0.19, 0.006, 0.09], en: [Math.cos(a) * d, 0.002 + i * 0.0045, Math.sin(a) * d * 0.8 + 0.12], gira: r() * 360, color: i % 2 ? '#8fdc7c' : o.color, emite: o.color, fuerza: 0.3, funde: i % 3 === 0 });
  }
  return p.fin();
});
