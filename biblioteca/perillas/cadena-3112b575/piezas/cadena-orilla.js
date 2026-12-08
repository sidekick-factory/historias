// Plató «cadena»: orilla del puerto. Bloque de tierra con muelle de sillares en sus cuatro caras y el suelo encima.
//   ['cadena_orilla', { en: [-60, 0, -40], ancho: 72, fondo: 200, alto: 0.9, suelo: 'adoquin' | 'hierba' }]
// `en` y = 0 es el agua; la tierra queda a y = alto.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('cadena_orilla', { mundo: 'medieval', desc: 'Orilla de tierra con muro de sillares (ancho × fondo; arriba a y = alto).', op: { ancho: 40, fondo: 60, alto: 0.9, color: '#c9b48f', suelo: 'adoquin', colorSuelo: null } }, (o) => {
  const p = new Pieza('cadena_orilla', { tinta: 'edificio' });
  p.caja({ tam: [o.ancho, o.alto + 1.5, o.fondo], en: [0, -1.5, 0], textura: tex.sillares({ color: o.color, metros: 2.4 }) });
  p.caja({ tam: [o.ancho + 0.3, 0.18, o.fondo + 0.3], en: [0, o.alto - 0.1, 0], color: '#e3d3b2', funde: true });
  const ts = o.suelo === 'hierba' ? tex.hierba({ color: o.colorSuelo || '#5fae3e' }) : tex.adoquin({ color: o.colorSuelo || '#c7b49a' });
  const pp = new Pieza('suelo_orilla', { tinta: 'suelo' });
  pp.plano({ suelo: true, tam: [o.ancho, o.fondo], en: [0, o.alto + 0.09, 0], textura: ts, sombra: false });
  p.pon(pp.fin(), { en: [0, 0, 0] });
  return p.fin();
});
