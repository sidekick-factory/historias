// Techo de la tienda: placas de falso techo crema (cara que no recibe luz, para que no quede oscuro) con dos tubos fluorescentes.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('tienda_techo', {
  mundo: 'actual',
  desc: 'Techo plano de placas crema (7,5 × 5,5 m, centrado en x/z) a la altura `alto` (3 m), con dos tubos fluorescentes que emiten. Mira hacia abajo; no arroja sombra.',
  op: { ancho: 7.5, fondo: 5.5, alto: 3.0, color: '#f6dfa6' },
}, (o) => {
  const p = new Pieza('tienda_techo');
  const t = texturaPropia('tienda-techo-' + o.color, 1.2, 256, (g, w, h, r) => {
    g.fillStyle = o.color; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 400; i++) { g.fillStyle = r() < 0.5 ? 'rgba(160,110,50,0.10)' : 'rgba(255,255,255,0.12)'; g.fillRect(r() * w, r() * h, 3 + r() * 6, 2); }
    g.strokeStyle = '#a9743a'; g.lineWidth = 6;
    for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(i * w / 2, 0); g.lineTo(i * w / 2, h); g.moveTo(0, i * h / 2); g.lineTo(w, i * h / 2); g.stroke(); }
  }, 1);
  p.plano({ suelo: true, tam: [o.ancho, o.fondo], en: [0, o.alto, 0], gira: [180, 0, 0], textura: t, letrero: true, sombra: false });
  for (const x of [-1.5, 1.5]) p.caja({ tam: [1.3, 0.04, 0.3], en: [x, o.alto - 0.04, -0.2], color: '#ffffff', emite: '#fffbe6', fuerza: 1.1, tinta: false, sombra: false });
  return p.fin();
});
