import { Pieza, registrar } from '../motor/src/motor.js';

// Teléfono de sobremesa de 1906 (tipo candelero): base redonda, columna, bocina arriba y auricular colgado de la horquilla.
// partes: auricular (cuelga de la horquilla), cable (sale de la base, cae por el borde delantero de la mesa), campana.
registrar('despacho_telefono', { mundo: 'comun', desc: 'Teléfono de candelero de 1906 (0,3 m; úsalo con escala 1.5): base negra, columna, bocina, auricular colgado y cable negro que cae por el borde delantero de la mesa (+Z). partes.auricular, partes.cable, partes.campana.', op: { color: '#17151a', laton: '#d9a21f', cable: '#232026', caida: 0.55, largoCable: 0.42 } }, (o) => {
  const p = new Pieza('despacho_telefono');
  p.cilindro({ radio: 0.095, radio2: 0.07, alto: 0.035, lados: 16, en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: 0.02, alto: 0.2, lados: 10, en: [0, 0.035, 0], color: o.laton });
  p.cilindro({ radio: 0.045, radio2: 0.03, alto: 0.07, lados: 12, en: [0, 0.205, 0.02], gira: [90, 0, 0], color: o.color });   // bocina
  p.cilindro({ radio: 0.05, alto: 0.012, lados: 12, en: [0, 0.205, 0.075], gira: [90, 0, 0], color: o.laton, funde: true });
  // campana de latón detrás (para el timbre)
  const campana = p.parte('campana', { en: [0, 0.2, -0.045] });
  campana.esfera({ radio: 0.05, achata: 0.7, media: true, en: [0, 0, 0], lados: 12, color: o.laton });
  // horquilla y auricular
  p.caja({ tam: [0.1, 0.012, 0.012], en: [0.05, 0.19, 0], color: o.laton });
  const aur = p.parte('auricular', { en: [0.1, 0.17, 0] });
  aur.cilindro({ radio: 0.026, alto: 0.12, lados: 10, en: [0, -0.09, 0], color: o.color });
  aur.cilindro({ radio: 0.034, radio2: 0.026, alto: 0.03, lados: 12, en: [0, 0.01, 0], color: o.color, funde: true });
  aur.cilindro({ radio: 0.032, alto: 0.02, lados: 12, en: [0, -0.115, 0], color: o.laton });
  // cable: de la base, serpentea sobre la mesa y cae por el borde delantero
  const L = o.largoCable, c = p.parte('cable', { en: [0, 0, 0] });
  c.tubo({ puntos: [[0.08, 0.02, 0.03], [0.15, 0.012, 0.1], [0.1, 0.012, 0.18], [0.2, 0.012, 0.25], [0.3, 0.012, L - 0.04], [0.32, 0.0, L + 0.03], [0.32, -0.2, L + 0.045], [0.32, -o.caida, L + 0.05]], radio: 0.009, color: o.cable });
  return p.fin();
});
