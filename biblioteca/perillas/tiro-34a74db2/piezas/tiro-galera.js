// Plató «tiro»: galera de guerra (el «barco» del kit con espolón de bronce, ojo pintado en la proa y dos filas de remos).
// Proa a +X, se ve de costado desde +Z; flota con el agua en y = 0. Con escala 1 la cubierta queda en y ≈ 1,05
// (con `escala: s`, en 1,05·s) y la proa, donde se pone de pie un personaje, en x ≈ +0,28·largo·s.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('tiro_galera', {
  mundo: 'medieval',
  desc: 'Galera de guerra: barco del kit (7 m, proa a +X) con espolón de bronce, ojo en la proa y remos a los dos costados. Cubierta en y ≈ 1,05; proa de pie en x ≈ 0,28·largo.',
  op: { largo: 7, vela: '#8e3fb0', color2: '#f2c230', color: '#9a6535', ojo: '#f6eedb', remos: 8, escudos: true },
}, (o) => {
  const p = new Pieza('tiro_galera');
  const L = o.largo, B = 2.3 * L / 7, k = L / 7;
  p.pon(hacer('barco', { largo: L, manga: B, vela: o.vela, color2: o.color2, color: o.color, escudos: o.escudos }));
  const y0 = -0.35;
  // espolón de bronce a ras de agua
  p.extrusion({ forma: [[0, -0.22], [1.5 * k, -0.06], [1.5 * k, 0.06], [0, 0.26]], fondo: 0.42 * k, en: [L / 2 - 0.35 * k, 0.05, 0], color: '#c8913a' });
  p.caja({ tam: [0.2 * k, 0.55 * k, 0.5 * k], centro: true, en: [L / 2 + 1.25 * k, 0.05, 0], color: '#a8742c' });
  // ojo pintado a los dos lados de la proa
  for (const s of [1, -1]) {
    const z = s * (B * 0.19 + 0.04);
    p.esfera({ radio: 0.26, escala: [1, 1, 0.2], en: [L * 0.36, y0 + 0.9, z], gira: s * 24, lados: 14, color: o.ojo });
    p.esfera({ radio: 0.12, escala: [1, 1, 0.3], en: [L * 0.365, y0 + 0.9, z + s * 0.03], gira: s * 24, lados: 12, color: '#1d1a2a', funde: true });
  }
  // remos: del costado al agua
  for (const s of [1, -1]) for (let i = 0; i < o.remos; i++) {
    const x = -L * 0.3 + (i * L * 0.58) / Math.max(1, o.remos - 1);
    const zi = s * (B / 2 - 0.05), zo = s * (B / 2 + 2.1 * k);
    p.tubo({ puntos: [[x, y0 + 1.15, zi], [x - 0.35 * k, -0.05, zo]], radio: 0.045 * k, lados: 5, curva: false, color: '#d9b27a' });
    p.caja({ tam: [0.5 * k, 0.04, 0.2 * k], centro: true, en: [x - 0.38 * k, -0.02, zo + s * 0.15 * k], color: '#d9b27a', funde: true });
  }
  return p.fin();
});
