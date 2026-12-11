// Micrófono de estudio grande (0,85 m) con antipop y luz roja de «grabando». Se apoya en y = 0 (poner sobre el móvil).
//   partes: piloto (anillo y piloto rojos que emiten), antipop (el aro con su malla), cuerpo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('club_micro', {
  mundo: 'actual',
  desc: 'Micrófono de estudio con luz roja (0,85 m, base en y=0). partes: piloto (luz roja), antipop. `luz: false` quita la luz puntual roja.',
  op: { color: '#3b4158', rojo: '#ff2a2a', luz: true },
}, (o) => {
  const p = new Pieza('club_micro');
  // pie
  p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.05, lados: 20, color: '#2a2d3a' });
  p.cilindro({ radio: 0.03, alto: 0.2, en: [0, 0.05, 0], lados: 10, color: '#9aa3b2' });
  // araña antivibraciones (aro grande)
  const cuerpo = p.parte('cuerpo', { en: [0, 0.38, 0] });
  const aro = [];
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; aro.push([Math.cos(a) * 0.19, Math.sin(a) * 0.3 + 0.0, 0]); }
  cuerpo.tubo({ puntos: aro, cerrado: true, radio: 0.014, lados: 6, color: '#161a2a', tramos: 40 });
  cuerpo.caja({ tam: [0.05, 0.05, 0.05], en: [0, -0.33, 0], centro: true, color: '#9aa3b2' });
  // cápsula
  cuerpo.torno({ perfil: [[0.001, -0.27], [0.08, -0.25], [0.125, -0.2], [0.135, -0.1], [0.135, 0.12], [0.12, 0.2], [0.07, 0.26], [0.001, 0.28]], lados: 18, color: o.color });
  for (let i = 0; i < 6; i++) cuerpo.cilindro({ radio: 0.1385, alto: 0.014, en: [0, -0.15 + i * 0.05, 0], lados: 18, color: '#2a2f46', funde: true });
  // anillo rojo (piloto) y lámpara frontal
  const pil = cuerpo.parte('piloto', { en: [0, 0, 0] });
  pil.cilindro({ radio: 0.143, alto: 0.075, en: [0, 0.1, 0], lados: 18, emite: o.rojo, fuerza: 3.4, tinta: false });
  pil.esfera({ radio: 0.05, en: [0, 0.2, 0.125], emite: o.rojo, fuerza: 4, lados: 10, tinta: false });
  // antipop delante: aro y tela
  const ap = p.parte('antipop', { en: [0, 0.38, 0.27] });
  const aro2 = [];
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; aro2.push([Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0]); }
  ap.tubo({ puntos: aro2, cerrado: true, radio: 0.009, lados: 6, color: '#3a3f58', tramos: 36 });
  ap.cristal({ tam: [0.3, 0.3], opacidad: 0.22, color: '#222534' });
  ap.cilindro({ radio: 0.008, alto: 0.3, en: [0, -0.15, -0.14], gira: [-62, 0, 0], lados: 6, color: '#161821' });
  if (o.luz) p.luz({ en: [0, 0.55, 0.5], color: o.rojo, fuerza: 0.9, alcance: 2.6 });
  return p.fin();
});
