// Hoja de papel de oficina mecanografiada. De pie (espalda en z = 0, origen en su centro) o `tumbado` sobre una mesa o el suelo.
// `lineas`: el texto, una cadena por renglón; si es una sola o pocas y cortas, salen grandes y legibles.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function tex(lineas, tono, sello, ancho, alto) {
  const k = 'sotano_papel:' + JSON.stringify([lineas, tono, sello, Math.round(ancho * 100), Math.round(alto * 100)]);
  const W = 512, H = Math.round(512 * alto / ancho);
  return texturaPropia(k, null, [W, H], (g, w, h, r) => {
    g.fillStyle = tono; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(120,90,40,0.10)'; g.fillRect(0, h * 0.5 - 2, w, 4);       // doblez
    g.strokeStyle = '#7a1f1a'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
    if (lineas.length) {
      let tam = Math.floor((h * 0.8) / lineas.length), maxW = w - 70;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      const mide = () => { g.font = `900 ${tam}px "Courier New", monospace`; return Math.max(...lineas.map((l) => g.measureText(l).width)); };
      while (mide() > maxW && tam > 12) tam -= 2;
      lineas.forEach((l, i) => { const y = h / 2 + (i - (lineas.length - 1) / 2) * tam * 1.12; g.fillStyle = '#181a2c'; g.fillText(l, w / 2, y); });
    } else {
      g.fillStyle = '#35384e';
      for (let y = 60; y < h - 30; y += 34) { const l = r.entre(w * 0.45, w * 0.82); g.fillRect(40, y, l, 8); }
    }
    if (sello) { g.save(); g.translate(w * 0.8, h * 0.9); g.rotate(-0.22); g.strokeStyle = '#c4261f'; g.lineWidth = 5; g.strokeRect(-60, -18, 120, 36); g.fillStyle = '#c4261f'; g.font = '900 22px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sello, 0, 2); g.restore(); }
  }, 3);
}

registrar('sotano_papel', { mundo: 'comun', desc: 'Hoja de papel con renglones mecanografiados (`lineas`), de pie con la espalda en z = 0 o `tumbado`. Papel crema con marco rojo; `sello` pone un sello.', op: { ancho: 0.34, alto: 0.26, lineas: [], tono: '#f6efd2', sello: '', tumbado: false } }, (o) => {
  const p = new Pieza('sotano_papel');
  const t = tex(o.lineas, o.tono, o.sello, o.ancho, o.alto);
  if (o.tumbado) {
    p.caja({ tam: [o.ancho, 0.004, o.alto], en: [0, 0, 0], color: '#e8dfc0', sombra: false });
    p.plano({ tam: [o.ancho, o.alto], en: [0, 0.0045, 0], suelo: true, textura: t, letrero: true, sombra: false, funde: true });
  } else {
    p.caja({ tam: [o.ancho, o.alto, 0.006], en: [0, 0, 0.003], color: '#e8dfc0', centro: true, sombra: false });
    p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.0065], textura: t, letrero: true, sombra: false, funde: true });
  }
  return p.fin();
});
