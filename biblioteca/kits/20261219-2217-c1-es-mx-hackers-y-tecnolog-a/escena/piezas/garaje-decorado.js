// Piezas de decorado del garaje del radioaficionado (San Francisco, 1981): banco de trabajo, portón seccional,
// tablero de herramientas, panel de tarjetas QSL con mapamundi, y vigas del techo.
import { Pieza, tex, texturaPropia, util, registrar } from '../motor/src/motor.js';

const { azar, tono } = util;
const FUENTE = 'Nunito';

// ---------- banco de trabajo (tablero a 0,78 m) ----------
registrar('garaje_banco', {
  mundo: 'actual',
  desc: 'Banco de trabajo de madera (2,8 × 0,8 m, tablero a 0,78) con balda inferior cargada de cacharros. Mira a +Z.',
  op: { ancho: 2.8, fondo: 0.8, alto: 0.78, color: '#c9803a', patas: '#7a4a24' },
}, (o) => {
  const p = new Pieza('garaje_banco');
  const { ancho: W, fondo: D, alto: H } = o;
  const mad = tex.madera({ color: o.color });
  p.caja({ tam: [W, 0.06, D], en: [0, H - 0.06, 0], textura: mad });
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.08, H - 0.06, D - 0.08], en: [sx * (W / 2 - 0.08), 0, 0], color: o.patas });
    p.caja({ tam: [0.05, 0.12, D - 0.1], en: [sx * (W / 2 - 0.08), 0.5, 0], color: tono(o.patas, 0.9), funde: true });
  }
  p.caja({ tam: [W - 0.2, 0.14, 0.04], en: [0, H - 0.2, -D / 2 + 0.05], color: tono(o.patas, 0.9) });   // travesaño trasero
  p.caja({ tam: [W - 0.16, 0.035, D - 0.12], en: [0, 0.22, 0], textura: mad, tinte: '#d9b890' });         // balda baja
  // cacharros en la balda: caja de piezas, cables, un amplificador viejo
  p.caja({ tam: [0.5, 0.2, 0.34], en: [-0.8, 0.255, 0], color: '#2a8f6f' });
  p.caja({ tam: [0.46, 0.012, 0.3], en: [-0.8, 0.455, 0], color: '#f6c32c' });
  p.caja({ tam: [0.36, 0.14, 0.3], en: [-0.2, 0.255, 0.02], color: '#d62f2f' });
  p.caja({ tam: [0.3, 0.1, 0.01], en: [-0.2, 0.3, 0.18], color: '#f1e1bf', funde: true });
  p.caja({ tam: [0.44, 0.16, 0.32], en: [0.5, 0.255, 0], color: '#3d8fd6' });
  p.caja({ tam: [0.3, 0.08, 0.26], en: [1.0, 0.255, 0], color: '#f08a24' });
  p.tubo({ puntos: [[0.3, 0.26, 0.2], [0.5, 0.25, 0.32], [0.8, 0.26, 0.28], [1.1, 0.26, 0.3]], radio: 0.015, lados: 5, color: '#111118' });
  // sobre el tablero: manchas de soldador, estaño y unos alicates
  p.cilindro({ radio: 0.07, alto: 0.03, lados: 12, en: [-1.15, H, 0.18], color: '#c8cdd8' });
  p.caja({ tam: [0.17, 0.02, 0.05], en: [-0.95, H, 0.22], gira: [0, 24, 0], color: '#d62f2f' });
  p.caja({ tam: [0.05, 0.02, 0.16], en: [-0.75, H, 0.2], gira: [0, -14, 0], color: '#f6c32c' });
  return p.fin();
});

