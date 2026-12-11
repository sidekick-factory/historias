// Submarino británico de 1943 visto de costado: casco negro azulado, cubierta con borda, torre con periscopios y cañón. 8 m, mira a +X.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('costahuelva_submarino', { mundo: 'comun', desc: 'Submarino de 1943 (8 m, proa a +X) asomando sobre el agua (y=0 = línea de flotación). Cubierta con borda en y≈1,0; torre con periscopios. Se ve de costado desde +Z.', op: { color: '#27324a', color2: '#44527a', luz: true } }, (o) => {
  const p = new Pieza('costahuelva_submarino');
  const C = o.color, C2 = o.color2;
  // casco: cilindro central y dos remates alargados
  p.cilindro({ radio: 1.1, alto: 4.4, gira: [0, 0, 90], centro: true, en: [0, -0.1, 0], lados: 20, color: C });
  p.esfera({ radio: 1.1, lados: 20, en: [2.2, -0.1, 0], escala: [1.75, 0.98, 0.98], color: C, funde: true });
  p.esfera({ radio: 1.1, lados: 20, en: [-2.2, -0.1, 0], escala: [1.85, 0.9, 0.88], color: C, funde: true });
  // franja de flotación (pintura roja de casco) y banda de color
  p.cilindro({ radio: 1.115, alto: 4.4, gira: [0, 0, 90], centro: true, en: [0, -0.1, 0], lados: 20, color: '#8a2b2b', funde: true, escala: [0.12, 1, 1], sombra: false });
  // cubierta de tablones
  p.caja({ tam: [6.0, 0.2, 1.15], en: [0, 0.8, 0], textura: tex.tablones({ color: '#7a5a3a', metros: 1.2 }) });
  // borda: postes y tres cables, a proa y a popa de la torre
  for (const [x0, x1] of [[1.1, 3.0], [-3.0, -1.1]]) {
    const n = Math.round((x1 - x0) / 0.62);
    for (const z of [-0.54, 0.54]) {
      for (let i = 0; i <= n; i++) p.caja({ tam: [0.05, 0.62, 0.05], en: [x0 + (x1 - x0) * (i / n), 1.0, z], color: '#b9c3d6', tinta: false });
      p.caja({ tam: [x1 - x0, 0.035, 0.035], en: [(x0 + x1) / 2, 1.6, z], color: '#d4dcea', tinta: false });
      p.caja({ tam: [x1 - x0, 0.03, 0.03], en: [(x0 + x1) / 2, 1.33, z], color: '#aab4c8', tinta: false });
    }
  }
  // torre de mando
  p.extrusion({ forma: [[-1.05, 0], [1.15, 0], [0.95, 0.9], [0.62, 1.45], [-0.62, 1.45], [-0.95, 0.95]], fondo: 0.82, bisel: 0.05, en: [0, 0.95, 0], color: C2 });
  p.caja({ tam: [1.5, 0.34, 0.98], en: [0, 2.12, 0], color: C });
  p.caja({ tam: [1.1, 0.03, 0.6], en: [0, 2.46, 0], color: '#0c1018', tinta: false });
  p.caja({ tam: [0.05, 0.4, 0.05], en: [0.78, 2.46, 0.4], color: '#b9c3d6', tinta: false });
  p.caja({ tam: [0.05, 0.4, 0.05], en: [0.78, 2.46, -0.4], color: '#b9c3d6', tinta: false });
  // escotilla y ventanillas de la torre
  for (const z of [-0.42, 0.42]) p.cilindro({ radio: 0.11, alto: 0.04, gira: [90, 0, 0], centro: true, en: [0.3, 1.55, z], lados: 10, color: '#f2c04d', emite: '#ffcf6a', fuerza: 1.3, tinta: false });
  // periscopios y antena
  p.cilindro({ radio: 0.055, alto: 1.5, en: [0.2, 2.46, 0.15], lados: 8, color: '#8f9bb3' });
  p.caja({ tam: [0.3, 0.14, 0.12], en: [0.3, 3.88, 0.15], color: '#6f7b94' });
  p.cilindro({ radio: 0.04, alto: 1.0, en: [-0.38, 2.46, -0.15], lados: 8, color: '#8f9bb3' });
  p.caja({ tam: [0.2, 0.1, 0.1], en: [-0.3, 3.38, -0.15], color: '#6f7b94' });
  p.cilindro({ radio: 0.025, alto: 1.3, en: [-0.7, 2.46, 0.2], lados: 6, color: '#c9d2e4', tinta: false });
  p.tubo({ puntos: [[-0.7, 3.7, 0.2], [-1.8, 2.3, 0.1], [-3.1, 1.15, 0]], radio: 0.012, curva: false, color: '#c9d2e4', tinta: false });
  // cañón de cubierta
  p.cilindro({ radio: 0.24, alto: 0.4, en: [2.15, 0.98, 0], lados: 12, color: C2 });
  p.cilindro({ radio: 0.07, alto: 1.3, gira: [0, 0, 84], centro: true, en: [2.75, 1.5, 0], lados: 8, color: '#161c2c' });
  p.caja({ tam: [0.4, 0.3, 0.4], centro: true, en: [2.2, 1.5, 0], color: C });
  // escotilla de proa y cornamusas
  p.cilindro({ radio: 0.34, alto: 0.1, en: [1.5, 0.98, 0], lados: 14, color: '#555f78' });
  for (const x of [-2.8, 2.9]) p.cilindro({ radio: 0.07, alto: 0.2, en: [x, 0.98, 0], lados: 6, color: '#aab4c8', tinta: false });
  // bandera de señales (blanca con cruz roja) en la antena de popa: tela plana
  p.caja({ tam: [0.02, 0.4, 0.6], en: [-0.7, 3.0, 0.5], color: '#f3f3f3', tinta: false });
  p.caja({ tam: [0.025, 0.4, 0.12], en: [-0.7, 3.0, 0.5], color: '#d23a3a', tinta: false });
  p.caja({ tam: [0.025, 0.1, 0.6], en: [-0.7, 3.15, 0.5], color: '#d23a3a', tinta: false });
  // espuma de la línea de agua, ola de proa y estela
  p.esfera({ radio: 1, lados: 18, en: [0, 0.055, 0], escala: [4.5, 0.02, 1.5], color: '#e8f6ff', tinta: false, sombra: false });
  p.esfera({ radio: 1, lados: 14, en: [4.4, 0.05, 0], escala: [0.9, 0.02, 0.9], color: '#f6fcff', tinta: false, sombra: false });
  p.esfera({ radio: 1, lados: 14, en: [-5.0, 0.05, 0], escala: [1.4, 0.02, 0.55], color: '#cfe8fa', tinta: false, sombra: false });
  p.esfera({ radio: 1, lados: 14, en: [-6.6, 0.05, 0.2], escala: [1.1, 0.02, 0.35], color: '#b9dcf4', tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0.6, 2.4, 1.6], color: '#ffd28a', fuerza: 1.1, alcance: 9 });
  return p.fin();
});
