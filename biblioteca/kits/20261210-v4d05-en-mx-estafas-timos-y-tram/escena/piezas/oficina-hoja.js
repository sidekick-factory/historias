// Hoja de reporte con sello RECHAZADO (plano 23). Mira a +Z; ponla inclinada sobre la mesa (gira: [-50, giro, 0]).
// partes.papel y partes.sello: el plano puede enseñar primero el papel y luego estampar el sello.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const papel = (n, titulo) => texturaPropia('oficina_hoja_papel_' + n + titulo, null, [400, 560], (g, w, h) => {
  g.fillStyle = '#fbfaf3'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1877f2'; g.fillRect(0, 0, w, 64);
  g.fillStyle = '#ffffff'; g.font = '900 34px sans-serif'; g.textBaseline = 'middle'; g.fillText(titulo, 24, 34);
  g.fillStyle = '#2a2f45'; g.fillRect(24, 96, 220, 16);
  g.fillStyle = '#9aa3b8';
  for (let i = 0; i < 12; i++) g.fillRect(24, 140 + i * 24, i % 4 === 3 ? 200 : 340, 10);
  g.fillStyle = '#c4cad8'; g.fillRect(24, 440, 150, 8); g.fillRect(24, 470, 110, 8);
});

const sello = () => texturaPropia('oficina_hoja_sello', null, [512, 192], (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.strokeStyle = '#d9182b'; g.lineWidth = 12; g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 18); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.roundRect(26, 26, w - 52, h - 52, 10); g.stroke();
  g.fillStyle = '#d9182b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 78px sans-serif'; g.fillText('RECHAZADO', w / 2, h / 2 + 4);
});

registrar('oficina_hoja', {
  mundo: 'comun',
  desc: 'Hoja de reporte (0,5 × 0,7 m) con sello RECHAZADO. partes.papel y partes.sello. Mira a +Z.',
  op: { ancho: 0.5, alto: 0.7, titulo: 'REPORTE', n: 1, sello: true },
}, (o) => {
  const p = new Pieza('oficina_hoja');
  const a = p.parte('papel', { en: [0, 0, 0] });
  a.caja({ tam: [o.ancho + 0.01, o.alto + 0.01, 0.006], en: [0, o.alto / 2, 0], centro: true, color: '#dcdccc', sombra: false });
  a.plano({ tam: [o.ancho, o.alto], en: [0, o.alto / 2, 0.005], textura: papel(o.n, o.titulo), letrero: true, sombra: false });
  if (o.sello) {
    const s = p.parte('sello', { en: [0, 0, 0] });
    s.plano({ tam: [o.ancho * 0.92, o.ancho * 0.92 * 192 / 512], en: [0, o.alto * 0.42, 0.012], gira: [0, 0, 14], textura: sello(), letrero: true, sombra: false });
  }
  return p.fin();
});
