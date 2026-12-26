// Cocina de restaurante vista por un hueco de la fachada: cuarto de azulejo con la pared del fondo encendida, fogón de
// hierro con ollas que humean, cacerolas colgadas, estantes y mesa. La pieza se planta con su borde delantero en z = 0 (el
// hueco de la ventana) y el cuarto va hacia −Z. Las volutas de vapor suben solas (`anima`, función pura de t).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('rest_cocina', {
  mundo: 'comun',
  desc: 'Cocina de restaurante de 1900 vista desde fuera por una ventana (borde delantero en z = 0): fogón con ollas y vapor, cacerolas colgadas, estantes; luz cálida.',
  op: { ancho: 3.4, fondo: 3.2, alto: 3.2, color: '#ffb35a', azulejo: '#f1ead8', luz: true, fuerza: 2.4 },
}, (o) => {
  const p = new Pieza('rest_cocina', { tinta: 'objeto' });
  const W = o.ancho, F = o.fondo, H = o.alto;
  const baldosa = tex.baldosa({ color: '#e9e2cf', color2: '#c9c1ab', junta: '#8b8470', n: 4, metros: 1.6 });
  p.plano({ tam: [W, F], en: [0, 0.02, -F / 2], suelo: true, textura: baldosa, sombra: false, tinta: false });
  // pared del fondo: azulejo blanco con luz cálida encima y banda superior ámbar
  p.plano({ tam: [W, H], en: [0, H / 2, -F], emite: o.color, fuerza: 0.9, sombra: false, tinta: false });
  p.plano({ tam: [W, 1.1], en: [0, 1.15, -F + 0.01], textura: tex.baldosa({ color: o.azulejo, color2: '#e2d9bf', junta: '#9a927a', n: 6, metros: 1.2 }), sombra: false, tinta: false });
  for (const s of [-1, 1]) p.plano({ tam: [F, H], en: [s * W / 2, H / 2, -F / 2], gira: [0, -s * 90, 0], color: '#e8a050', sombra: false, tinta: false });
  p.plano({ tam: [W, F], en: [0, H, -F / 2], gira: [90, 0, 0], color: '#f2d3a0', sombra: false, tinta: false });
  // fogón de hierro al fondo con tres ollas
  p.caja({ tam: [1.6, 0.95, 0.7], en: [0.7, 0, -F + 0.4], color: '#2b2735' });
  p.caja({ tam: [1.7, 0.06, 0.78], en: [0.7, 0.95, -F + 0.4], color: '#14111c' });
  p.caja({ tam: [0.5, 0.35, 0.05], en: [0.7, 0.3, -F + 0.77], emite: '#ff7a2a', fuerza: 2.2, sombra: false });   // boca del fogón
  p.caja({ tam: [0.4, 1.8, 0.4], en: [1.2, 1.0, -F + 0.15], color: '#2b2735' });                                 // tubo
  const ollas = [[0.25, '#c9ced8', 0.2, 0.2], [0.75, '#c0452e', 0.22, 0.26], [1.2, '#b8860b', 0.18, 0.18]];
  for (const [x, c, rr, hh] of ollas) {
    p.cilindro({ radio: rr, alto: hh, en: [x, 1.01, -F + 0.4], color: c, lados: 12 });
    p.cilindro({ radio: rr + 0.02, alto: 0.03, en: [x, 1.01 + hh, -F + 0.4], color: tono(c, 0.8), lados: 12 });
  }
  // estantes con platos y tarros, y cacerolas colgadas de una barra
  for (const y of [1.7, 2.15]) {
    p.caja({ tam: [1.5, 0.06, 0.3], en: [-0.85, y, -F + 0.2], color: '#6a4528' });
    for (let i = 0; i < 6; i++) p.cilindro({ radio: 0.14, alto: 0.05, en: [-1.45 + i * 0.22, y + 0.06, -F + 0.2], color: i % 2 ? '#3d7fd9' : '#fff6e0', lados: 10 });
  }
  p.tubo({ puntos: [[-1.6, 2.3, -F + 0.9], [1.6, 2.3, -F + 0.9]], radio: 0.025, lados: 6, curva: false, color: '#3a2a20' });
  const cac = ['#c9ced8', '#c0452e', '#b8860b', '#c9ced8', '#2e86ab', '#c0452e'];
  cac.forEach((c, i) => {
    const x = -1.35 + i * 0.5;
    p.cilindro({ radio: 0.15 + (i % 2) * 0.03, alto: 0.18, en: [x, 1.85, -F + 0.9], color: c, lados: 12 });
    p.caja({ tam: [0.04, 0.3, 0.04], en: [x, 2.02, -F + 0.9], color: '#3a2a20' });
  });
  // mesa de trabajo con ollas, cuchillos y un cesto
  p.caja({ tam: [1.5, 0.08, 0.7], en: [-0.5, 0.88, -1.15], color: '#c79a66' });
  for (const x of [-1.15, 0.15]) for (const z of [-1.4, -0.9]) p.caja({ tam: [0.06, 0.88, 0.06], en: [x, 0, z], color: '#6a4528', sombra: false });
  p.cilindro({ radio: 0.2, alto: 0.3, en: [-0.9, 0.96, -1.15], color: '#c9ced8', lados: 12 });
  p.cilindro({ radio: 0.17, alto: 0.22, en: [-0.35, 0.96, -1.15], color: '#d6322e', lados: 12 });
  p.cilindro({ radio: 0.12, alto: 0.15, en: [0.05, 0.96, -1.1], color: '#2e8b57', lados: 10 });
  p.esfera({ radio: 0.16, en: [-0.55, 1.2, -1.25], color: '#f2c230' });                                    // cebollas y calabaza
  // humo de las ollas: volutas translúcidas que suben
  const volutas = [];
  for (let i = 0; i < 9; i++) {
    const h = p.parte('v' + i, { en: [0.25 + (i % 3) * 0.45, 1.3, -F + 0.45] });
    h.esfera({ radio: 0.18, color: '#f4f6ff', cristal: 0.45, lados: 12 });
    volutas.push(i);
  }
  p.anima((t, g) => {
    volutas.forEach((i) => {
      const k = ((t * 0.32 + i / 9) % 1), v = g.userData.partes['v' + i];
      v.position.y = 1.3 + k * 1.4;
      v.position.x = 0.25 + (i % 3) * 0.45 + Math.sin(t * 1.3 + i * 2) * 0.12 * k;
      v.scale.setScalar(0.6 + k * 1.3);
      v.visible = k < 0.96;
    });
  });
  if (o.luz) p.luz({ en: [0, 2.4, -1.2], color: '#ffc470', fuerza: o.fuerza, alcance: 8 });
  return p.fin();
});
