// Medidor de luz de pared, grande y legible. El origen es el CENTRO de la placa trasera (z = 0 contra la pared); la cara mira a +Z.
// Cuerpo 0,8 x 1,1 m, 0,4 m de fondo. partes.disco = el disco de aluminio que gira solo (rotation.z).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('casa_medidor', { mundo: 'comun', desc: 'Medidor de luz de pared (0,8 x 1,1 x 0,4 m): esfera con dígitos, disco que gira solo (partes.disco). Origen: centro de la placa trasera.', op: { vel: 15, color: '#d8dee8', digitos: '004872' } }, (o) => {
  const p = new Pieza('casa_medidor');
  const Z = (z) => z;
  // placa y cuerpo
  p.caja({ tam: [0.96, 1.26, 0.06], centro: true, en: [0, 0, 0.03], color: '#2f3645' });
  p.caja({ tam: [0.82, 1.12, 0.26], centro: true, en: [0, 0, 0.19], color: o.color });
  // tapa superior e inferior (bornes) oscuras
  p.caja({ tam: [0.7, 0.16, 0.34], centro: true, en: [0, 0.6, 0.2], color: '#e8a21a' });
  p.caja({ tam: [0.7, 0.14, 0.34], centro: true, en: [0, -0.6, 0.2], color: '#e8a21a' });
  // ventanilla de dígitos
  p.caja({ tam: [0.62, 0.2, 0.05], centro: true, en: [0, 0.4, 0.34], color: '#20242e' });
  p.cartel({ texto: o.digitos, tam: [0.54, 0.13], en: [0, 0.4, 0.368], fondo: '#f4f1e6', colorTexto: '#141414' });
  // aro y fondo de la esfera
  p.cilindro({ radio: 0.38, alto: 0.09, centro: true, gira: [90, 0, 0], en: [0, -0.04, 0.335], lados: 28, color: '#272d3b' });
  p.cilindro({ radio: 0.33, alto: 0.05, centro: true, gira: [90, 0, 0], en: [0, -0.04, 0.37], lados: 28, color: '#f6f2e6' });
  // marcas de la esfera (cuatro rayitas negras en el borde, fijas)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    p.caja({ tam: [0.025, i % 3 === 0 ? 0.075 : 0.045, 0.02], centro: true, en: [Math.cos(a) * 0.29, -0.04 + Math.sin(a) * 0.29, 0.4], gira: [0, 0, (a * 180) / Math.PI - 90], color: '#1b1b22', tinta: false });
  }
  // etiqueta kWh
  p.cartel({ texto: 'kWh', tam: [0.34, 0.12], en: [0, -0.52, 0.375], fondo: '#e63a2e', colorTexto: '#ffffff' });
  // disco giratorio
  const d = p.parte('disco', { en: [0, -0.04, 0.4] });
  d.cilindro({ radio: 0.23, alto: 0.03, centro: true, gira: [90, 0, 0], lados: 24, color: '#aeb7c6' });
  d.caja({ tam: [0.07, 0.23, 0.03], en: [0, 0.115, 0.01], centro: true, color: '#e62a2a', tinta: false });
  d.caja({ tam: [0.05, 0.2, 0.03], en: [0, -0.1, 0.01], centro: true, color: '#14141c', tinta: false });
  d.cilindro({ radio: 0.045, alto: 0.05, centro: true, gira: [90, 0, 0], lados: 10, color: '#3b4252', en: [0, 0, 0.015] });
  p.anima((t, g) => { g.userData.partes.disco.rotation.z = -t * o.vel; });
  return p.fin();
});
