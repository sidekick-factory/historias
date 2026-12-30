// Plataforma circular oscura flotando en el vacío, con borde luminoso, runas y roca colgando debajo.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('maquina_plataforma', {
  mundo: 'comun',
  desc: 'Plataforma redonda oscura flotante (radio 4,6 m, superficie en y = 0) con borde neón, anillos y runas.',
  op: { radio: 4.6, borde: '#52e6ff', anillo: '#ff4fd8', cuerpo: '#2a1a66' },
}, (o) => {
  const p = new Pieza('maquina_plataforma', { tinta: 'suelo' });
  const R = o.radio;
  const t = texturaPropia('maquina_plataforma:' + o.borde + o.anillo, null, [512, 512], (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
    gr.addColorStop(0, '#5a3fc4'); gr.addColorStop(0.55, '#3b2796'); gr.addColorStop(1, '#201463');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(160,140,255,0.45)'; g.lineWidth = 2;
    for (const rr of [0.2, 0.42, 0.66]) { g.beginPath(); g.arc(w / 2, h / 2, rr * w / 2, 0, Math.PI * 2); g.stroke(); }
    g.lineWidth = 1.5;
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.1, h / 2 + Math.sin(a) * h * 0.1); g.lineTo(w / 2 + Math.cos(a) * w * 0.46, h / 2 + Math.sin(a) * h * 0.46); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.08)';
    for (let i = 0; i < 60; i++) { const a = i * 2.399, rr = Math.sqrt(i / 60) * w * 0.46; g.beginPath(); g.arc(w / 2 + Math.cos(a) * rr, h / 2 + Math.sin(a) * rr, 3, 0, 7); g.fill(); }
  });
  // cuerpo y cara superior
  p.cilindro({ radio: R, alto: 0.5, en: [0, -0.5, 0], lados: 40, color: o.cuerpo });
  p.cilindro({ radio: R - 0.03, alto: 0.02, en: [0, -0.02, 0], lados: 40, textura: t, funde: true, tinta: false });
  // roca colgante, a facetas
  p.cilindro({ radio: 0.9, radio2: R - 0.1, alto: 3.2, en: [0, -3.7, 0], lados: 9, color: '#33227a', plana: true });
  p.cilindro({ radio: 0.2, radio2: 0.9, alto: 1.4, en: [0, -5.1, 0], lados: 7, color: '#2a1b66', plana: true, funde: true });
  // bordes de neón
  const aro = (r, y, rad, color, fuerza) => {
    const pts = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; pts.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
    p.tubo({ puntos: pts, cerrado: true, radio: rad, lados: 5, tramos: 80, emite: color, fuerza, tinta: false, sombra: false });
  };
  aro(R - 0.02, 0.0, 0.07, o.borde, 2.6);
  aro(R * 0.8, 0.012, 0.025, o.anillo, 2.2);
  aro(R * 0.42, 0.012, 0.02, o.borde, 1.8);
  // runas / marcas en el borde
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2, r = R - 0.28;
    p.caja({ tam: [0.1, 0.012, i % 2 ? 0.34 : 0.2], en: [Math.cos(a) * r, 0.006, Math.sin(a) * r], gira: [0, -a * 180 / Math.PI + 90, 0], emite: i % 3 ? o.borde : o.anillo, fuerza: 1.8, sombra: false, tinta: false });
  }
  // cristales que cuelgan de la roca
  for (const [x, z, h] of [[-1.5, 0.8, 1.5], [1.7, -0.6, 1.2], [0.2, 1.8, 1.0], [-0.6, -1.4, 1.7]]) {
    const r = Math.hypot(x, z), sup = -3.7 + ((r - 0.9) / (R - 1.0)) * 3.2;
    p.cilindro({ radio: 0.0, radio2: 0.2, alto: h, en: [x, sup - h + 0.25, z], lados: 5, color: '#7a4dff', emite: '#7a4dff', fuerza: 1.4, plana: true, tinta: false });
  }
  return p.fin();
});
