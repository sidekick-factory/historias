// muro_pared: un muro de ladrillo pintado que hace de «muro» de red social. Origen en el centro de la base del muro;
// la cara de delante queda 8 cm por delante del origen (z = +0,08), y las notas pegadas 1 cm más. Mira a +Z.
// Lleva franja superior, insignia, notas de colores pegadas (pintadas con alfa: la tinta las dibuja) y zócalo.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { azar, tono, rgba } = util;
const TINTAS = ['#1b1630', '#26307a', '#7a1f3a'];
const PALABRAS = ['hola', 'jaja', 'hey!', 'wow', 'like', ':)', 'oye', '!!', 'buu', 'sup', 'xD', 'ola'];

function corazon(g, cx, cy, s) {
  g.beginPath();
  g.moveTo(cx, cy + s * 0.9);
  g.bezierCurveTo(cx - s * 1.5, cy - s * 0.1, cx - s * 0.6, cy - s * 1.1, cx, cy - s * 0.35);
  g.bezierCurveTo(cx + s * 0.6, cy - s * 1.1, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.9);
  g.closePath();
}

registrar('muro_pared', {
  mundo: 'comun',
  desc: 'Muro de ladrillo pintado con franja, insignia y notas pegadas (7 x 3,6 m por defecto). Cara a +Z.',
  op: {
    ancho: 7, alto: 3.6, color: '#2f6fd8', junta: '#1b469a', franja: '#ffffff', franjaAlto: 0.7, insignia: 'f',
    colorInsignia: '#2f6fd8', rotulo: 'MURO', colorRotulo: '#1b469a', notas: 0.8, semilla: 1,
    paleta: ['#ff9ec7', '#c9a6ff', '#8ff0c2', '#9fe3ff', '#ffffff', '#ffd6e8', '#e9ffa8'],
    libre: [], letraGrande: true, remate: '#e9e6f2', zocalo: '#6d7390',
  },
}, (o) => {
  const W = o.ancho, H = o.alto, G = 0.4, F = 0.08;      // F: cuánto asoma la cara por delante del origen
  const p = new Pieza('muro_pared', { tinta: 'edificio' });
  p.caja({ tam: [W, H, G], en: [0, 0, F - G / 2], textura: tex.ladrillo({ color: o.color, junta: o.junta, metros: 1.6, semilla: 2 }) });
  p.caja({ tam: [W + 0.16, 0.14, G + 0.14], en: [0, H, F - G / 2], color: o.remate });          // albardilla
  p.caja({ tam: [W + 0.06, 0.26, G + 0.06], en: [0, 0, F - G / 2], color: o.zocalo });          // zócalo

  // La capa de delante: franja, insignia, letra grande y notas, pintadas con alfa sobre un lienzo de 140 px/m.
  const PX = 140, cw = Math.round(W * PX), ch = Math.round(H * PX);
  const clave = 'muro_pared:' + JSON.stringify({ ...o, libre: JSON.stringify(o.libre) });
  const textura = texturaPropia(clave, null, [cw, ch], (g) => {
    g.clearRect(0, 0, cw, ch);
    const r = azar(o.semilla * 31 + 7);
    const X = (x) => (x + W / 2) * PX, Y = (y) => (H - y) * PX;       // metros del muro → píxeles
    // franja superior
    const fa = o.franjaAlto;
    g.fillStyle = o.franja; g.fillRect(0, Y(H), cw, fa * PX);
    g.fillStyle = tono(o.franja, 0.82); g.fillRect(0, Y(H - fa) - 5, cw, 5);
    // insignia (cuadrado redondeado con la letra o el corazón) y rótulo
    const ins = fa * 0.78 * PX, ix = 0.35 * PX, iy = (fa * PX - ins) / 2;
    g.fillStyle = o.colorInsignia; g.beginPath(); g.roundRect(ix, iy, ins, ins, ins * 0.22); g.fill();
    g.fillStyle = '#ffffff';
    if (o.insignia === 'corazon') { corazon(g, ix + ins / 2, iy + ins / 2, ins * 0.26); g.fill(); }
    else {
      g.font = `900 ${ins * 1.15}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.fillText(o.insignia, ix + ins * 0.62, iy + ins * 1.02);
    }
    if (o.rotulo) {
      g.fillStyle = o.colorRotulo; g.font = `900 ${fa * PX * 0.52}px Nunito, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText(o.rotulo, ix + ins + 0.25 * PX, fa * PX * 0.54);
    }
    // letra grande pintada en el ladrillo (a la izquierda)
    const zonas = [...o.libre];
    if (o.letraGrande) {
      const lh = (H - fa) * 0.62, lx = -W / 2 + W * 0.17, ly = 0.45;
      g.fillStyle = 'rgba(255,255,255,0.93)'; g.font = `900 ${lh * PX * 1.18}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      if (o.insignia === 'corazon') { corazon(g, X(lx), Y(ly + lh * 0.5), lh * PX * 0.3); g.fill(); }
      else g.fillText(o.insignia, X(lx) + lh * PX * 0.1, Y(ly));
      zonas.push([lx - lh * 0.32, ly, lx + lh * 0.38, ly + lh]);
    }
    // notas: una por casilla de una rejilla, con su azar
    const cols = Math.max(3, Math.round(W / 0.55)), filas = Math.max(2, Math.round((H - fa - 0.5) / 0.58));
    const cx = W / cols, cy = (H - fa - 0.45) / filas;
    for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
      if (r() > o.notas) continue;
      const nw = r.entre(0.34, 0.5), nh = nw * r.entre(0.85, 1.05);
      const x = -W / 2 + (i + 0.5) * cx + r.entre(-0.07, 0.07), y = 0.38 + (j + 0.5) * cy + r.entre(-0.06, 0.06);
      if (zonas.some(([a, b, c, d]) => x + nw / 2 > a && x - nw / 2 < c && y + nh / 2 > b && y - nh / 2 < d)) continue;
      const col = r.elige(o.paleta), tinta = r.elige(TINTAS);
      g.save(); g.translate(X(x), Y(y)); g.rotate(r.entre(-0.14, 0.14));
      const w = nw * PX, h = nh * PX;
      g.fillStyle = 'rgba(10,20,60,0.28)'; g.fillRect(-w / 2 + 4, -h / 2 + 5, w, h);      // sombrita
      g.fillStyle = col; g.fillRect(-w / 2, -h / 2, w, h);
      g.fillStyle = rgba('#000000', 0.07); g.fillRect(-w / 2, h / 2 - h * 0.14, w, h * 0.14);
      g.fillStyle = 'rgba(244,239,224,0.9)'; g.fillRect(-w * 0.17, -h / 2 - 3, w * 0.34, 9);     // cinta
      g.strokeStyle = tinta; g.fillStyle = tinta; g.lineCap = 'round'; g.lineWidth = Math.max(2, h * 0.045);
      if (r() < 0.45) {
        g.font = `900 ${h * 0.34}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(r.elige(PALABRAS), 0, -h * 0.12);
        g.beginPath(); g.moveTo(-w * 0.34, h * 0.2); g.lineTo(w * 0.3, h * 0.2 + r.entre(-3, 3)); g.stroke();
        g.beginPath(); g.moveTo(-w * 0.3, h * 0.34); g.lineTo(w * 0.12, h * 0.34); g.stroke();
      } else {
        const nl = r.entero(3, 4);
        for (let l = 0; l < nl; l++) {
          const yy = -h * 0.3 + l * (h * 0.6 / (nl - 1)), len = w * r.entre(0.45, 0.8) / 2;
          g.beginPath(); g.moveTo(-len, yy);
          for (let k = 1; k <= 6; k++) g.lineTo(-len + (2 * len * k) / 6, yy + (k % 2 ? -1 : 1) * r.entre(1, 6));
          g.stroke();
        }
      }
      g.restore();
    }
  });
  p.plano({ tam: [W, H], en: [0, H / 2, F + 0.01], textura, letrero: true, alfa: 0.5, sombra: false });
  return p.fin();
});
