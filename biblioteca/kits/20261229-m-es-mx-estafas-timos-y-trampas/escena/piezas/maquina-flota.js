// Cosas que flotan en el vacío: islotes de roca con cristales, monedas gigantes que giran, orbes, planeta con anillo.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('maquina_flota', {
  mundo: 'comun',
  desc: "Objeto flotante que se mece solo. `tipo`: 'isla' (roca con cristales), 'moneda' (moneda gigante que gira), 'estrella' (destello de 4 puntas), 'cristal', 'planeta' (con anillo).",
  op: { tipo: 'isla', tam: 1, color: '#4a2fb0', brillo: '#52e6ff', fase: 0, mece: 0.12 },
}, (o) => {
  const p = new Pieza('maquina_flota', { tinta: 'objeto' });
  const s = o.tam;
  let giro = null;
  if (o.tipo === 'isla') {
    p.cilindro({ radio: 0.6 * s, radio2: 0.55 * s, alto: 0.25 * s, en: [0, 0, 0], lados: 7, color: o.color, plana: true });
    p.cilindro({ radio: 0.12 * s, radio2: 0.6 * s, alto: 0.9 * s, en: [0, -0.9 * s, 0], lados: 7, color: o.color, plana: true, funde: true });
    p.cilindro({ radio: 0.5 * s, alto: 0.04 * s, en: [0, 0.25 * s, 0], lados: 7, color: '#6e55d8', funde: true });
    for (const [x, z, h, c] of [[0.0, 0.0, 0.8, 0], [0.22, 0.12, 0.5, 1], [-0.2, 0.15, 0.4, 2]]) {
      p.cilindro({ radio: 0.11 * s, radio2: 0.0, alto: h * s, en: [x * s, 0.29 * s, z * s], lados: 5, color: o.brillo, emite: o.brillo, fuerza: 1.7, plana: true, tinta: false, gira: [0, 0, (c - 1) * 8] });
    }
  } else if (o.tipo === 'moneda') {
    giro = p.parte('giro', { en: [0, 0, 0] });
    giro.cilindro({ radio: 0.5 * s, alto: 0.09 * s, gira: [90, 0, 0], centro: true, lados: 24, color: '#f6c32c' });
    giro.cilindro({ radio: 0.4 * s, alto: 0.1 * s, gira: [90, 0, 0], centro: true, lados: 24, color: '#e8a216', funde: true });
    giro.cilindro({ radio: 0.28 * s, alto: 0.11 * s, gira: [90, 0, 0], centro: true, lados: 24, color: '#ffd84d', funde: true });
    giro.caja({ tam: [0.1 * s, 0.34 * s, 0.12 * s], centro: true, color: '#e8a216' });
  } else if (o.tipo === 'estrella') {
    const f = [[0, 1], [0.16, 0.16], [1, 0], [0.16, -0.16], [0, -1], [-0.16, -0.16], [-1, 0], [-0.16, 0.16]].map(([x, y]) => [x * 0.5 * s, y * 0.5 * s]);
    p.extrusion({ forma: f, fondo: 0.02 * s, en: [0, 0.5 * s, 0], emite: o.brillo, fuerza: 2.6, tinta: false, sombra: false });
    p.esfera({ radio: 0.08 * s, lados: 8, en: [0, 0.5 * s, 0.02], emite: '#ffffff', fuerza: 3, tinta: false, sombra: false });
  } else if (o.tipo === 'cristal') {
    p.cilindro({ radio: 0.0, radio2: 0.28 * s, alto: 0.7 * s, en: [0, 0, 0], lados: 5, color: o.brillo, emite: o.brillo, fuerza: 1.6, plana: true, tinta: false });
    p.cilindro({ radio: 0.28 * s, radio2: 0.0, alto: 1.0 * s, en: [0, 0.7 * s, 0], lados: 5, color: o.brillo, emite: o.brillo, fuerza: 1.6, plana: true, tinta: false });
  } else if (o.tipo === 'planeta') {
    const tx = texturaPropia('flota:planeta' + o.color + o.brillo, null, [512, 256], (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.color); gr.addColorStop(1, o.brillo); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.14)' : 'rgba(30,0,70,0.22)'; g.fillRect(0, (i * 0.11 + 0.02) * h, w, h * 0.05); }
    });
    p.esfera({ radio: 1 * s, lados: 24, textura: tx, tinta: false });
    const N = 48, fuera = [], dentro = [];
    for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; fuera.push([Math.cos(a) * 1.9 * s, Math.sin(a) * 1.9 * s]); dentro.push([Math.cos(a) * 1.35 * s, Math.sin(a) * 1.35 * s]); }
    p.extrusion({ forma: fuera, agujeros: [dentro], fondo: 0.03 * s, gira: [78, 0, 14], color: o.brillo, emite: o.brillo, fuerza: 0.7, tinta: false });
  }
  const mece = o.mece, fase = o.fase;
  p.anima((t, g) => {
    g.position.y = (g.userData.y0 ?? (g.userData.y0 = g.position.y)) + Math.sin(t * 0.7 + fase) * mece;
    if (g.userData.partes.giro) g.userData.partes.giro.rotation.y = t * 1.1 + fase;
  });
  return p.fin();
});
