// Columpio de madera con dos caballetes en A, travesaño rojo, dos cadenas y un asiento.
// Travesaño a lo largo de Z: el columpio se balancea en el plano XY (se ve de perfil desde +Z).
// Partes: pendulo (pivote en el travesaño; rotation.z = ±0.9 rad), asiento (dentro del pendulo).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('prado_columpio', {
  mundo: 'naturaleza',
  desc: 'Columpio de madera (3 m de alto, 1,8 m de ancho de travesaño en Z). Parte `pendulo` (rotation.z) con cadenas y `asiento`.',
  op: { alto: 3.0, ancho: 1.8, abre: 1.15, cadena: 2.45, madera: '#c27a3a', travesano: '#d9402f', asiento: '#f2b632', angulo: 0 },
}, (o) => {
  const p = new Pieza('prado_columpio');
  const H = o.alto, mad = tex.madera({ color: o.madera });
  const inc = Math.atan2(o.abre, H) * 180 / Math.PI, L = Math.hypot(o.abre, H);
  for (const z of [-o.ancho / 2, o.ancho / 2]) {
    p.cilindro({ radio: 0.07, alto: L + 0.12, lados: 8, en: [o.abre, 0, z], gira: [0, 0, inc], textura: mad });
    p.cilindro({ radio: 0.07, alto: L + 0.12, lados: 8, en: [-o.abre, 0, z], gira: [0, 0, -inc], textura: mad });
    p.caja({ tam: [0.3, 0.1, 0.34], en: [o.abre, 0, z], centro: true, color: '#7d8795' });
    p.caja({ tam: [0.3, 0.1, 0.34], en: [-o.abre, 0, z], centro: true, color: '#7d8795' });
    // travesaño de refuerzo bajo, en cada caballete
    p.cilindro({ radio: 0.04, alto: o.abre * 1.1, lados: 6, en: [-o.abre * 0.55, H * 0.35, z + 0.02], gira: [0, 0, -90], color: o.madera });
  }
  // travesaño superior
  p.cilindro({ radio: 0.1, alto: o.ancho + 0.5, lados: 10, en: [0, H, -o.ancho / 2 - 0.25], gira: [90, 0, 0], color: o.travesano });
  for (const z of [-o.ancho / 2 - 0.25, o.ancho / 2 + 0.25]) p.esfera({ radio: 0.12, en: [0, H, z], lados: 8, color: '#f2b632' });
  // péndulo: pivote en el travesaño
  const pend = p.parte('pendulo', { en: [0, H, 0] });
  for (const z of [-0.44, 0.44]) {
    pend.cilindro({ radio: 0.025, alto: o.cadena, lados: 6, en: [0, -o.cadena, z], color: '#9aa4b2' });
    for (let i = 0; i < 9; i++) pend.caja({ tam: [0.07, 0.1, 0.05], centro: true, en: [0, -0.15 - i * (o.cadena - 0.3) / 8, z], gira: [i % 2 ? 90 : 0, 0, 0], color: '#c9d1dc' });
    pend.esfera({ radio: 0.055, en: [0, -0.02, z], lados: 6, color: '#7d8795' });
  }
  const as = pend.parte('asiento', { en: [0, -o.cadena, 0] });
  as.caja({ tam: [0.5, 0.07, 1.0], en: [0, -0.035, 0], centro: true, color: o.asiento });
  as.caja({ tam: [0.54, 0.04, 0.12], en: [0, -0.07, 0.44], centro: true, color: '#d9402f' });
  as.caja({ tam: [0.54, 0.04, 0.12], en: [0, -0.07, -0.44], centro: true, color: '#d9402f' });
  p.anima((t, g) => { if (o.angulo) g.userData.partes.pendulo.rotation.z = o.angulo; });
  return p.fin();
});
