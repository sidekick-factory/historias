// Columna de humo negro lejano que sube despacio (anima).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sicilia_humo', { mundo: 'comun', desc: 'Columna de humo de 28 m (bolas grises que se ensanchan); mece su copa. Va lejos.', op: { alto: 28, color: '#4a4350', color2: '#7a6a73', ancho: 5 } }, (o) => {
  const p = new Pieza('sicilia_humo', { tinta: 'suelo' });
  const n = 16;
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1), r = o.ancho * (0.35 + k * 0.85);
    const e = p.parte('b' + i, { en: [Math.sin(i * 1.7) * 0.8 * k * 3, k * o.alto, 0] });
    e.esfera({ radio: r, color: i % 2 ? o.color : o.color2, lados: 10, sombra: false });
  }
  p.anima((t, g) => { for (let i = 0; i < n; i++) { const q = g.userData.partes['b' + i]; if (q) q.position.x = Math.sin(i * 1.7) * 2.4 * (i / (n - 1)) + Math.sin(t * 0.5 + i) * 0.4 * (i / (n - 1)) * 3; } });
  return p.fin();
});
