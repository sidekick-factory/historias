// Pieza «paso_antorchasuelo»: antorcha tirada en el suelo, aún encendida (un charco de luz cálida en la tierra).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('paso_antorchasuelo', { mundo: 'medieval', desc: 'Antorcha caída en el suelo, encendida, con su charco de luz cálida (luz puntual opcional). partes.llama.', op: { luz: true, fuerza: 2.4, alcance: 9, largo: 1.4 } }, (o) => {
  const p = new Pieza('paso_antorchasuelo');
  const L = o.largo;
  // palo tumbado a lo largo de X, con la cabeza (hierro) a la derecha
  p.cilindro({ radio: 0.04, alto: L, en: [-L / 2 + 0.05, 0.05, 0], gira: [0, 0, 90], lados: 6, color: '#6e4a2c' });
  p.cilindro({ radio: 0.08, radio2: 0.13, alto: 0.2, en: [L / 2 + 0.05, 0.13, 0], gira: [0, 0, -90], lados: 8, color: '#4a4a60' });
  p.esfera({ radio: 0.1, en: [L / 2 + 0.2, 0.13, 0], lados: 8, color: '#2c1f24' });
  const ll = p.parte('llama', { en: [L / 2 + 0.2, 0.2, 0] });
  ll.torno({ perfil: [[0, 0], [0.12, 0.08], [0.11, 0.22], [0.05, 0.4], [0, 0.56]], lados: 8, emite: '#ffb347', fuerza: 3.2, tinta: false, sombra: false });
  ll.torno({ perfil: [[0, 0], [0.07, 0.06], [0.06, 0.16], [0, 0.3]], lados: 7, en: [0.05, 0, 0.03], emite: '#ffe27a', fuerza: 3.6, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [L / 2 + 0.2, 0.7, 0.2], color: '#ffb35a', fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.22 });
  p.anima((t, g) => {
    const l = g.userData.partes.llama; if (!l) return;
    l.scale.set(1 + 0.08 * Math.sin(t * 17), 1 + 0.14 * Math.sin(t * 11 + 1), 1 + 0.08 * Math.sin(t * 13));
  });
  return p.fin();
});
