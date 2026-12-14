// vecino_pared — la pared fina del medio del piso (Ciudad de México, actualidad): un tabique de 15 cm que parte la sala en
// dos. Cara izquierda pintada de azul (con zócalo, enchufe y el agujero del taladro con grietas y polvillo), cara derecha
// con papel naranja de motivos. Se coloca en el eje de la sala (x = 0): ocupa de z = -largo/2 a +largo/2.
// `agujero: [z, y]` es dónde está el agujero en la cara izquierda (x = -0.083).
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

/** Papel pintado naranja con círculos, rombos y puntos (retro); se repite cada 1,1 m. */
export function papelNaranja() {
  return texturaPropia('vecino-papel-naranja', 1.1, 384, (g, w, h) => {
    g.fillStyle = '#ff8a2a'; g.fillRect(0, 0, w, h);
    const dib = (cx, cy) => {
      g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(cx, cy, w * 0.19, 0, 7); g.fill();
      g.fillStyle = '#d8381f'; g.beginPath(); g.arc(cx, cy, w * 0.125, 0, 7); g.fill();
      g.fillStyle = '#ffe9b8'; g.beginPath(); g.arc(cx, cy, w * 0.06, 0, 7); g.fill();
    };
    for (const [cx, cy] of [[0, 0], [w, 0], [0, h], [w, h], [w / 2, h / 2]]) dib(cx, cy);
    g.fillStyle = '#7a2fb8';
    for (const [cx, cy] of [[w / 2, 0], [w / 2, h], [0, h / 2], [w, h / 2]]) {
      g.beginPath(); g.moveTo(cx, cy - w * 0.12); g.lineTo(cx + w * 0.08, cy); g.lineTo(cx, cy + w * 0.12); g.lineTo(cx - w * 0.08, cy); g.closePath(); g.fill();
    }
    g.fillStyle = '#fff3d6';
    for (const [cx, cy] of [[w * 0.25, h * 0.25], [w * 0.75, h * 0.25], [w * 0.25, h * 0.75], [w * 0.75, h * 0.75]]) { g.beginPath(); g.arc(cx, cy, w * 0.025, 0, 7); g.fill(); }
  });
}

registrar('vecino_papel', {
  mundo: 'comun',
  desc: 'Plano de papel naranja de motivos para una pared (trasera en z = 0, origen en el centro de la base). `ancho`, `alto`.',
  op: { ancho: 4.4, alto: 3.2 },
}, (o) => {
  const p = new Pieza('vecino_papel');
  p.plano({ tam: [o.ancho, o.alto], en: [0, o.alto / 2, 0], textura: papelNaranja(), sombra: false, tinta: false });
  return p.fin();
});

registrar('vecino_pared', {
  mundo: 'comun',
  desc: 'Tabique fino (0,15 m) que parte una sala en dos: cara izquierda azul con agujero, grietas, polvillo y enchufe; cara derecha con papel naranja. Centrado en x = 0.',
  op: { largo: 5, alto: 3.2, grosor: 0.15, azul: '#4a82e2', agujero: [0.8, 1.4], polvo: true },
}, (o) => {
  const p = new Pieza('vecino_pared', { tinta: 'edificio' });
  const L = o.largo, H = o.alto, G = o.grosor, xi = -G / 2 - 0.004, xd = G / 2 + 0.004;
  p.caja({ tam: [G, H, L], en: [0, 0, 0], color: '#efe3c8' });
  p.plano({ tam: [L - 0.01, H], en: [xi, H / 2, 0], gira: [0, -90, 0], textura: tex.enlucido({ color: o.azul }), sombra: false, tinta: false });
  p.plano({ tam: [L - 0.01, H], en: [xd, H / 2, 0], gira: [0, 90, 0], textura: papelNaranja(), sombra: false, tinta: false });
  // zócalos blancos en las dos caras
  for (const s of [-1, 1]) p.caja({ tam: [0.016, 0.14, L - 0.01], en: [s * (G / 2 + 0.008), 0, 0], color: '#f6efe2', funde: true });
  // enchufe donde se conecta el taladro
  p.caja({ tam: [0.012, 0.09, 0.09], en: [xi - 0.004, 0.3, 1.5], color: '#f1efe8' });
  // el agujero del taladro: halo de yeso, boca oscura y grietas
  const [az, ay] = o.agujero, xf = xi - 0.003;
  p.cilindro({ radio: 0.13, alto: 0.008, lados: 14, centro: true, gira: [0, 0, 90], en: [xf, ay, az], color: '#f4ecdc', sombra: false });
  p.cilindro({ radio: 0.05, alto: 0.014, lados: 12, centro: true, gira: [0, 0, 90], en: [xf - 0.004, ay, az], color: '#17121c', sombra: false });
  for (const [ang, l] of [[20, 0.2], [75, 0.14], [135, 0.2], [200, 0.16], [250, 0.24], [310, 0.13]]) {
    const r = (ang * Math.PI) / 180, d = l / 2 + 0.05;
    p.caja({ tam: [0.006, l, 0.012], centro: true, gira: [ang, 0, 0], en: [xf - 0.002, ay + Math.cos(r) * d, az + Math.sin(r) * d], color: '#1b1620', sombra: false });
  }
  // polvillo: montón en el suelo, cascotes y una cortina de yeso sobre la pared
  if (o.polvo) {
    p.cilindro({ radio: 0.3, radio2: 0.02, alto: 0.09, lados: 10, en: [-0.3, 0.012, az + 0.02], color: '#f3ecdd' });
    p.cilindro({ radio: 0.17, radio2: 0.02, alto: 0.06, lados: 9, en: [-0.5, 0.012, az + 0.24], color: '#e9e0cc' });
    for (const [dx, dz, r] of [[-0.13, -0.2, 0.025], [-0.42, 0.0, 0.03], [-0.62, -0.1, 0.02], [-0.25, 0.3, 0.02]]) p.esfera({ radio: r, lados: 6, en: [dx, 0.03, az + dz], color: '#e3dac6', plana: true });
  }
  return p.fin();
});
