// Pieza del plató despacho: Union Jack (bandera del Reino Unido) en un mástil de madera con lanza dorada y peana.
// La tela sale hacia +X en cuatro tramos con pliegues. Mira a +Z. partes.tela (mece sola).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function dibujaJack(g, W, H) {
  const cx = W / 2, cy = H / 2;
  g.fillStyle = '#1b2f7a'; g.fillRect(0, 0, W, H);
  const franja = (x0, y0, x1, y1, grosor, color) => {
    g.strokeStyle = color; g.lineWidth = grosor; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  };
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip();
  // aspas blancas (san Andrés y san Patricio)
  franja(0, 0, W, H, H * 0.22, '#f8f4ea'); franja(W, 0, 0, H, H * 0.22, '#f8f4ea');
  // aspas rojas desplazadas (cada brazo hacia un lado, como en la bandera de verdad)
  const d = H * 0.055, s = Math.SQRT1_2;
  const brazo = (dx, dy, ox, oy) => franja(cx + ox * d, cy + oy * d, cx + dx * W * 2 + ox * d, cy + dy * W * 2 + oy * d, H * 0.07, '#c8202f');
  brazo(-1, -1, -s, s); brazo(1, 1, s, -s);       // arriba-izq y abajo-der
  brazo(1, -1, -s, -s); brazo(-1, 1, s, s);       // arriba-der y abajo-izq
  // cruz de san Jorge con filete blanco
  g.fillStyle = '#f8f4ea'; g.fillRect(0, cy - H * 0.17, W, H * 0.34); g.fillRect(cx - H * 0.17, 0, H * 0.34, H);
  g.fillStyle = '#c8202f'; g.fillRect(0, cy - H * 0.1, W, H * 0.2); g.fillRect(cx - H * 0.1, 0, H * 0.2, H);
  g.restore();
}

function texTramo(i, n) {
  return texturaPropia(`despacho-bandera:${i}:${n}`, null, [256, 256], (g, w, h) => {
    g.save(); g.translate(-i * w, 0);
    dibujaJack(g, w * n, h);
    g.restore();
    g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(i % 2 ? 0 : w - 12, 0, 12, h);
  });
}

registrar('despacho_bandera', {
  mundo: 'comun',
  desc: 'Union Jack del Reino Unido en mástil de madera de 3 m con lanza dorada: la tela (1,2 × 0,6 m, con pliegues) sale hacia +X desde y = alto − 0,1. Mira a +Z.',
  op: { alto: 3.0, ancho: 1.2, alto_tela: 0.6, mece: true },
}, (o) => {
  const p = new Pieza('despacho_bandera');
  p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.12, lados: 12, en: [0, 0, 0], color: '#2a1a12' });
  p.cilindro({ radio: 0.1, radio2: 0.05, alto: 0.1, lados: 10, en: [0, 0.12, 0], color: '#3d2314' });
  p.cilindro({ radio: 0.032, alto: o.alto, lados: 8, en: [0, 0.2, 0], color: '#5a3820' });
  p.cilindro({ radio: 0.05, radio2: 0, alto: 0.2, lados: 8, en: [0, o.alto + 0.2, 0], color: '#e0b030' });
  p.esfera({ radio: 0.045, en: [0, o.alto + 0.2, 0], color: '#e0b030' });
  const tela = p.parte('tela', { en: [0.03, o.alto - 0.05, 0] });
  const n = 4, w = o.ancho / n;
  const ang = [0.14, -0.18, 0.16, -0.14];
  let x = 0, z = 0;
  for (let i = 0; i < n; i++) {
    const a = ang[i];
    tela.plano({ tam: [w, o.alto_tela], en: [x + Math.cos(a) * w / 2, -o.alto_tela / 2 - i * 0.03, z - Math.sin(a) * w / 2], gira: [0, a * 180 / Math.PI, 0], textura: texTramo(i, n), dobleCara: true, sombra: false, tinta: i === 0 });
    x += Math.cos(a) * w; z -= Math.sin(a) * w;
  }
  p.anima((t, g) => { if (o.mece) g.userData.partes.tela.rotation.y = Math.sin(t * 1.1) * 0.035; });
  return p.fin();
});
