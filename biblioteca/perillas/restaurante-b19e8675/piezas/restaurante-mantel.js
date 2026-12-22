// Mantel largo hasta el suelo para una mesa redonda: cubre el tablero (radio r a y = alto), cae con pliegues y remata
// en un ribete dorado. Pegado al tablero 1 cm por encima. Centro en el eje de la mesa.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('restaurante_mantel', { mundo: 'comun', desc: 'Mantel blanco hasta el suelo para una mesa redonda, con ribete dorado y camino de mesa.', op: { radio: 1.0, alto: 0.75, color: '#f7f3ea', ribete: '#d9a028', camino: '#2a3fa8', suelo: 0.12 } }, (o) => {
  const p = new Pieza('restaurante_mantel');
  const r = o.radio, H = o.alto + 0.012, c = r + 0.04;
  // caída con ondas: perfil que ensancha hacia el suelo
  const perfil = [[r + o.suelo, 0.015], [r + o.suelo * 0.8, 0.12], [c + 0.03, H * 0.45], [c + 0.01, H * 0.8], [c, H - 0.03], [r, H], [0.001, H]];
  p.torno({ perfil, lados: 36, color: o.color });
  p.cilindro({ radio: r + o.suelo + 0.005, alto: 0.035, lados: 36, en: [0, 0.0, 0], color: o.ribete, abierto: true });
  // camino de mesa en cruz y filo dorado del tablero
  p.cilindro({ radio: r * 0.97, alto: 0.004, lados: 36, en: [0, H, 0], color: o.ribete, tinta: false });
  p.cilindro({ radio: r * 0.9, alto: 0.006, lados: 36, en: [0, H + 0.001, 0], color: o.color, tinta: false });
  p.caja({ tam: [r * 1.6, 0.006, 0.22], en: [0, H + 0.004, 0], color: o.camino, tinta: false });
  p.caja({ tam: [0.22, 0.006, r * 1.6], en: [0, H + 0.0045, 0], color: o.camino, tinta: false });
  return p.fin();
});
