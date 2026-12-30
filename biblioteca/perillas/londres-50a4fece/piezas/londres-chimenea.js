// Chimenea de mármol con fuego encendido (1,9 m de ancho, repisa a 1,25 m). Trasera en z=0; mira a +Z. partes.llama (parpadea sola).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('londres_chimenea', {
  mundo: 'comun',
  desc: 'Chimenea de mármol blanco con repisa, hogar negro con troncos y llamas que dan luz naranja; partes.llama.',
  op: { ancho: 1.9, alto: 1.3, luz: true, fuerza: 2.2, alcance: 6 },
}, (o) => {
  const p = new Pieza('londres_chimenea', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, mar = '#f1e4cf';
  const marm = { color: mar, textura: tex.marmol({ color: mar, veta: '#c4a58a' }) };
  p.caja({ tam: [W - 0.4, H - 0.1, 0.1], en: [0, 0.1, 0.05], color: '#14090b' });                                  // fondo del hogar
  p.caja({ tam: [W - 0.4, 0.06, 0.4], en: [0, 0.04, 0.2], color: '#2a1a1c', funde: true });                       // solera
  p.caja({ tam: [0.26, H, 0.4], en: [-W / 2 + 0.13, 0, 0.2], ...marm });                                           // jambas
  p.caja({ tam: [0.26, H, 0.4], en: [W / 2 - 0.13, 0, 0.2], ...marm });
  p.caja({ tam: [W - 0.5, 0.2, 0.4], en: [0, H - 0.2, 0.2], ...marm });                                            // dintel
  p.caja({ tam: [W + 0.2, 0.1, 0.5], en: [0, H, 0.25], ...marm });                                                 // repisa
  for (const dx of [-0.4, 0.4]) p.caja({ tam: [0.05, 0.4, 0.05], en: [dx, 0.1, 0.32], color: '#3a3a40' });        // morillos
  p.cilindro({ radio: 0.09, alto: 0.7, lados: 8, gira: [0, 0, 90], en: [0, 0.2, 0.3], color: '#5a2c14' });
  p.cilindro({ radio: 0.08, alto: 0.62, lados: 8, gira: [0, 0, 90], en: [0.03, 0.36, 0.28], color: '#6a3418' });
  const llama = p.parte('llama', { en: [0, 0.3, 0.3] });
  llama.cilindro({ radio: 0.2, radio2: 0, alto: 0.55, lados: 8, en: [-0.15, 0, 0], emite: '#ff7a1a', fuerza: 2.4, sombra: false, tinta: false });
  llama.cilindro({ radio: 0.17, radio2: 0, alto: 0.45, lados: 8, en: [0.2, 0, 0.02], emite: '#ffb52a', fuerza: 2.4, sombra: false, tinta: false });
  llama.cilindro({ radio: 0.12, radio2: 0, alto: 0.34, lados: 8, en: [0.02, 0, 0.04], emite: '#ffe27a', fuerza: 2.6, sombra: false, tinta: false });
  if (o.luz) p.luz({ en: [0, 0.6, 1.0], color: '#ff9a40', fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.2 });
  p.anima((t, g) => { const l = g.userData.partes.llama; l.scale.y = 1 + Math.sin(t * 9) * 0.1 + Math.sin(t * 5.3) * 0.06; l.scale.x = 1 + Math.sin(t * 7.1) * 0.05; });
  return p.fin();
});
