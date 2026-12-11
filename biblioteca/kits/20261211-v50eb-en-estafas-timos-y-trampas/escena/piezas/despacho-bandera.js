import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('despacho_bandera', { mundo: 'comun', desc: 'Bandera de despacho en asta de 2,7 m con peana: tela en pliegues que cuelga hacia `lado` (1 = derecha, -1 = izquierda). `franjas`: tres colores de arriba abajo (por defecto negro, blanco, rojo del Imperio).', op: { alto: 2.7, lado: 1, franjas: ['#161616', '#f4f1e8', '#d22a2a'], largo: 1.2, alto_tela: 0.78 } }, (o) => {
  const p = new Pieza('despacho_bandera');
  p.cilindro({ radio: 0.16, radio2: 0.1, alto: 0.1, lados: 12, en: [0, 0, 0], color: '#5a3216' });
  p.cilindro({ radio: 0.024, alto: o.alto, lados: 8, en: [0, 0.08, 0], color: '#8a5a2c' });
  p.esfera({ radio: 0.05, en: [0, o.alto + 0.08, 0], lados: 10, color: '#f2c230' });
  p.cilindro({ radio: 0.012, alto: o.largo + 0.1, lados: 6, en: [0, o.alto - 0.1, 0], gira: [0, 0, -90 * o.lado], color: '#8a5a2c', funde: true });
  const n = 6, seg = o.largo / n, h = o.alto_tela / 3, ytop = o.alto - 0.12;
  o.franjas.forEach((c, k) => {
    for (let i = 0; i < n; i++) {
      const x = o.lado * (0.05 + seg * (i + 0.5));
      const z = Math.sin(i * 1.1 + 0.4) * 0.05 * (0.4 + i / n);
      p.caja({ tam: [seg + 0.005, h, 0.015], en: [x, ytop - h * (k + 1), z], color: tono(c, 1), funde: k > 0 || i > 0, gira: [0, 0, 0] });
    }
  });
  return p.fin();
});
