// finca_troncos: pila de troncos cortados (a lo largo de X), con las caras de corte hacia los lados.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('finca_troncos', { mundo: 'comun', desc: 'Pila de troncos en pirámide (filas de n, n-1...), cada tronco de `largo` m, con anillos de color claro en los cortes.', op: { n: 4, largo: 2.6, radio: 0.2, color: '#8a5a33', semilla: 1 } }, (o) => {
  const p = new Pieza('finca_troncos');
  const r = azar(o.semilla), R = o.radio;
  for (let f = 0; f < o.n; f++) {
    const m = o.n - f;
    for (let i = 0; i < m; i++) {
      const x = 0, z = (i - (m - 1) / 2) * R * 2.05, y = R + f * R * 1.78;
      const col = tono(o.color, r.entre(0.85, 1.12));
      p.cilindro({ radio: R, alto: o.largo, lados: 9, en: [-o.largo / 2, y, z], gira: [0, 0, -90], color: col });
      p.cilindro({ radio: R * 0.82, alto: 0.02, lados: 9, en: [o.largo / 2 + 0.005, y, z], gira: [0, 0, -90], color: '#e8c48a', funde: true, tinta: false });
    }
  }
  // un poco de nieve encima
  p.caja({ tam: [o.largo * 0.96, 0.07, R * 1.6], en: [0, o.n * R * 1.78 - R * 0.4, 0], color: '#f6f9ff', tinta: false });
  return p.fin();
});
