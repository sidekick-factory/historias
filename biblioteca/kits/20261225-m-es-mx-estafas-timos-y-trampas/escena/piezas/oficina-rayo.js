// Pieza del plató oficina: charco de luz de ventana sobre el suelo (cuatro cristales de luz con la cruz del marco).
// Origen = centro del charco; el largo va hacia +Z. Pegado al suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_rayo', {
  mundo: 'comun',
  desc: 'Charco de luz de ventana en el suelo: 4 cristales (2 × 2) de luz dorada translúcida. `ancho` × `largo` m.',
  op: { ancho: 1.0, largo: 1.8, color: '#ffe6a0', alfa: 0.3 },
}, (o) => {
  const p = new Pieza('oficina_rayo', { tinta: 'suelo' });
  const w = (o.ancho - 0.08) / 2, l = (o.largo - 0.08) / 2;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.plano({ suelo: true, tam: [w, l], en: [sx * (w / 2 + 0.04), 0, sz * (l / 2 + 0.04)], color: o.color, alfa: o.alfa, emite: o.color, fuerza: 0.5, tinta: false, sombra: false });
  return p.fin();
});
