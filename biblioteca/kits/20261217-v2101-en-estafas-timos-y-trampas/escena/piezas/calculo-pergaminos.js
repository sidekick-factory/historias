// Piezas del plató «calculo», para encima de una mesa (y = tablero): pergaminos con un compás y un reloj de arena.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const hoja = texturaPropia('calculo-hoja', null, [384, 512], (g, w, h, r) => {
  g.fillStyle = '#f4e3b4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(150,100,40,${r.entre(0.04, 0.1)})`; g.beginPath(); g.ellipse(r.entre(0, w), r.entre(0, h), r.entre(30, 90), r.entre(20, 60), 0, 0, 7); g.fill(); }
  g.strokeStyle = '#2a1a2e'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.arc(w * 0.5, h * 0.38, 90, 0, 7); g.stroke();
  g.beginPath(); g.arc(w * 0.5, h * 0.38, 55, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(w * 0.2, h * 0.38); g.lineTo(w * 0.8, h * 0.38); g.moveTo(w * 0.5, h * 0.12); g.lineTo(w * 0.5, h * 0.64); g.stroke();
  g.font = '900 52px Nunito, sans-serif'; g.fillStyle = '#6b2d1d'; g.textAlign = 'left';
  ['9 × 3', '25 + 9', '= 34'].forEach((t, i) => g.fillText(t, 50, h * 0.74 + i * 58));
});

registrar('calculo_pergaminos', { mundo: 'comun', desc: 'Para una mesa: una hoja abierta con círculos y cuentas, tres rollos atados con cinta roja, tintero con pluma y un compás de bronce abierto.',
  op: { color: '#f1dfae', cinta: '#c62d3a' } }, (o) => {
  const p = new Pieza('calculo_pergaminos');
  // hoja abierta (tumbada)
  p.plano({ tam: [0.62, 0.46], suelo: true, en: [0, 0.012, 0.0], gira: [0, -8, 0], textura: hoja, sombra: false });
  p.caja({ tam: [0.64, 0.01, 0.48], centro: true, en: [0, 0.005, 0.0], gira: [0, -8, 0], color: '#d8c086' });
  // rollos
  const rollo = (x, z, giro, largo = 0.5, radio = 0.045) => {
    p.cilindro({ radio, alto: largo, centro: true, en: [x, radio + 0.01, z], gira: [0, giro, 90], color: o.color, lados: 12 });
    p.cilindro({ radio: radio * 1.06, alto: 0.04, centro: true, en: [x, radio + 0.01, z], gira: [0, giro, 90], color: o.cinta, lados: 12, funde: true });
  };
  rollo(-0.5, 0.1, 12, 0.55); rollo(-0.46, -0.05, -7, 0.5, 0.04); rollo(-0.52, 0.24, 25, 0.45, 0.038);
  // compás de bronce (dos patas con bisagra), abierto sobre la hoja
  const br = '#c9923a';
  p.esfera({ radio: 0.024, en: [0.28, 0.2, 0.0], color: '#e0b04f', lados: 10 });
  p.caja({ tam: [0.016, 0.2, 0.012], centro: true, en: [0.2458, 0.106, 0.0], gira: [0, 0, -20], color: br });
  p.caja({ tam: [0.016, 0.2, 0.012], centro: true, en: [0.3142, 0.106, 0.0], gira: [0, 0, 20], color: br });
  p.cilindro({ radio: 0.007, radio2: 0, alto: 0.03, en: [0.212, 0.015, 0.0], gira: [180, 0, 0], color: '#555a66', lados: 6, centro: true });
  p.cilindro({ radio: 0.007, radio2: 0, alto: 0.03, en: [0.348, 0.015, 0.0], gira: [180, 0, 0], color: '#555a66', lados: 6, centro: true });
  // tintero con pluma
  p.cilindro({ radio: 0.05, alto: 0.07, en: [0.12, 0.0, -0.3], color: '#2a2a44', lados: 12 });
  p.cilindro({ radio: 0.03, alto: 0.02, en: [0.12, 0.07, -0.3], color: '#111124', lados: 10 });
  p.cilindro({ radio: 0.005, radio2: 0.002, alto: 0.34, centro: true, en: [0.16, 0.2, -0.3], gira: [0, 0, -24], color: '#f6f1e6', lados: 5 });
  return p.fin();
});

registrar('calculo_arena', { mundo: 'comun', desc: 'Reloj de arena de madera y cristal (0,36 m) para una mesa, con la arena a medio caer.',
  op: { alto: 0.36, arena: '#f2c14e' } }, (o) => {
  const p = new Pieza('calculo_arena');
  const h = o.alto, r = h * 0.2;
  p.cilindro({ radio: r * 1.25, alto: 0.025, en: [0, 0, 0], color: '#7a4a24', lados: 12 });
  p.cilindro({ radio: r * 1.25, alto: 0.025, en: [0, h - 0.025, 0], color: '#7a4a24', lados: 12 });
  for (const a of [0, 120, 240]) { const x = Math.cos(a * Math.PI / 180) * r * 1.05, z = Math.sin(a * Math.PI / 180) * r * 1.05; p.cilindro({ radio: 0.009, alto: h - 0.05, en: [x, 0.025, z], color: '#8a5428', lados: 6 }); }
  // arena: cono abajo y un poco arriba
  p.cilindro({ radio: r * 0.9, radio2: 0, alto: h * 0.24, en: [0, 0.025, 0], color: o.arena, lados: 12 });
  p.cilindro({ radio: r * 0.85, radio2: 0.01, alto: h * 0.2, en: [0, h * 0.5 + 0.01, 0], gira: [180, 0, 0], color: o.arena, lados: 12, centro: false });
  p.cilindro({ radio: 0.004, alto: h * 0.1, en: [0, h * 0.46, 0], color: o.arena, lados: 4 });
  p.torno({ perfil: [[0.001, 0.03], [r, h * 0.2], [r * 0.9, h * 0.4], [0.01, h * 0.5], [r * 0.9, h * 0.6], [r, h * 0.8], [0.001, h - 0.03]], color: '#bfe9ff', alfa: 0.25, cristal: 0.25, lados: 14, tinta: false, sombra: false });
  return p.fin();
});
