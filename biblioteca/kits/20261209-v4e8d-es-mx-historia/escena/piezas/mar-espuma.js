// Mancha de espuma de ola: discos blancos planos y finos (1,2 m), pegados al agua. Da escala y paralaje al mar.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mar_espuma', { mundo: 'comun', desc: 'Racha de espuma de ola: tres discos blancos planos sobre el agua.', op: { tam: 1.2, color: '#eef8ff' } }, (o) => {
  const p = new Pieza('mar_espuma', { tinta: 'suelo' });
  const t = o.tam;
  p.cilindro({ radio: t * 0.5, alto: 0.01, en: [0, 0.03, 0], lados: 10, color: o.color, sombra: false });
  p.cilindro({ radio: t * 0.3, alto: 0.01, en: [t * 0.75, 0.03, t * 0.15], lados: 10, color: o.color, sombra: false });
  p.cilindro({ radio: t * 0.24, alto: 0.01, en: [-t * 0.7, 0.03, -t * 0.12], lados: 10, color: o.color, sombra: false });
  return p.fin();
});
