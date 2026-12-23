// Pieza propia del acto 5: el interruptor gigante de la frase final («apagados por diez dólares»).
// Un panel de 2,3 m sobre dos patas, con la palanca (partes.palanca) y un rótulo «OFF» rojo que se lee solo.
// En reposo la palanca está abajo (OFF); `partes.palanca.rotation.z = Math.PI` la sube (ON).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('acto5_interruptor', {
  mundo: 'comun',
  desc: 'Interruptor gigante de pie (1,3 × 2,3 m) con rótulo OFF y palanca abajo; partes.palanca (rotation.z = π la sube a ON). Mira a +Z.',
  op: { color: '#e9e4d6', rojo: '#e23b3b' },
}, (o) => {
  const p = new Pieza('acto5_interruptor');
  const W = 1.3, H = 2.0, Y0 = 0.35;
  for (const s of [-1, 1]) p.caja({ tam: [0.16, Y0 + 0.05, 0.5], en: [s * (W / 2 - 0.12), 0, 0], color: '#59607f' });
  p.caja({ tam: [W, H, 0.14], en: [0, Y0, 0], color: o.color });
  p.caja({ tam: [W - 0.26, H - 0.3, 0.05], en: [0, Y0 + 0.15, 0.09], color: tono(o.color, 0.9), funde: true });
  // la ranura de la palanca
  p.caja({ tam: [0.34, 1.0, 0.04], en: [0, Y0 + 0.5, 0.12], color: '#2a2540' });
  // rótulos: OFF grande y rojo arriba, ON pequeño y apagado abajo
  p.cartel({ texto: 'OFF', tam: [1.0, 0.42], en: [0, Y0 + H - 0.4, 0.125], fondo: o.rojo, colorTexto: '#ffffff', borde: '#2a1a2e' });
  p.cartel({ texto: 'ON', tam: [0.4, 0.2], en: [0, Y0 + 0.14, 0.125], fondo: '#8a8fa6', colorTexto: '#d8dae6', borde: '#2a1a2e' });
  // la palanca cuelga de su pivote (centro de la ranura); abajo = OFF
  const pal = p.parte('palanca', { en: [0, Y0 + 1.0, 0.16] });
  pal.caja({ tam: [0.14, 0.8, 0.1], en: [0, -0.8, 0], color: '#b9bfd2' });
  pal.esfera({ radio: 0.17, en: [0, -0.88, 0.0], lados: 12, color: o.rojo });
  pal.cilindro({ radio: 0.1, alto: 0.08, lados: 12, en: [0, 0, -0.04], gira: [90, 0, 0], color: '#4a4f66' });
  return p.fin();
});
