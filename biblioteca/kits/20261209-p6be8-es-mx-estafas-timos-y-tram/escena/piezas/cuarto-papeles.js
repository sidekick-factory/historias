// Pila de formularios falsos con sellos rojos (0,62 × 0,46 m de planta, 0,3 m de alto a escala 1). Se apoya en y = 0.
// Para que crezca, escala la pieza en Y (scale.y = 4 → 1,2 m): la hoja de arriba (con su sello) sigue arriba.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function hoja(g, w, h, r, sello) {
  g.fillStyle = '#fbf7ea'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2456c8'; g.fillRect(0, 0, w, h * 0.12);
  g.fillStyle = '#ffffff'; g.font = `900 ${h * 0.08}px Nunito, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText('FORM 419-B', w * 0.05, h * 0.06);
  g.strokeStyle = '#8a90a8'; g.lineWidth = 4;
  for (let i = 0; i < 7; i++) { const y = h * (0.22 + i * 0.1); g.beginPath(); g.moveTo(w * 0.07, y); g.lineTo(w * (0.55 + r() * 0.38), y); g.stroke(); }
  if (sello) {
    g.save(); g.translate(w * 0.66, h * 0.62); g.rotate(-0.3);
    g.strokeStyle = '#e0262b'; g.fillStyle = 'rgba(224,38,43,0.12)'; g.lineWidth = 12;
    g.beginPath(); g.arc(0, 0, h * 0.22, 0, 7); g.fill(); g.stroke();
    g.lineWidth = 5; g.beginPath(); g.arc(0, 0, h * 0.17, 0, 7); g.stroke();
    g.fillStyle = '#e0262b'; g.font = `900 ${h * 0.085}px Nunito, sans-serif`; g.textAlign = 'center';
    g.fillText('OFFICIAL', 0, -h * 0.03); g.fillText('ROYAL', 0, h * 0.06);
    g.restore();
  }
}

registrar('cuarto-papeles', {
  mundo: 'comun',
  desc: 'Pila de formularios falsos con sello rojo (0,3 m; escálala en Y para que crezca).',
  op: { alto: 0.3, semilla: 3 },
}, (o) => {
  const p = new Pieza('cuarto-papeles');
  const tSello = texturaPropia('cuarto-papeles-sello', null, [512, 384], (g, w, h, r) => hoja(g, w, h, r, true), 7);
  const n = 9, e = o.alto / n;
  const cols = ['#fbf7ea', '#f1ead2', '#ffffff', '#e8f0ff', '#fbf7ea', '#ffe9e0'];
  let s = o.semilla;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < n; i++) {
    const dx = (r() - 0.5) * 0.06, dz = (r() - 0.5) * 0.05, gy = (r() - 0.5) * 10;
    p.caja({ tam: [0.6, e * 0.96, 0.44], en: [dx, i * e, dz], gira: [0, gy, 0], color: cols[i % cols.length] });
    // pestaña roja que asoma de algunas capas
    if (i % 3 === 1) p.caja({ tam: [0.08, e * 0.5, 0.06], en: [0.22 + dx, i * e + e * 0.2, 0.22 + dz], gira: [0, gy, 0], color: '#e0262b', funde: true });
  }
  // hoja de arriba con su sello (mira arriba, legible desde la cámara)
  p.plano({ tam: [0.6, 0.44], suelo: true, en: [0, o.alto + 0.004, 0], textura: tSello, gira: [0, -6, 0], sombra: false });
  return p.fin();
});
