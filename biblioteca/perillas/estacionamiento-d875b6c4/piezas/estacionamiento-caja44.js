// Caja de cartón con rótulo «44» (las direcciones). `cols`/`filas` hacen una pila; `tam` es el lado de cada caja.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('estacionamiento_caja44', {
  mundo: 'comun',
  desc: 'Caja de cartón de 0,8 m con cinta y un cartel «44» en las cuatro caras laterales; `cols` × `filas` × `fondo` la convierten en una pila (base en y = 0, centrada en x y z).',
  op: { tam: 0.8, texto: '44', color: '#eaa43c', cinta: '#f8e2ae', cols: 1, filas: 1, fondo: 1, semilla: 1 },
}, (o) => {
  const p = new Pieza('estacionamiento_caja44');
  const s = o.tam;
  const una = (x, y, z, giro, k) => {
    const gc = k % 3 === 0 ? '#f0b24c' : k % 3 === 1 ? o.color : '#d98e2e';
    p.caja({ tam: [s, s * 0.85, s * 0.9], en: [x, y, z], gira: giro, color: gc });
    p.caja({ tam: [s * 0.16, 0.012, s * 0.9], en: [x, y + s * 0.85, z], gira: giro, color: o.cinta, funde: true });
    const c = Math.cos((giro * Math.PI) / 180), sn = Math.sin((giro * Math.PI) / 180);
    for (const [dz, g2] of [[s * 0.455, 0], [-s * 0.455, 180]]) {
      const wx = x + sn * dz, wz = z + c * dz;     // centro de la cara (giro en Y)
      p.cartel({ texto: o.texto, tam: [s * 0.62, s * 0.42], en: [wx, y + s * 0.42, wz + 0.0], gira: giro + g2, fondo: '#fff6dc', colorTexto: '#16124d', borde: '#16124d' });
    }
  };
  let k = 0;
  for (let f = 0; f < o.filas; f++) for (let c = 0; c < o.cols; c++) for (let d = 0; d < o.fondo; d++) {
    const jx = Math.sin((k + o.semilla) * 12.9) * 0.03, jg = Math.sin((k + o.semilla) * 7.3) * 5;
    una((c - (o.cols - 1) / 2) * (s * 1.03) + jx, f * s * 0.85, (d - (o.fondo - 1) / 2) * s * 0.95, jg, k++);
  }
  return p.fin();
});
