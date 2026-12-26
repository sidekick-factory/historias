// Caballete de pintor de rótulos: tablero inclinado con un costal de arpillera tendido y encima la plantilla
// (cartón aceitado con las letras recortadas: MERCHANTS NATIONAL BANK, a través de las que pasa la pintura negra);
// una repisa con brochas y un bote. Mira a +Z; el origen es el centro de la base (1,75 m de alto, 1,0 m de ancho).
import { Pieza, texturaPropia, tex, registrar } from '../motor/src/motor.js';

function texTablero() {
  return texturaPropia('trastienda-tablero-plantilla', null, [512, 400], (g, w, h, r) => {
    // arpillera
    g.fillStyle = '#d9b678'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(70,40,10,0.18)'; g.lineWidth = 1;
    for (let i = 0; i < w; i += 7) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); }
    for (let i = 0; i < h; i += 7) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
    // plantilla de cartón con las letras recortadas (se ve el negro de la pintura debajo)
    g.fillStyle = '#e9c658'; g.fillRect(34, 40, w - 68, h - 80);
    g.strokeStyle = '#8a6a1c'; g.lineWidth = 5; g.strokeRect(34, 40, w - 68, h - 80);
    g.fillStyle = 'rgba(120,80,10,0.18)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.ellipse(40 + r() * (w - 80), 46 + r() * (h - 92), r.entre(6, 18), r.entre(4, 10), r() * 3, 0, 7); g.fill(); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#15100d'; g.strokeStyle = '#15100d'; g.lineWidth = 3;
    [['MERCHANTS', 66, 0.28], ['NATIONAL', 70, 0.5], ['BANK', 96, 0.74]].forEach(([l, t, fy]) => {
      g.font = `900 ${t}px Nunito, sans-serif`;
      while (g.measureText(l).width > w - 120 && t > 20) { t -= 2; g.font = `900 ${t}px Nunito, sans-serif`; }
      g.fillText(l, w / 2, h * fy); g.strokeText(l, w / 2, h * fy);
    });
    // puentecitos de la plantilla (las letras abiertas tienen "islas")
    g.fillStyle = '#e9c658'; for (let i = 0; i < 26; i++) g.fillRect(60 + r() * (w - 120), h * 0.16 + r() * h * 0.64, 3, 14);
  });
}

registrar('trastienda_caballete', {
  mundo: 'dinero',
  desc: 'Caballete de rotulista con un costal tendido y la plantilla MERCHANTS NATIONAL BANK encima; repisa con brochas y un bote de pintura.',
  op: { color: '#a56c3a' },
}, (o) => {
  const p = new Pieza('trastienda_caballete');
  const madera = tex.madera({ color: o.color });
  // patas: dos delanteras abiertas y una trasera
  for (const sx of [-0.42, 0.42]) p.caja({ tam: [0.07, 1.62, 0.06], en: [sx, 0, 0.12], gira: [-6, 0, sx > 0 ? -3 : 3], textura: madera });
  p.caja({ tam: [0.07, 1.6, 0.06], en: [0, 0, -0.42], gira: [14, 0, 0], textura: madera });
  // travesaño trasero y repisa
  p.caja({ tam: [0.92, 0.05, 0.05], en: [0, 0.55, 0.1], textura: madera });
  p.caja({ tam: [1.0, 0.04, 0.2], en: [0, 0.7, 0.2], color: '#8a5a34' });
  // tablero inclinado con el costal y la plantilla (cara que no recibe luz: se lee)
  p.caja({ tam: [1.08, 0.82, 0.04], en: [0, 0.95, 0.07], gira: [-8, 0, 0], color: '#7a4a2a' });
  p.plano({ tam: [1.0, 0.78], en: [0, 1.356, 0.042], gira: [-8, 0, 0], textura: texTablero(), letrero: true, sombra: false, tinta: false });
  // pestaña superior
  p.caja({ tam: [1.1, 0.05, 0.1], en: [0, 1.76, 0.0], color: '#7a4a2a' });
  return p.fin();
});
