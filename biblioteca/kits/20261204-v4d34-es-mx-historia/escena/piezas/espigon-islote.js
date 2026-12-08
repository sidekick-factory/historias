// Isla rocosa de Tiro (base): meseta de piedra con orilla de arena y peñascos al pie del agua.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('espigon_islote', { mundo: 'medieval', desc: 'Isla de meseta plana a `alto` m sobre el agua (radio `radio`), con acantilado de piedra, cinta de arena y peñascos al pie. Se pone con `en` en el centro, la meseta a y = alto.', op: { radio: 26, alto: 2.2, fondo: 0.55, semilla: 2 } }, (o) => {
  const p = new Pieza('espigon_islote', { tinta: 'edificio' });
  const r = azar(o.semilla), R = o.radio, F = o.fondo;
  p.cilindro({ radio: R * 0.9, radio2: R * 0.8, alto: o.alto, en: [0, -0.4, 0], lados: 22, escala: [1, 1, F * 1.6], plana: true, color: '#a89a82' });
  p.cilindro({ radio: R * 0.82, radio2: R * 0.8, alto: 0.2, en: [0, o.alto - 0.4, 0], lados: 22, escala: [1, 1, F * 1.6], textura: tex.tierra({ color: '#e2c486', metros: 3 }), funde: true });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + r.entre(-0.1, 0.1);
    p.esfera({ radio: r.entre(1.3, 2.4), lados: 7, plana: true, en: [Math.cos(a) * R * 0.92, 0.1, Math.sin(a) * R * 0.92 * F * 1.6], escala: [1.3, 0.7, 1], gira: [0, r() * 360, 0], color: tono('#9a98a6', r.entre(0.85, 1.12)) });
  }
  return p.fin();
});
