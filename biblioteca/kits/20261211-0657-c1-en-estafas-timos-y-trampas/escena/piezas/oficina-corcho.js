// Tablón de corcho con papeles y notas clavadas. Espalda en z = 0, base en y = 0. Mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('oficina_corcho', {
  mundo: 'comun',
  desc: 'Tablón de corcho (1,2 x 0,8 m) con papeles, notas y chinchetas; espalda en z = 0, base en y = 0.',
  op: { ancho: 1.2, alto: 0.8, semilla: 1 },
}, (o) => {
  const p = new Pieza('oficina_corcho');
  const { ancho: W, alto: H } = o;
  p.caja({ tam: [W, H, 0.04], en: [0, 0, 0.02], color: '#b98a55' });
  p.caja({ tam: [W - 0.08, H - 0.08, 0.01], en: [0, 0.04, 0.042], color: '#d2a064', funde: true });
  const cols = ['#fffdf4', '#ffe45c', '#ff8fb1', '#8ff0c0', '#9fd4ff', '#fffdf4'];
  for (let i = 0; i < 7; i++) {
    const a = (i * 2654435761 + o.semilla * 97) >>> 0;
    const x = -W / 2 + 0.2 + ((a % 1000) / 1000) * (W - 0.4);
    const y = 0.16 + (((a >> 10) % 1000) / 1000) * (H - 0.42);
    const w = 0.14 + ((a >> 4) % 6) * 0.015;
    p.caja({ tam: [w, w * 1.25, 0.008], en: [x, y, 0.05], gira: [0, 0, ((a >> 7) % 20) - 10], color: cols[i % cols.length], funde: true });
    p.esfera({ radio: 0.011, lados: 6, en: [x, y + w * 1.25 - 0.02, 0.062], color: '#e23b3b' });
  }
  return p.fin();
});
