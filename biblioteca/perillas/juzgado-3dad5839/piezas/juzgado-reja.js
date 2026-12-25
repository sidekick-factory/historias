// Pieza del plató juzgado: tabique de ladrillo pintado con la puerta de barrotes de la celda (hueco de 1,3 × 2,4 m con un
// pasillo oscuro detrás). El frente mira a +Z; el origen es el centro del tabique, en el suelo. partes.hoja: la reja
// (bisagra a la izquierda: rotation.y negativa la abre hacia +Z).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('juzgado_reja', {
  mundo: 'comun',
  desc: 'Tabique de 2,2 × 4,4 m con puerta de barrotes de hierro (1,3 × 2,4 m) y hueco oscuro detrás. partes.hoja la abre. Mira a +Z.',
  op: { ancho: 2.2, alto: 4.4, pared: '#9db5aa', hierro: '#12131c' },
}, (o) => {
  const p = new Pieza('juzgado_reja');
  const G = 0.3, PW = 1.3, PH = 2.4;
  p.muro({ tam: [o.ancho, o.alto, G], en: [0, 0, 0], huecos: [{ x: 0, y: 0, ancho: PW, alto: PH }], textura: tex.enlucido({ color: o.pared }) });
  // pasillo oscuro detrás
  p.caja({ tam: [PW + 0.5, PH + 0.5, 0.1], en: [0, 0, -1.0], color: '#4a4488', emite: '#4a4488', fuerza: 0.6, sombra: false });
  p.luz({ en: [0, 1.6, -0.5], color: '#8a80ff', fuerza: 0.8, alcance: 3 });
  p.caja({ tam: [0.1, PH + 0.5, 1.0], en: [-PW / 2 - 0.1, 0, -0.5], color: '#2a2650', sombra: false });
  p.caja({ tam: [0.1, PH + 0.5, 1.0], en: [PW / 2 + 0.1, 0, -0.5], color: '#2a2650', sombra: false });
  p.caja({ tam: [0.16, o.alto, 1.3], en: [-o.ancho / 2 + 0.08, 0, -0.65], textura: tex.enlucido({ color: o.pared }) });
  // marco de hierro remachado
  p.caja({ tam: [0.1, PH, 0.2], en: [-PW / 2 + 0.05, 0, 0.02], color: o.hierro });
  p.caja({ tam: [0.1, PH, 0.2], en: [PW / 2 - 0.05, 0, 0.02], color: o.hierro });
  p.caja({ tam: [PW, 0.12, 0.2], en: [0, PH - 0.12, 0.02], color: o.hierro });
  // la hoja de barrotes, con bisagra a la izquierda
  const h = p.parte('hoja', { en: [-PW / 2 + 0.1, 0, 0.04] });
  const iw = PW - 0.2;
  h.caja({ tam: [iw, 0.1, 0.07], en: [iw / 2, 0.05, 0], color: o.hierro });
  h.caja({ tam: [iw, 0.1, 0.07], en: [iw / 2, PH - 0.3, 0], color: o.hierro });
  h.caja({ tam: [iw, 0.08, 0.07], en: [iw / 2, 1.0, 0], color: o.hierro });
  h.caja({ tam: [iw, 0.08, 0.07], en: [iw / 2, 1.7, 0], color: o.hierro });
  const n = 9;
  for (let i = 0; i <= n; i++) h.cilindro({ radio: 0.022, alto: PH - 0.2, lados: 6, en: [i * iw / n, 0.05, 0], color: o.hierro });
  h.caja({ tam: [0.16, 0.22, 0.1], en: [iw - 0.12, 1.0, 0.05], color: '#3a3c4e' });
  h.cilindro({ radio: 0.03, alto: 0.04, lados: 8, gira: [90, 0, 0], en: [iw - 0.12, 1.1, 0.12], centro: true, color: '#c9962f' });
  return p.fin();
});
