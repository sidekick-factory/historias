// Sello de goma grande (0,32 m) con mango de madera torneado, virola de latón y goma entintada de rojo.
//   import '../piezas/taller-sello.js';   ['taller_sello', { en: [0, 0.787, -0.45], id: 'sello' }]
// `en` = el punto del papel donde estampa. En reposo el sello está levantado `alzado` m (partes.cuerpo).
// Para estampar: partes.cuerpo.position.y = alzado * (1 - k)   (k 0 → 1). partes.marca: la huella roja en el papel
// (oculta en reposo; .visible = true tras el golpe).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const huella = () => texturaPropia('taller-sello-huella', null, [256, 192], (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.fillStyle = 'rgba(0,0,0,0)'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c41e2e'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
  g.lineWidth = 4; g.strokeRect(30, 30, w - 60, h - 60);
  g.fillStyle = '#c41e2e'; g.font = '900 52px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('OFFICIEL', w / 2, h / 2 + 2);
});

registrar('taller_sello', {
  mundo: 'comun',
  desc: 'Sello de goma de atrezo (base 0,22 × 0,15 m, 0,32 de alto) con mango torneado. `en` = donde estampa; en reposo levantado `alzado` m. partes.cuerpo (bájalo con position.y) y partes.marca (huella roja, oculta salvo `estampado`).',
  op: { alzado: 0.22, estampado: false, madera: '#6b3a1f', laton: '#e0a63a', tinta: '#c41e2e' },
}, (o) => {
  const p = new Pieza('taller_sello');
  const c = p.parte('cuerpo', { en: [0, o.alzado, 0] });
  c.caja({ tam: [0.2, 0.02, 0.135], en: [0, 0, 0], color: o.tinta });                       // la goma
  c.caja({ tam: [0.22, 0.055, 0.15], en: [0, 0.02, 0], color: o.madera });                    // el taco
  c.caja({ tam: [0.16, 0.004, 0.1], en: [0, 0.075, 0.0], color: '#f3e6c2', funde: true });    // la etiqueta de arriba
  c.cilindro({ radio: 0.038, radio2: 0.032, alto: 0.035, lados: 14, en: [0, 0.075, 0], color: o.laton });
  c.torno({ perfil: [[0.022, 0], [0.02, 0.05], [0.028, 0.09], [0.05, 0.15], [0.058, 0.18], [0.05, 0.21], [0.02, 0.225], [0.001, 0.227]], lados: 16, en: [0, 0.108, 0], color: o.madera });
  const m = p.parte('marca', { en: [0, 0.0015, 0] });
  m.plano({ tam: [0.2, 0.15], suelo: true, textura: huella(), alfa: 0.5, sombra: false, tinta: false });
  const g = p.fin();
  g.userData.partes.marca.visible = !!o.estampado;
  return g;
});