// ---------- portón seccional del garaje ----------
function texPorton(color) {
  return texturaPropia('garaje-porton-' + color, null, [512, 640], (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    const filas = 5, ph = h / filas;
    for (let i = 0; i < filas; i++) {
      const y = i * ph;
      g.fillStyle = 'rgba(0,0,0,0.30)'; g.fillRect(0, y, w, 7);
      g.fillStyle = 'rgba(255,255,255,0.20)'; g.fillRect(0, y + 7, w, 4);
      // dos paneles realzados por sección
      for (const x0 of [26, 276]) {
        g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x0, y + 24, 210, ph - 44);
        g.strokeStyle = 'rgba(0,0,0,0.38)'; g.lineWidth = 5; g.strokeRect(x0, y + 24, 210, ph - 44);
        g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y + ph - 20); g.lineTo(x0, y + 24); g.lineTo(x0 + 210, y + 24); g.stroke();
      }
    }
    // fila de ventanillas en la 2ª sección
    const y = ph * 1 + 34;
    for (let k = 0; k < 4; k++) { g.fillStyle = '#8fd0ff'; g.fillRect(24 + k * 120, y, 100, ph - 66); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(24 + k * 120, y, 100, 14); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 5; g.strokeRect(24 + k * 120, y, 100, ph - 66); }
    // manchas y óxido al pie
    g.fillStyle = 'rgba(120,60,20,0.18)'; g.fillRect(0, h - 40, w, 40);
  });
}
registrar('garaje_porton', {
  mundo: 'actual',
  desc: 'Portón seccional de garaje (ancho × alto) con ventanillas, raíl y muelle; pegado a una pared (trasera en z = 0).',
  op: { ancho: 2.2, alto: 2.4, color: '#f2b83a', marco: '#f7f0dc' },
}, (o) => {
  const p = new Pieza('garaje_porton');
  p.plano({ tam: [o.ancho, o.alto], en: [0, o.alto / 2, 0.02], textura: texPorton(o.color), sombra: false });
  p.caja({ tam: [o.ancho + 0.2, 0.1, 0.1], en: [0, o.alto, 0.05], color: o.marco, funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.1, o.alto, 0.1], en: [s * (o.ancho / 2 + 0.05), 0, 0.05], color: o.marco, funde: true });
  p.caja({ tam: [o.ancho * 0.9, 0.05, 0.05], en: [0, o.alto + 0.18, 0.05], color: '#6a7080' });                     // raíl
  p.cilindro({ radio: 0.12, alto: 0.7, en: [o.ancho / 2 + 0.4, 0.4, 0.2], lados: 10, color: '#7d8396' });          // tubo del muelle / motor
  p.caja({ tam: [0.3, 0.2, 0.2], en: [0, o.alto + 0.25, 0.14], color: '#d62f2f' });                               // motor de apertura
  return p.fin();
});

// ---------- tablero de herramientas ----------
registrar('garaje_tablero', {
  mundo: 'actual',
  desc: 'Tablero perforado con herramientas colgadas y siluetas pintadas; para pared (trasera en z = 0).',
  op: { ancho: 1.8, alto: 1.1, color: '#e0a548' },
}, (o) => {
  const p = new Pieza('garaje_tablero');
  const T = texturaPropia('garaje-tablero', null, [576, 352], (g, w, h, r) => {
    g.fillStyle = o.color; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(70,35,10,0.35)';
    for (let x = 10; x < w; x += 22) for (let y = 10; y < h; y += 22) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
    const sil = (fn, col) => { g.save(); g.shadowColor = 'rgba(40,18,6,0.5)'; g.shadowOffsetX = 8; g.shadowOffsetY = 8; g.fillStyle = col; fn(); g.restore(); };
    // llave inglesa
    sil(() => { g.fillRect(40, 50, 18, 150); g.beginPath(); g.arc(49, 50, 30, 0, 7); g.fill(); }, '#c8cdd8');
    // martillo
    sil(() => { g.fillRect(122, 70, 14, 160); g.fillRect(96, 60, 64, 30); }, '#d62f2f');
    // alicates
    sil(() => { g.save(); g.translate(210, 140); g.rotate(0.1); g.fillRect(-8, -80, 16, 160); g.fillRect(-24, -90, 48, 40); g.restore(); }, '#3d8fd6');
    // destornilladores
    sil(() => { g.fillRect(280, 60, 12, 120); g.fillRect(272, 160, 28, 62); }, '#f6c32c');
    sil(() => { g.fillRect(330, 70, 10, 110); g.fillRect(324, 170, 22, 52); }, '#2a8f6f');
    // sierra
    sil(() => { g.beginPath(); g.moveTo(380, 60); g.lineTo(520, 120); g.lineTo(520, 170); g.lineTo(380, 110); g.fill(); g.fillRect(366, 54, 24, 70); }, '#f1e1bf');
    // rollo de cable y cinta
    sil(() => { g.beginPath(); g.arc(440, 250, 38, 0, 7); g.arc(440, 250, 14, 0, 7, true); g.fill(); }, '#f08a24');
    sil(() => { g.fillRect(90, 260, 150, 20); g.fillRect(90, 290, 110, 16); }, '#8f6a4a');
    sil(() => { g.beginPath(); g.arc(300, 270, 30, 0, 7); g.arc(300, 270, 12, 0, 7, true); g.fill(); }, '#2d3f55');
  });
  p.plano({ tam: [o.ancho, o.alto], en: [0, o.alto / 2, 0.012], textura: T, sombra: false });
  p.caja({ tam: [o.ancho + 0.08, 0.04, 0.05], en: [0, o.alto, 0.02], color: '#6a4a2a', funde: true });
  p.caja({ tam: [o.ancho + 0.08, 0.04, 0.05], en: [0, -0.04, 0.02], color: '#6a4a2a', funde: true });
  return p.fin();
});

