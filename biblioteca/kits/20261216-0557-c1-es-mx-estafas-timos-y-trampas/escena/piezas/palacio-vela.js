// Vela alta en candelero de hierro (1,45 m con llama). `en` = centro de la base. Mira a +Z (da igual: es redonda).
// Opciones: alto 1.2 (del candelero), color de la vela, llama (tamaño 1 = 0,2 m), luz, fuerza, alcance.
// partes.llama: la llama Y su luz puntual; con `visible = false` la vela queda apagada (sin llama ni charco de luz).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('palacio_vela', { mundo: 'comun', desc: 'Vela gruesa sobre un candelero de hierro alto (1,45 m). partes.llama (llama + luz): ocúltala para apagarla.', op: { alto: 1.2, color: '#fff0cc', hierro: '#2f2a36', oro: '#d9a02a', llama: 1, luz: true, fuerza: 0.9, alcance: 3.2 } }, (o) => {
  const p = new Pieza('palacio_vela');
  const H = o.alto;
  p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.07, lados: 12, en: [0, 0, 0], color: o.hierro });
  p.cilindro({ radio: 0.14, radio2: 0.05, alto: 0.2, lados: 10, en: [0, 0.07, 0], color: o.hierro });
  p.cilindro({ radio: 0.035, alto: H - 0.2, lados: 8, en: [0, 0.2, 0], color: o.hierro });
  p.esfera({ radio: 0.07, en: [0, H * 0.45, 0], lados: 8, color: o.oro });
  p.cilindro({ radio: 0.13, radio2: 0.17, alto: 0.04, lados: 14, en: [0, H - 0.04, 0], color: o.oro });
  p.cilindro({ radio: 0.17, alto: 0.03, lados: 14, en: [0, H, 0], color: o.oro });
  p.cilindro({ radio: 0.055, alto: 0.24, lados: 10, en: [0, H + 0.03, 0], color: o.color });
  p.cilindro({ radio: 0.056, radio2: 0.045, alto: 0.03, lados: 10, en: [0, H + 0.255, 0], color: '#ffe9a8' });
  const ll = p.parte('llama', { en: [0, H + 0.285, 0] });
  const k = o.llama;
  ll.torno({ perfil: [[0.001, 0], [0.05 * k, 0.05 * k], [0.04 * k, 0.12 * k], [0.001, 0.22 * k]], lados: 8, emite: '#ffb347', fuerza: 3.6, tinta: false, sombra: false });
  ll.torno({ perfil: [[0.001, 0.01 * k], [0.026 * k, 0.05 * k], [0.018 * k, 0.1 * k], [0.001, 0.14 * k]], lados: 8, emite: '#fff2b8', fuerza: 4.2, tinta: false, sombra: false });
  if (o.luz) ll.luz({ en: [0, 0.14 * k, 0.12], color: '#ffb35a', fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.2 });
  p.anima((t, g) => { const l = g.userData.partes.llama; if (l) { l.scale.set(1 + 0.1 * Math.sin(t * 17), 1 + 0.16 * Math.sin(t * 11 + 1), 1); l.rotation.z = 0.1 * Math.sin(t * 9); } });
  return p.fin();
});
