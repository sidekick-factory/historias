// Lancha de desembarco aliada de dibujos (tipo LCVP, ~9 m): proa a +Z con rampa bajada, casco gris verdoso.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('sicilia_lancha', { mundo: 'comun', desc: 'Lancha de desembarco gris, 9 m, proa a +Z con la rampa bajada (partes.rampa); calado 0,3 m bajo y=0; estela de espuma.', op: { color: '#7f9c8a', rampa: 24 } }, (o) => {
  const p = new Pieza('sicilia_lancha');
  const L = 9, W = 3.2;
  // casco: fondo, banda de la línea de flotación, costados, cubierta
  p.caja({ tam: [W, 0.25, L], en: [0, -0.32, 0], color: '#4b4650' });
  p.caja({ tam: [W + 0.08, 0.38, L + 0.04], en: [0, -0.1, 0], color: '#a8433a' });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.2, 1.55, L], en: [s * (W / 2 - 0.1), 0.2, 0], color: o.color });
    p.caja({ tam: [0.24, 0.12, L + 0.1], en: [s * (W / 2 - 0.1), 1.7, 0], color: '#3f4a45' });
    // estrella blanca de los aliados
    p.cilindro({ radio: 0.42, alto: 0.03, gira: [0, 0, 90], centro: true, en: [s * (W / 2 + 0.01), 1.0, -1.2], color: '#f5f2e8', lados: 14, sombra: false });
    p.cilindro({ radio: 0.2, alto: 0.04, gira: [0, 0, 90], centro: true, en: [s * (W / 2 + 0.02), 1.0, -1.2], color: '#2a4f9c', lados: 10, sombra: false });
    // numeral
    p.caja({ tam: [0.04, 0.5, 0.9], en: [s * (W / 2 + 0.01), 0.9, 2.3], color: '#f2d54a', sombra: false });
  }
  p.caja({ tam: [W - 0.4, 0.14, L - 0.2], en: [0, 0.3, 0.1], color: '#5d6a62' });
  // proa vertical (la cubierta acaba en un borde)
  p.caja({ tam: [W, 0.55, 0.22], en: [0, 0.3, L / 2 - 0.05], color: o.color });
  // popa: caseta del timonel y ametralladora
  p.caja({ tam: [W - 0.6, 1.1, 1.5], en: [0, 0.4, -L / 2 + 1.0], color: '#8fb09a' });
  p.caja({ tam: [W - 0.4, 0.14, 1.7], en: [0, 1.5, -L / 2 + 1.0], color: '#3f4a45' });
  p.caja({ tam: [1.0, 0.5, 0.06], en: [0, 1.0, -L / 2 + 1.78], color: '#1d2a30', sombra: false });
  p.cilindro({ radio: 0.32, alto: 0.55, en: [1.0, 1.6, -L / 2 + 1.0], color: '#46504a', lados: 10 });
  p.cilindro({ radio: 0.05, alto: 0.9, gira: [90, 0, 0], centro: true, en: [1.0, 2.0, -L / 2 + 1.55], color: '#1d2020', lados: 6 });
  // bandera pequeña
  p.cilindro({ radio: 0.03, alto: 1.4, en: [-0.9, 1.6, -L / 2 + 0.5], color: '#b6b0a6', lados: 5 });
  p.caja({ tam: [0.04, 0.4, 0.7], en: [-0.9, 2.6, -L / 2 + 0.2], color: '#e0463a', sombra: false });
  // rampa abatible
  const r = p.parte('rampa', { en: [0, 0.34, L / 2], gira: [o.rampa, 0, 0] });
  r.caja({ tam: [W - 0.5, 0.12, 2.3], en: [0, -0.06, 0], color: '#6a766d' });
  for (const s of [-1, 1]) r.caja({ tam: [0.1, 0.28, 2.3], en: [s * (W / 2 - 0.3), 0, 0], color: '#3f4a45' });
  for (let i = 0; i < 4; i++) r.caja({ tam: [W - 0.6, 0.03, 0.08], en: [0, 0.0, 0.3 + i * 0.5], color: '#2e3733', sombra: false });
  // espuma: borde de proa y estela
  const esp = texturaPropia('sicilia-espuma', [1, 1], 512, (g, w, h, r2) => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff';
    for (let i = 0; i < 90; i++) { g.beginPath(); g.ellipse(r2.entre(0.05, 0.95) * w, r2.entre(0.05, 0.95) * h, r2.entre(10, 30), r2.entre(6, 16), r2.entre(0, 3), 0, 6.3); g.fill(); }
  }, 7);
  const e = p.parte('espuma', { en: [0, 0, 0] });
  e.plano({ suelo: true, tam: [W + 3.4, L + 3.6], en: [0, 0.07, -0.6], textura: esp, alfa: 0.5, sombra: false, tinta: false });
  p.anima((t, g) => { const q = g.userData.partes.espuma; if (q) { q.scale.setScalar(1 + Math.sin(t * 2.4) * 0.025); q.position.y = 0.0; } });
  return p.fin();
});
