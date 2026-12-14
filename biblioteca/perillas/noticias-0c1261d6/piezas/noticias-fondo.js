// Decorado de fondo de un informativo (3,6 m de alto): paneles de violeta y azul con filos de neón, un anillo luminoso
// y una banda de globo/mapa estilizada. Va pegado a la pared del fondo (espalda en z = 0); el origen es el centro de la base.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('noticias_fondo', { mundo: 'comun', desc: 'Decorado de telediario: paneles azules y violetas con neón cian/magenta y un anillo luminoso (8 m de ancho).', op: { ancho: 8, alto: 3.6, azul: '#1d2fd0', violeta: '#6a2fc4', cian: '#27e0ff', magenta: '#ff2fa8' } }, (o) => {
  const p = new Pieza('noticias_fondo');
  const W = o.ancho, H = o.alto;
  const mundo = texturaPropia('noticias_mundo', null, [512, 256], (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3d1fa0'); g.addColorStop(1, '#17206e');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(120,230,255,0.55)'; c.lineWidth = 2;
    for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(w * i / 8, 0); c.lineTo(w * i / 8, h); c.stroke(); }
    for (let j = 1; j < 5; j++) { c.beginPath(); c.moveTo(0, h * j / 5); c.lineTo(w, h * j / 5); c.stroke(); }
    c.fillStyle = 'rgba(120,230,255,0.4)';
    for (const [x, y, r] of [[0.2, 0.4, 0.09], [0.32, 0.3, 0.06], [0.5, 0.45, 0.11], [0.7, 0.35, 0.08], [0.82, 0.55, 0.07], [0.62, 0.7, 0.05], [0.12, 0.7, 0.05]]) { c.beginPath(); c.ellipse(w * x, h * y, w * r, h * r * 1.4, 0, 0, 7); c.fill(); }
  }, 11);
  // zócalo oscuro corrido
  p.caja({ tam: [W, 0.5, 0.12], en: [0, 0, 0.06], color: '#12163f' });
  // paneles verticales alternados azul / violeta, con distinta profundidad
  const n = 7, ancho = W / n;
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + ancho * (i + 0.5), par = i % 2 === 0;
    const alto = H - (par ? 0 : 0.35);
    p.caja({ tam: [ancho - 0.06, alto, par ? 0.14 : 0.07], en: [x, 0.5, par ? 0.07 : 0.035], color: par ? o.azul : o.violeta });
    p.caja({ tam: [0.05, alto - 0.2, 0.03], en: [x - (ancho - 0.06) / 2 + 0.04, 0.6, (par ? 0.14 : 0.07) + 0.01], color: par ? o.cian : o.magenta, emite: par ? o.cian : o.magenta, fuerza: 1.9, sombra: false, tinta: false });
  }
  // franja central de mundo (detrás del televisor), un anillo y una cinta luminosa
  p.plano({ tam: [W * 0.9, 0.55], en: [0, H * 0.5 + 0.3, 0.16], textura: mundo, emite: true, fuerza: 1.2 });
  p.cilindro({ radio: 1.95, radio2: 1.95, alto: 0.05, lados: 28, centro: true, en: [0, 1.85, 0.2], gira: [90, 0, 0], color: '#27e0ff', emite: '#27e0ff', fuerza: 1.5, sombra: false, tinta: false, arco: 360 });
  p.cilindro({ radio: 1.9, alto: 0.06, lados: 28, centro: true, en: [0, 1.85, 0.215], gira: [90, 0, 0], color: '#2a1d96', sombra: false, tinta: false });
  p.caja({ tam: [W, 0.05, 0.05], en: [0, 0.52, 0.17], color: '#ff2fa8', emite: '#ff2fa8', fuerza: 1.8, sombra: false, tinta: false });
  return p.fin();
});
