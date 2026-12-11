// Pequeñas piezas del plató de póker: tapete, botellas de taberna y humo de tabaco.
import { Pieza, registrar } from '../motor/src/motor.js';
import { texturaPropia } from '../motor/src/pintura.js';

registrar('poker_tapete', { mundo: 'comun', desc: 'Tapete verde redondo con aro dorado para el tablero de una mesa redonda (0,77 m de alto).', op: { radio: 0.88, y: 0.75, color: '#1f7a46' } }, (o) => {
  const p = new Pieza('poker_tapete');
  p.cilindro({ radio: o.radio, alto: 0.02, lados: 28, en: [0, o.y, 0], color: o.color, tinta: false });
  p.cilindro({ radio: o.radio * 0.72, alto: 0.0215, lados: 28, en: [0, o.y, 0], color: '#d9b84a', tinta: false, sombra: false });
  p.cilindro({ radio: o.radio * 0.70, alto: 0.0225, lados: 28, en: [0, o.y, 0], color: o.color, tinta: false, sombra: false });
  return p.fin();
});

registrar('poker_botellas', { mundo: 'comun', desc: 'Fila de n botellas de taberna (ámbar, marrón, azul cobalto, burdeos) de 0,3 m, sobre una balda o barra.', op: { n: 5, sep: 0.15 } }, (o) => {
  const p = new Pieza('poker_botellas');
  const col = ['#c9701c', '#6b3a1c', '#1f4aa8', '#8a1f2e', '#d9a23a', '#3a2a22'];
  for (let i = 0; i < o.n; i++) {
    const x = (i - (o.n - 1) / 2) * o.sep, a = 0.26 + (i % 3) * 0.04;
    p.torno({ perfil: [[0.001, 0], [0.04, 0], [0.042, 0.015], [0.042, a * 0.55], [0.02, a * 0.78], [0.014, a * 0.93], [0.017, a], [0.012, a + 0.012], [0.001, a + 0.012]], lados: 9, en: [x, 0, 0], color: col[i % col.length] });
  }
  return p.fin();
});

registrar('poker_humo', { mundo: 'comun', desc: 'Velos de humo de tabaco translúcidos que se desplazan despacio bajo el techo.', op: { n: 4, ancho: 3.0, y: 2.45 } }, (o) => {
  const p = new Pieza('poker_humo');
  const base = [];
  for (let i = 0; i < o.n; i++) {
    const f = i / (o.n - 1 || 1);
    const en = [(f - 0.5) * o.ancho, o.y - (i % 2) * 0.3, ((i * 0.37) % 1) * 1.6 - 0.6];
    base.push(en);
    const h = p.parte(`velo${i}`, { en });
    h.esfera({ radio: 0.9 + (i % 3) * 0.25, achata: 0.18, en: [0, 0, 0], color: '#cfc4d6', cristal: 0.045, lados: 20 });
  }
  p.anima((t, g) => {
    for (let i = 0; i < o.n; i++) {
      const v = g.userData.partes['velo' + i]; if (!v) continue;
      v.position.set(base[i][0] + Math.sin(t * 0.3 + i * 1.7) * 0.18, base[i][1] + Math.sin(t * 0.21 + i) * 0.04, base[i][2] + Math.cos(t * 0.25 + i * 2.1) * 0.12);
    }
  });
  return p.fin();
});

registrar('poker_vigas', { mundo: 'comun', desc: 'Vigas de madera oscura cruzando el techo de una sala (a lo ancho, en X).', op: { ancho: 6, y: 2.88, zs: [-2.2, -0.6, 1.0, 2.6], color: '#2a170c' } }, (o) => {
  const p = new Pieza('poker_vigas');
  for (const z of o.zs) p.caja({ tam: [o.ancho - 0.04, 0.2, 0.22], en: [0, o.y - 0.0, z], color: o.color });
  return p.fin();
});

function pintar(tipo, g, w, h) {
  if (tipo === 'vapor') {
    const gr = g.createLinearGradient(0, 0, 0, h * 0.7); gr.addColorStop(0, '#6a2a5a'); gr.addColorStop(0.55, '#e8643a'); gr.addColorStop(1, '#ffc15a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff1b8'; g.beginPath(); g.arc(w * 0.74, h * 0.58, 30, 0, 7); g.fill();
    g.fillStyle = '#1f2a5a'; g.fillRect(0, h * 0.68, w, h * 0.32);
    g.fillStyle = '#f0a050'; for (let i = 0; i < 7; i++) g.fillRect(w * 0.55 + i * 14, h * 0.72 + i * 9, 60 - i * 6, 4);
    g.fillStyle = '#2a1620'; g.fillRect(w * 0.14, h * 0.58, w * 0.5, h * 0.12);
    g.fillStyle = '#f3e9d6'; g.fillRect(w * 0.2, h * 0.47, w * 0.34, h * 0.11); g.fillRect(w * 0.27, h * 0.38, w * 0.2, h * 0.09);
    g.fillStyle = '#2a1620'; g.fillRect(w * 0.24, h * 0.25, 12, h * 0.22); g.fillRect(w * 0.44, h * 0.25, 12, h * 0.22);
    g.fillStyle = '#9a9aa8'; g.beginPath(); g.ellipse(w * 0.24 + 6, h * 0.2, 26, 12, 0, 0, 7); g.ellipse(w * 0.44 + 6, h * 0.18, 30, 14, 0, 0, 7); g.fill();
  } else {
    g.fillStyle = '#3a1c14'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1b1a2e'; g.beginPath(); g.ellipse(w / 2, h * 1.05, 96, 100, 0, 0, 7); g.fill();
    g.fillStyle = '#f3efe6'; g.beginPath(); g.moveTo(w / 2 - 30, h * 0.72); g.lineTo(w / 2, h * 0.95); g.lineTo(w / 2 + 30, h * 0.72); g.fill();
    g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(w / 2 - 12, h * 0.78); g.lineTo(w / 2 + 12, h * 0.78); g.lineTo(w / 2, h * 0.9); g.fill();
    g.fillStyle = '#f2c59a'; g.beginPath(); g.ellipse(w / 2, h * 0.42, 58, 66, 0, 0, 7); g.fill();
    g.fillStyle = '#2a1a14'; g.beginPath(); g.ellipse(w / 2, h * 0.26, 62, 32, 0, 3.14, 6.28); g.fill();
    g.fillStyle = '#1c1420'; g.beginPath(); g.ellipse(w / 2 - 22, h * 0.4, 6, 8, 0, 0, 7); g.ellipse(w / 2 + 22, h * 0.4, 6, 8, 0, 0, 7); g.fill();
    g.fillRect(w / 2 - 32, h * 0.52, 64, 8);
  }
}
registrar('poker_cuadro', { mundo: 'comun', desc: 'Cuadro de taberna enmarcado (trasera en z=0, origen en su centro): `tipo` "vapor" (vapor del Misisipi al atardecer) o "retrato" (caballero sobre fondo oscuro).', op: { ancho: 1.0, alto: 0.8, tipo: 'vapor', marco: '#d9a23a' } }, (o) => {
  const p = new Pieza('poker_cuadro');
  const W = o.ancho, H = o.alto, g = 0.07;
  p.caja({ tam: [W + g * 2, H + g * 2, 0.05], en: [0, 0, 0.025], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 0.6, H + g * 0.6, 0.02], en: [0, 0, 0.055], centro: true, color: '#6b4a1c', funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.067], textura: texturaPropia('poker_cuadro:' + o.tipo, null, [320, 256], (c, w, h) => pintar(o.tipo, c, w, h)), funde: true });
  return p.fin();
});
