// Rótulo de neón «CLUB / BROWSER» en dos líneas (3,2 × 1,6 m), con dos luces de color delante (magenta y cian). Espalda en z = 0, base en y = 0.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texNeon(l1, l2) {
  return texturaPropia('disc_neon:' + l1 + '|' + l2, null, [512, 256], (g, w, h) => {
    g.fillStyle = '#12052e'; g.fillRect(0, 0, w, h);
    const tubo = (x, y, ww, hh, c) => { g.save(); g.shadowColor = c; g.shadowBlur = 26; g.strokeStyle = c; g.lineWidth = 11; g.beginPath(); g.roundRect(x, y, ww, hh, 34); g.stroke(); g.restore(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; g.beginPath(); g.roundRect(x, y, ww, hh, 34); g.stroke(); };
    tubo(16, 16, w - 32, h - 32, '#33e8ff');
    const texto = (t, y, tam, c) => {
      g.textAlign = 'center'; g.textBaseline = 'middle';
      let s = tam; g.font = `900 ${s}px Nunito, sans-serif`; while (g.measureText(t).width > w - 90 && s > 20) { s -= 4; g.font = `900 ${s}px Nunito, sans-serif`; }
      g.save(); g.shadowColor = c; g.shadowBlur = 28; g.fillStyle = c; g.fillText(t, w / 2, y); g.restore();
      g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.globalAlpha = 0.85; g.strokeText(t, w / 2, y); g.globalAlpha = 1;
    };
    texto(l1, 92, 100, '#4df0ff'); texto(l2, 180, 112, '#ff4fd8');
  });
}

registrar('discoteca_neon', { mundo: 'actual', desc: 'Rótulo de neón de dos líneas (3,2 × 1,6 m): cartel que emite con resplandor y dos luces de color delante. Espalda en z = 0, base en y = 0.',
  op: { texto1: 'CLUB', texto2: 'BROWSER', ancho: 3.2, alto: 1.6, luz: true, fuerza: 3 } }, (o) => {
  const p = new Pieza('discoteca_neon');
  p.caja({ tam: [o.ancho + 0.2, o.alto + 0.2, 0.14], en: [0, -0.1, 0.07], color: '#0e0824' });
  p.plano({ tam: [o.ancho, o.alto], en: [o.ancho * 0 , o.alto / 2, 0.16], textura: texNeon(o.texto1, o.texto2), emite: true, fuerza: 2.1, sombra: false });
  for (const x of [-1, 1]) p.cilindro({ radio: 0.03, alto: 0.4, lados: 6, en: [x * (o.ancho / 2 - 0.2), -0.2, 0.06], color: '#2b2f45' });
  if (o.luz) {
    p.luz({ en: [-0.9, o.alto * 0.5, 1.5], color: '#ff3fd0', fuerza: o.fuerza, alcance: 13 });
    p.luz({ en: [1.1, o.alto * 0.4, 1.5], color: '#33c8ff', fuerza: o.fuerza * 0.85, alcance: 12 });
  }
  return p.fin();
});
