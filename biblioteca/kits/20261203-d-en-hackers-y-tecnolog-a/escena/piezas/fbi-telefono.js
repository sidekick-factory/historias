// Plató fbi · teléfono de sobremesa de los 80, de disco, con su auricular (parte) y el cable rizado.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('fbi_telefono', {
  mundo: 'comun',
  desc: 'Plató fbi: teléfono de sobremesa de disco (0,32 m de ancho, algo mayor que uno real para que se lea) para poner SOBRE una mesa. Mira a +Z. partes.auricular (se puede esconder o levantar).',
  op: { color: '#d62839', disco: '#f6f3ea' },
}, (o) => {
  const p = new Pieza('fbi_telefono');
  const osc = util.tono(o.color, 0.7);
  // cuerpo: base y lomo inclinado
  p.caja({ tam: [0.32, 0.04, 0.26], en: [0, 0, 0], color: osc });
  p.extrusion({ forma: [[-0.13, 0], [0.13, 0], [0.1, 0.12], [-0.12, 0.12]], fondo: 0.3, en: [0, 0.04, 0], gira: [0, 90, 0], color: o.color, funde: true });
  // disco en la cara inclinada de delante
  const ang = Math.atan2(0.12, 0.03) * 180 / Math.PI;
  p.cilindro({ radio: 0.085, alto: 0.015, lados: 22, en: [0, 0.105, 0.085], gira: [ang - 90 + 90, 0, 0], centro: true, color: o.disco });
  p.cilindro({ radio: 0.03, alto: 0.02, lados: 14, en: [0, 0.108, 0.09], gira: [ang, 0, 0], centro: true, color: o.color, funde: true });
  // horquilla
  for (const s of [-1, 1]) p.caja({ tam: [0.05, 0.035, 0.06], en: [s * 0.11, 0.16, -0.06], color: osc });
  // auricular
  const a = p.parte('auricular', { en: [0, 0.2, -0.06] });
  a.tubo({ puntos: [[-0.17, -0.005, 0], [-0.1, 0.02, 0], [0, 0.03, 0], [0.1, 0.02, 0], [0.17, -0.005, 0]], radio: 0.022, color: o.color });
  for (const s of [-1, 1]) a.cilindro({ radio: 0.045, radio2: 0.035, alto: 0.05, lados: 14, en: [s * 0.17, -0.04, 0], color: o.color, funde: true });
  // cable rizado
  const pts = [];
  for (let i = 0; i <= 28; i++) { const k = i / 28; pts.push([-0.16 - 0.08 * Math.sin(k * Math.PI), 0.06 + 0.07 * (1 - k) + 0.012 * Math.sin(i * 2.4), 0.02 - 0.12 * k + 0.012 * Math.cos(i * 2.4)]); }
  p.tubo({ puntos: pts, radio: 0.008, color: osc, tinta: false });
  return p.fin();
});