// ---------- panel de tarjetas QSL + mapamundi ----------
registrar('garaje_qsl', {
  mundo: 'actual',
  desc: 'Panel de corcho con un mapamundi y decenas de tarjetas QSL de colores clavadas; para pared (trasera en z = 0).',
  op: { ancho: 1.6, alto: 1.0 },
}, (o) => {
  const p = new Pieza('garaje_qsl');
  const T = texturaPropia('garaje-qsl', null, [640, 400], (g, w, h) => {
    const r = azar(5);
    g.fillStyle = '#c98a4a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2a6fb0'; g.fillRect(150, 30, 340, 190);                                     // mapa
    g.fillStyle = '#58b04a';
    for (const [x, y, rx, ry] of [[250, 100, 60, 46], [330, 150, 30, 50], [410, 90, 70, 40], [430, 170, 34, 26], [210, 170, 24, 20]]) { g.beginPath(); g.ellipse(x, y, rx, ry, r.entre(-0.4, 0.4), 0, 7); g.fill(); }
    g.strokeStyle = '#fff3cf'; g.lineWidth = 3; g.strokeRect(150, 30, 340, 190);
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2;
    for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(150, 30 + i * 47); g.lineTo(490, 30 + i * 47); g.stroke(); }
    const cols = ['#fff3cf', '#ffd23f', '#ff7a8a', '#9fe0ff', '#b8f090', '#ffffff', '#ffb36b'];
    const tarjeta = (x, y) => {
      const c = r.elige(cols), a = r.entre(-0.18, 0.18);
      g.save(); g.translate(x, y); g.rotate(a);
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(4, 4, 92, 60);
      g.fillStyle = c; g.fillRect(0, 0, 92, 60);
      g.fillStyle = r.elige(['#d62f2f', '#2a6fb0', '#2a8f6f', '#f08a24']); g.fillRect(8, 8, 36, 22);
      g.fillStyle = 'rgba(0,0,0,0.5)'; for (let k = 0; k < 3; k++) g.fillRect(8, 38 + k * 6, 60 - k * 12, 3);
      g.fillStyle = '#d62f2f'; g.beginPath(); g.arc(8, 4, 5, 0, 7); g.fill();
      g.restore();
    };
    for (let i = 0; i < 6; i++) { tarjeta(10 + i * 100, 240 + r.entre(-4, 6)); tarjeta(14 + i * 100, 316 + r.entre(-6, 4)); }
    for (let i = 0; i < 2; i++) { tarjeta(14, 30 + i * 90); tarjeta(518, 30 + i * 90); }
  });
  p.plano({ tam: [o.ancho, o.alto], en: [0, o.alto / 2, 0.012], textura: T, sombra: false });
  p.caja({ tam: [o.ancho + 0.08, 0.05, 0.05], en: [0, o.alto, 0.02], color: '#6a4a2a', funde: true });
  p.caja({ tam: [o.ancho + 0.08, 0.05, 0.05], en: [0, -0.05, 0.02], color: '#6a4a2a', funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.05, o.alto + 0.05, 0.05], en: [s * (o.ancho / 2 + 0.02), -0.05, 0.02], color: '#6a4a2a', funde: true });
  return p.fin();
});

