// Plató bolsa: el foso de contratación (pit) en gradas rectas de madera con barandilla de latón, donde se apiñan los operadores.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('bolsa-foso', { mundo: 'bolsa', desc: 'Gradas del foso de contratación: `escalones` peldaños de `contrahuella` × `huella` m a lo ancho (`ancho`), que suben hacia el fondo (−Z) desde z = 0; el último llega hasta `fondoFinal`. Tabica con franja de latón; barandilla arriba. Encaja con una multitud en formación con `escalon` = contrahuella y `separa` z = huella.', op: { ancho: 13, escalones: 2, huella: 0.9, contrahuella: 0.3, fondoFinal: 1.4, color: '#9a6535', laton: '#e8b23a' } }, (o) => {
  const p = new Pieza('bolsa-foso', { tinta: 'edificio' });
  const madera = tex.tablones({ color: o.color });
  for (let i = 0; i < o.escalones; i++) {
    const z0 = -i * o.huella, fondo = i === o.escalones - 1 ? o.fondoFinal : o.huella;
    const h = (i + 1) * o.contrahuella;
    p.caja({ tam: [o.ancho - i * 0.6, h, fondo], en: [0, 0, z0 - fondo / 2], textura: madera });
    p.caja({ tam: [o.ancho - i * 0.6 + 0.01, 0.05, 0.02], en: [0, h - 0.07, z0 + 0.005], color: o.laton, funde: true, tinta: false });
  }
  // barandilla de latón por delante del primer peldaño, a los lados (deja libre el centro)
  for (const s of [-1, 1]) {
    const x0 = s * (o.ancho / 2 - 0.15), x1 = s * (o.ancho / 2 - 2.6);
    p.tubo({ puntos: [[x0, 1.0, 0.25], [x1, 1.0, 0.25]], radio: 0.03, lados: 6, curva: false, color: o.laton });
    for (const x of [x0, (x0 + x1) / 2, x1]) p.cilindro({ radio: 0.025, alto: 1.0, lados: 6, en: [x, 0, 0.25], color: o.laton });
  }
  return p.fin();
});
