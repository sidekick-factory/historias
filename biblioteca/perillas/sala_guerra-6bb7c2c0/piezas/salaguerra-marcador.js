// Marcador rojo de Sicilia: poste con banderín triangular rojo y base roja (se clava sobre el mapa). partes.bandera ondea sola.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salaguerra_marcador', {
  mundo: 'comun', desc: 'Marcador rojo de Sicilia (0,4 m): poste, banderín triangular y base. partes.bandera ondea.', op: { color: '#e5322b', alto: 0.42 },
}, (o) => {
  const p = new Pieza('salaguerra_marcador');
  p.cilindro({ radio: 0.09, radio2: 0.07, alto: 0.025, lados: 14, en: [0, -0.03, 0], color: o.color });
  p.cilindro({ radio: 0.012, alto: o.alto, lados: 6, en: [0, -0.03, 0], color: '#f3efe6' });
  p.esfera({ radio: 0.025, en: [0, o.alto - 0.02, 0], lados: 8, color: '#f6c32c' });
  const b = p.parte('bandera', { en: [0.012, o.alto - 0.2, 0] });
  b.extrusion({ forma: [[0, 0], [0.3, 0.1], [0, 0.2]], fondo: 0.012, color: o.color, bisel: 0.004 });
  b.extrusion({ forma: [[0.01, 0.045], [0.14, 0.1], [0.01, 0.155]], fondo: 0.016, color: '#fff3d6', tinta: false, sombra: false });
  p.anima((t, g) => { g.userData.partes.bandera.rotation.y = Math.sin(t * 3.2) * 0.14; });
  return p.fin();
});
