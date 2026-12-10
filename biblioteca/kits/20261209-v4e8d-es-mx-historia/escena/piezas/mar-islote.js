// Islote de arena y roca con dos palmeras (unos 22 m de ancho, 5 m de alto, 6,5 m de palmera). Vive en y = 0; hunde su pie en el agua.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';

registrar('mar_islote', { mundo: 'comun', desc: 'Islote de arena con rocas, matas y dos palmeras (22 m de ancho). Esconde cosas detrás.', op: { ancho: 22, color: '#ffdc8e', roca: '#8c6f78' } }, (o) => {
  const p = new Pieza('mar_islote', { tinta: 'edificio' });
  const A = o.ancho;
  // montículo de arena a facetas: tres cúpulas achatadas solapadas
  p.esfera({ radio: A * 0.5, achata: 0.2, en: [0, 0.2, 0], color: o.color, plana: true });
  p.esfera({ radio: A * 0.3, achata: 0.32, en: [-A * 0.26, 0.15, 1.5], color: '#f7cf7c', plana: true });
  p.esfera({ radio: A * 0.26, achata: 0.3, en: [A * 0.3, 0.1, -1], color: '#ffe8aa', plana: true });
  // franja de playa clara delante
  p.esfera({ radio: A * 0.34, achata: 0.06, en: [A * 0.04, 0.03, A * 0.2], color: '#fbe9b8' });
  // rocas
  p.pon(hacer('roca', { tam: 3.2, color: o.roca, semilla: 4, musgo: true }), { en: [-A * 0.3, 0, 1.2] });
  p.pon(hacer('roca', { tam: 2.2, color: o.roca, semilla: 7 }), { en: [A * 0.36, 0, 2.6] });
  p.pon(hacer('roca', { tam: 1.4, color: '#a38791', semilla: 2 }), { en: [A * 0.1, 0, A * 0.3] });
  p.pon(hacer('arbusto', { alto: 1, color: '#3f9a45' }), { en: [-A * 0.08, 1.0, 1.0] });
  p.pon(hacer('arbusto', { alto: 0.8, color: '#52b04a', semilla: 3 }), { en: [A * 0.18, 0.9, -0.5] });
  // dos palmeras
  p.pon(hacer('arbol', { tipo: 'palmera', alto: 6.5, semilla: 2 }), { en: [-A * 0.12, 0.9, -0.3], gira: [0, 20, 0] });
  p.pon(hacer('arbol', { tipo: 'palmera', alto: 5.2, semilla: 5 }), { en: [A * 0.14, 0.95, 0.6], gira: [0, -30, 0] });
  return p.fin();
});
