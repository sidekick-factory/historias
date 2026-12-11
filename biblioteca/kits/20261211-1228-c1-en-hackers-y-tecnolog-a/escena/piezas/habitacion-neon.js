// Rótulo de neón de pared (espalda en z = 0, origen en su centro, mira a +Z). Texto en tubo luminoso con halo y luz de color opcional.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('habitacion_neon', { mundo: 'comun', desc: 'Rótulo de neón de pared (0,9×0,35 m) con texto brillante y charco de luz de color.',
  op: { texto: 'PLAY', ancho: 0.9, alto: 0.36, color: '#ff3df0', luz: true, fuerza: 1.1, alcance: 4 } }, (o) => {
  const p = new Pieza('habitacion_neon');
  const t = texturaPropia('habitacion-neon-' + o.texto + o.color, null, [512, 205], (g, w, h) => {
    g.fillStyle = '#0c0820'; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle'; let tam = 150; g.font = `900 ${tam}px sans-serif`;
    while (g.measureText(o.texto).width > w - 60 && tam > 20) { tam -= 6; g.font = `900 ${tam}px sans-serif`; }
    g.shadowColor = o.color; g.shadowBlur = 40; g.fillStyle = o.color; g.fillText(o.texto, w / 2, h / 2 + 6);
    g.shadowBlur = 14; g.fillText(o.texto, w / 2, h / 2 + 6);
    g.shadowBlur = 0; g.lineWidth = 6; g.strokeStyle = '#ffffff'; g.strokeText(o.texto, w / 2, h / 2 + 6);
    g.strokeStyle = o.color; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16);
  }, 4);
  p.caja({ tam: [o.ancho + 0.04, o.alto + 0.04, 0.02], en: [0, 0, 0.01], centro: true, color: '#14102c', sombra: false });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.025], textura: t, emite: true, fuerza: 1.8, sombra: false });
  if (o.luz) p.luz({ en: [0, 0, 0.9], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
