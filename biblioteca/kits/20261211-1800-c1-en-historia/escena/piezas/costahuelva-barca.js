// Barca de pesca varada en la arena (4,8 m, proa a +X) con redes amontonadas, corchos, remo, mástil y farol. Se ve de costado desde +Z.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

export function texRed(color = '#c9a05a', hilo = '#6b4a22', m = 1.2) {
  return texturaPropia(`costahuelva:red:${color}:${hilo}:${m}`, m, 256, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.strokeStyle = hilo; g.lineWidth = 6; g.lineCap = 'round';
    const s = w / 4;
    for (let i = -4; i <= 8; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s + w, h); g.stroke(); g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s - w, h); g.stroke(); }
    g.fillStyle = hilo;
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { g.beginPath(); g.arc(i * s, j * s, 7, 0, 7); g.fill(); }
  });
}

registrar('costahuelva_barca', { mundo: 'comun', desc: 'Barca de pesca varada (4,8 m, proa a +X), casco azul con franja blanca y roja, red amontonada, remo, mástil, farol. Apoyada en y=0.', op: { color: '#1f63b8', color2: '#f2f0e4', color3: '#d23a30', farol: true } }, (o) => {
  const p = new Pieza('costahuelva_barca');
  const W = 1.5;
  p.extrusion({ forma: [[-2.25, 0.12], [-2.0, 0.0], [1.6, 0.0], [2.2, 0.35], [2.42, 0.58], [-2.25, 0.58]], fondo: W, bisel: 0.03, color: o.color });
  p.extrusion({ forma: [[-2.25, 0.58], [2.42, 0.58], [2.62, 1.2], [1.5, 0.86], [0, 0.74], [-2.3, 0.88]], fondo: W, bisel: 0.03, color: o.color2 });
  // regala roja y bordas
  p.extrusion({ forma: [[-2.3, 0.84], [-2.3, 0.9], [0, 0.76], [1.5, 0.88], [2.64, 1.22], [2.68, 1.28], [1.5, 0.94], [0, 0.82]], fondo: W + 0.06, color: o.color3 });
  // banquetas, tabla de popa y fondo oscuro visto desde arriba
  for (const x of [-1.2, 0.2, 1.3]) p.caja({ tam: [0.32, 0.07, W - 0.06], en: [x, 0.66, 0], color: '#a97a45' });
  p.caja({ tam: [4.2, 0.03, 1.3], en: [0, 0.72, 0], color: '#2c1c12', tinta: false });
  // ojo pintado en la proa (usanza andaluza) y nombre
  for (const z of [-W / 2 - 0.035, W / 2 + 0.035]) p.cilindro({ radio: 0.17, alto: 0.02, gira: [90, 0, 0], centro: true, en: [1.95, 0.82, z], lados: 14, color: '#ffffff', tinta: false });
  for (const z of [-W / 2 - 0.05, W / 2 + 0.05]) p.cilindro({ radio: 0.08, alto: 0.02, gira: [90, 0, 0], centro: true, en: [1.97, 0.82, z], lados: 10, color: '#14203a', tinta: false });
  p.cartel({ texto: 'VIRGEN DEL ROCIO', tam: [1.7, 0.3], en: [-0.35, 0.37, W / 2 + 0.05], fondo: '#f2f0e4', colorTexto: '#1f3f8a', borde: '#1f3f8a' });
  // mástil con vela arriada y botavara
  p.cilindro({ radio: 0.055, radio2: 0.04, alto: 2.7, en: [0.75, 0.7, 0], lados: 8, color: '#8a5a33' });
  p.cilindro({ radio: 0.04, alto: 2.3, gira: [0, 0, 90], centro: true, en: [-0.25, 1.35, 0.12], lados: 8, color: '#8a5a33' });
  p.cilindro({ radio: 0.14, alto: 1.9, gira: [0, 0, 90], centro: true, en: [-0.2, 1.5, 0.2], lados: 8, color: '#ead9b4', escala: [1, 1, 0.8] });
  // red amontonada sobre la regala y caída hacia la arena
  const red = texRed('#c9a05a', '#6b4a22', 0.5);
  p.esfera({ radio: 0.6, lados: 12, en: [-1.35, 0.95, 0.15], escala: [1.5, 0.62, 0.95], textura: red });
  p.esfera({ radio: 0.5, lados: 12, en: [-0.5, 0.92, -0.1], escala: [1.2, 0.55, 0.9], textura: red, funde: true });
  p.esfera({ radio: 0.4, lados: 10, en: [-1.7, 0.45, 1.05], escala: [1.4, 0.45, 0.8], textura: red });
  p.esfera({ radio: 0.32, lados: 10, en: [-1.1, 0.2, 1.3], escala: [1.5, 0.45, 0.9], textura: red, funde: true });
  // corchos y boyas
  const r = util.azar(3);
  for (let i = 0; i < 9; i++) p.esfera({ radio: 0.07, lados: 8, en: [-1.9 + r() * 1.7, 1.2 - i * 0.03 + r() * 0.1, 0.35 + r() * 0.6], color: i % 3 === 0 ? '#e23b3b' : '#f4efe0' });
  p.esfera({ radio: 0.2, lados: 10, en: [-0.6, 0.12, 1.5], color: '#e8892b' });
  p.esfera({ radio: 0.2, lados: 10, en: [-2.7, 0.2, 0.7], color: '#f4efe0' });
  // remo apoyado, cabo y cesta
  p.cilindro({ radio: 0.03, alto: 2.4, gira: [0, 0, -18], en: [-2.7, 0.0, -0.1], lados: 6, color: '#b98a55' });
  p.caja({ tam: [0.1, 0.5, 0.18], gira: [0, 0, -18], en: [-2.2, 1.9, -0.1], color: '#b98a55' });
  p.tubo({ puntos: [[2.5, 0.6, 0], [3.3, 0.2, 0.4], [4.1, 0.03, 0.9], [4.8, 0.03, 1.5]], radio: 0.035, color: '#c9a56a', tinta: false });
  p.cilindro({ radio: 0.3, radio2: 0.24, alto: 0.4, en: [2.9, 0.0, 1.0], lados: 10, color: '#c98a3c' });
  // rodillos de varada bajo la quilla
  for (const x of [-1.4, 0.4, 2.0]) p.cilindro({ radio: 0.07, alto: 1.9, gira: [90, 0, 0], centro: true, en: [x, 0.06, 0], lados: 7, color: '#6f4b2a', sombra: false });
  if (o.farol) {
    p.caja({ tam: [0.2, 0.28, 0.2], en: [2.0, 0.82, 0], color: '#2e3340' });
    p.caja({ tam: [0.14, 0.2, 0.14], en: [2.0, 0.86, 0], color: '#ffd27a', emite: '#ffd27a', fuerza: 2.2 });
    p.luz({ en: [2.0, 1.4, 0.9], color: '#ffc46a', fuerza: 1.2, alcance: 6 });
  }
  return p.fin();
});