// ---------- vigas del techo ----------
registrar('garaje_vigas', {
  mundo: 'actual',
  desc: 'Vigas de madera y cables colgando del techo a lo ancho (a lo largo de X). Origen = techo; cuelgan hacia abajo.',
  op: { largo: 8, n: 4, zIni: -2.4, zFin: 2.4, color: '#7a4a24' },
}, (o) => {
  const p = new Pieza('garaje_vigas');
  for (let i = 0; i < o.n; i++) {
    const z = o.zIni + (o.zFin - o.zIni) * (o.n === 1 ? 0 : i / (o.n - 1));
    p.caja({ tam: [o.largo, 0.22, 0.16], en: [0, -0.22, z], color: o.color });
  }
  return p.fin();
});

// ---------- prolongación hacia la cámara: suelo, techo y paredes de z = 0 a z = 5 (origen en el borde delantero de la sala) ----------
registrar('garaje_prolongacion', {
  mundo: 'actual',
  desc: 'Prolonga la sala 5 m hacia la cámara (suelo de tablones, techo y paredes) para que las cámaras bajas y abiertas no vean el exterior.',
  op: { largo: 5, ancho: 8, alto: 3.2 },
}, (o) => {
  const p = new Pieza('garaje_prolongacion', { tinta: 'suelo' });
  const L = o.largo, W = o.ancho, H = o.alto, z = L / 2;
  p.plano({ suelo: true, tam: [W + 0.5, L], en: [0, 0, z], textura: tex.tablones({ color: '#c47a3c' }), sombra: false });
  p.plano({ suelo: true, tam: [W + 0.5, L], en: [0, H, z], gira: [180, 0, 0], textura: tex.madera({ color: '#c58a4a' }), sombra: false });
  p.plano({ tam: [L, H], en: [-W / 2, H / 2, z], gira: [0, 90, 0], color: '#17808f', sombra: false });
  p.plano({ tam: [L, H], en: [W / 2, H / 2, z], gira: [0, -90, 0], color: '#e2972f', sombra: false });
  return p.fin();
});

// ---------- haces de sol del amanecer (rasante por la ventana derecha hacia las cajas) ----------
registrar('garaje_rayos', {
  mundo: 'actual',
  desc: 'Haces de sol naranja desde la ventana derecha hasta las cajas, charcos en el suelo y una luz cálida sobre las cajas. Va OCULTA de reposo: el plano la muestra (piezas.rayos.visible = true).',
  op: { color: '#ffa648', fuerza: 1.5 },
}, (o) => {
  const p = new Pieza('garaje_rayos');
  // sábanas de luz: de la ventana (x = 3.9) hacia las cajas (x = -1.2), descendiendo
  for (const [z, op, h] of [[-1.2, 0.07, 1.7], [-1.9, 0.09, 1.7]]) {
    p.plano({ tam: [5.4, h], en: [1.2, 1.55, z], gira: [0, 0, -9], color: o.color, cristal: op, sombra: false, tinta: false });
  }
  // charcos de luz en el suelo, con forma de hoja de ventana
  for (const [x, z] of [[2.2, -1.8], [-0.1, -1.5]]) {
    p.plano({ suelo: true, tam: [1.9, 2.2], en: [x, 0.02, z], gira: [0, 0, 0], color: '#ffc46a', cristal: 0.22, sombra: false, tinta: false });
  }
  // la luz que baña la cara de las cajas
  p.luz({ en: [-0.4, 1.7, -0.6], color: o.color, fuerza: o.fuerza, alcance: 5.5 });
  p.luz({ en: [-2.6, 2.4, -0.2], color: '#ffd08a', fuerza: o.fuerza * 0.6, alcance: 4.5 });
  return p.fin();
});
