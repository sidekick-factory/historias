// Pieza de roma: la nota «25 DIC» que el obispo escribe sobre el calendario (cédula de papiro con el texto a tinta y un círculo rojo).
// Trasera en z = 0, `en` = centro. Oculta de entrada (`oculta: true`): el plano que la usa la muestra con piezas.nota25.visible = true.
// partes: texto (los trazos; escala 0 → 1 para «escribirlos»), circulo (el aro rojo; escala 0 → 1 con golpe de sello).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const papel = (o) => texturaPropia('roma_nota:papel:' + o.k, null, [512, 320], (g, w, h) => {
  g.fillStyle = '#d9b46a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fbf0cf'; g.fillRect(14, 14, w - 28, h - 28);
  g.fillStyle = 'rgba(190,140,60,0.18)'; g.fillRect(14, h - 70, w - 28, 56);
});
const tinta = (o) => texturaPropia('roma_nota:tinta:' + o.texto, null, [512, 320], (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 150px Nunito, sans-serif';
  g.fillStyle = '#2b1608'; g.save(); g.translate(w / 2, h / 2 + 6); g.rotate(-0.04); g.fillText(o.texto, 0, 0); g.restore();
});
const aro = texturaPropia('roma_nota:aro', null, [512, 320], (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.strokeStyle = '#d81f1f'; g.lineWidth = 20; g.lineCap = 'round';
  g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.45, h * 0.42, -0.07, 0.35, 0.35 + 6.5); g.stroke();
});

registrar('roma_nota', { mundo: 'comun', desc: 'Cédula de papiro con «25 DIC» a tinta y aro rojo para pegar sobre el calendario (trasera en z = 0). Oculta de entrada. partes.texto, partes.circulo.',
  op: { ancho: 1.0, texto: 'DEC 25', oculta: true } }, (o) => {
  const p = new Pieza('roma_nota');
  const w = o.ancho, h = w * 0.625;
  p.plano({ tam: [w, h], en: [0, 0, 0.004], textura: papel({ k: 1 }), sombra: false, funde: true });
  const t = p.parte('texto', { en: [0, 0, 0.012] });
  t.plano({ tam: [w, h], textura: tinta({ texto: o.texto }), alfa: 0.5, sombra: false, funde: true });
  const c = p.parte('circulo', { en: [0, 0, 0.02] });
  c.plano({ tam: [w * 1.12, h * 1.12], textura: aro, alfa: 0.5, sombra: false, funde: true });
  const g = p.fin();
  if (o.oculta) g.visible = false;
  return g;
});
