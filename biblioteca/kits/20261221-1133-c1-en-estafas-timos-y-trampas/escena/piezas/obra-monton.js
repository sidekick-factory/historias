// Montón de sillas amontonadas con un palo en medio para clavar la etiqueta de precio (≈1,3 m de alto). Mira a +Z.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';
const { azar } = util;

registrar('obra_monton', { mundo: 'comun', desc: 'Seis sillas amontonadas a lo bruto, con hueco central para un palo (1,4 m de alto).', op: { color: '#a56c3a', semilla: 2 } }, (o) => {
  const p = new Pieza('obra_monton');
  const r = azar(o.semilla);
  const col = [o.color, '#b87a42', '#94602f'];
  const lista = [
    { en: [-0.5, 0, 0.1], gira: [0, 20, 0] }, { en: [0.5, 0, 0.0], gira: [0, -25, 0] }, { en: [0.0, 0, 0.55], gira: [0, 6, 0] },
    { en: [-0.2, 0.46, -0.1], gira: [0, -14, 0] }, { en: [0.3, 0.46, 0.15], gira: [0, 30, 0] },
    { en: [-0.5, 0.5, 0.3], gira: [0, -80, 80] }, { en: [0.1, 0.92, 0.0], gira: [0, 40, 0] },
  ];
  lista.forEach((s, i) => p.pon(hacer('silla', { color: col[i % 3] }), { en: s.en, gira: s.gira }));
  return p.fin();
});
