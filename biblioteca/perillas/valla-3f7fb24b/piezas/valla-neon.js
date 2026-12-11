// Letrero luminoso de neón para fachadas y azoteas de la avenida (espalda en z = 0, origen en el centro; mira a +Z).
// Emite siempre, de día y de noche. Opciones: texto, color del neón, fondo, ancho, alto.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

registrar('valla_neon', { mundo: 'actual', desc: 'Letrero de neón: panel oscuro con borde y texto que emiten. Espalda en z = 0; mira a +Z.',
  op: { texto: 'CASINO', color: '#ff3fa4', color2: '#46d8ff', fondo: '#160d2a', ancho: 4, alto: 1.1, fuerza: 1.5 } }, (o) => {
  const p = new Pieza('valla_neon');
  const px = 128, w = Math.round(o.ancho * px), h = Math.round(o.alto * px);
  const vertical = o.alto > o.ancho * 1.6;
  const t = texturaPropia(`valla_neon:${o.texto}|${o.color}|${o.color2}|${o.fondo}|${o.ancho}x${o.alto}`, null, [w, h], (g) => {
    g.fillStyle = o.fondo; g.fillRect(0, 0, w, h);
    g.strokeStyle = o.color2; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
    g.strokeStyle = o.color; g.lineWidth = 3; g.strokeRect(30, 30, w - 60, h - 60);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = o.color;
    if (vertical) {
      const letras = [...o.texto]; const paso = (h - 80) / letras.length;
      g.font = `900 ${Math.min(paso * 0.9, w * 0.7)}px Nunito, sans-serif`;
      letras.forEach((c, i) => g.fillText(c, w / 2, 40 + paso * (i + 0.5)));
    } else {
      let tam = h * 0.56; g.font = `900 ${tam}px Nunito, sans-serif`;
      while (g.measureText(o.texto).width > w - 90 && tam > 10) { tam -= 3; g.font = `900 ${tam}px Nunito, sans-serif`; }
      g.shadowColor = o.color; g.shadowBlur = 18; g.fillText(o.texto, w / 2, h / 2 + tam * 0.04);
    }
  });
  p.caja({ tam: [o.ancho + 0.2, o.alto + 0.2, 0.24], centro: true, en: [0, 0, 0.1], color: '#2b2f3c', tinta: false });
  p.plano({ tam: [o.ancho, o.alto], textura: t, emite: true, fuerza: o.fuerza, sombra: false, en: [0, 0, 0.225] });
  return p.fin();
});