registrar('costahuelva_red', { mundo: 'comun', desc: 'Red de pesca tendida entre dos postes (largo × alto) con corchos arriba y plomos abajo. Mira a +Z; transparente entre las mallas.', op: { largo: 3.2, alto: 1.7, color: '#d8b36a' } }, (o) => {
  const p = new Pieza('costahuelva_red');
  for (const x of [-o.largo / 2, o.largo / 2]) p.cilindro({ radio: 0.06, radio2: 0.045, alto: o.alto + 0.5, en: [x, 0, 0], lados: 7, color: '#8a5a33' });
  p.cilindro({ radio: 0.025, alto: o.largo, gira: [0, 0, 90], centro: true, en: [0, o.alto + 0.35, 0], lados: 6, color: '#7a4a28' });
  const t = texturaPropia(`costahuelva:redfina:${o.color}`, 0.7, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = o.color; g.lineWidth = 7; g.lineCap = 'round';
    const s = w / 2;
    for (let i = -2; i <= 4; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s + w, h); g.stroke(); g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s - w, h); g.stroke(); }
  });
  p.plano({ tam: [o.largo, o.alto], en: [0, o.alto / 2 + 0.28, 0.0], textura: t, alfa: 0.5, dobleCara: true, sombra: false, tinta: false });
  const r = util.azar(5);
  for (let i = 0; i < 12; i++) p.esfera({ radio: 0.065, lados: 7, en: [-o.largo / 2 + 0.2 + i * (o.largo - 0.4) / 11, o.alto + 0.28, 0.03], color: i % 2 ? '#e23b3b' : '#f4efe0' });
  // la red cuelga y se acumula en el suelo
  p.esfera({ radio: 0.4, lados: 9, en: [-0.4, 0.1, 0.35], escala: [2.2, 0.4, 0.9], textura: texRed('#c9a05a', '#6b4a22', 0.5) });
  return p.fin();
});
