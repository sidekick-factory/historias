// campamento_montecillo — ventisquero: montículo de nieve bajo y redondeado (campamento, 1775). Para romper el suelo liso.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('campamento_montecillo', { mundo: 'naturaleza', desc: 'Ventisquero de 2-3 lomas blancas y bajas. `ancho` 2,4, `alto` 0,5.', op: { ancho: 2.4, alto: 0.5, color: '#f4f7ff', semilla: 1 } }, (o) => {
  const p = new Pieza('campamento_montecillo', { tinta: 'suelo' });
  const r = azar(o.semilla + 9), A = o.ancho;
  const n = 3;
  for (let i = 0; i < n; i++) {
    const rad = A * r.entre(0.28, 0.4);
    p.esfera({ radio: rad, media: true, escala: [1.15, Math.max(o.alto, 0.45) / rad * r.entre(0.8, 1), 0.9], en: [(i - 1) * A * 0.3, -0.12, r.entre(-0.25, 0.25) * A * 0.3], lados: 18, color: tono(o.color, r.entre(0.97, 1.03)), sombra: false, tinta: false, funde: i > 0 });
  }
  return p.fin();
});
