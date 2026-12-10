// `centralita_pantallafin`: pantalla grande de pared (2,8 × 1,25 m, espalda en z = 0, origen en su centro) con «CALL ENDED».
// `centralita_telefono`: teléfono de sobremesa de atrezo (0,6 m de ancho, apoyado en y = 0) con un rótulo verde «ON» encendido
// (partes.on; `luz` da su charco verde). Los dos se leen a distancia.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texFin(texto) {
  return texturaPropia('centralita-fin-' + texto, null, [1120, 500], (g, w, h) => {
    const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2a0b12'); f.addColorStop(1, '#14040a');
    g.fillStyle = f; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,80,60,0.12)'; g.lineWidth = 2;
    for (let y = 0; y < h; y += 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 138px Nunito, sans-serif';
    g.save(); g.shadowColor = '#ff3b2e'; g.shadowBlur = 40; g.fillStyle = '#ff5a3c'; g.fillText(texto, w / 2, h * 0.46); g.restore();
    g.fillStyle = '#ffd1c4'; g.fillText(texto, w / 2, h * 0.455);
    g.fillStyle = '#ff9d8a'; g.font = '800 44px Nunito, sans-serif'; g.fillText('TRUNK 4A  ·  00:00:00', w / 2, h * 0.86);
    g.strokeStyle = '#ff5a3c'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
  });
}
function texOn() {
  return texturaPropia('centralita-on', null, [320, 160], (g, w, h) => {
    g.fillStyle = '#052a14'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#15d46a'; g.fillRect(10, 10, w - 20, h - 20);
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(10, 10, w - 20, (h - 20) * 0.4);
    g.font = '900 120px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#04361a'; g.fillText('ON', w / 2 + 3, h / 2 + 8); g.fillStyle = '#ffffff'; g.fillText('ON', w / 2, h / 2 + 4);
  });
}

registrar('centralita_pantallafin', { mundo: 'actual', desc: 'Pantalla grande de pared (2,8 × 1,25 m, espalda en z = 0, origen en el centro) con el texto «CALL ENDED» en rojo.', op: { texto: 'CALL ENDED', luz: true } }, (o) => {
  const p = new Pieza('centralita_pantallafin');
  p.caja({ tam: [2.98, 1.43, 0.12], en: [0, 0, 0.06], centro: true, color: '#1c1e27' });
  p.plano({ en: [0, 0, 0.125], tam: [2.8, 1.25], textura: texFin(o.texto), emite: true, fuerza: 1.6 });
  if (o.luz) p.luz({ en: [0, -0.2, 1.8], color: '#ff6a4a', fuerza: 1.5, alcance: 6 });
  return p.fin();
});

registrar('centralita_telefono', { mundo: 'actual', desc: 'Teléfono de sobremesa grande (0,6 m) con rótulo verde «ON» encendido y su charco de luz (partes.on). Frente a +Z; base en y = 0.', op: { color: '#d6283a', luz: true } }, (o) => {
  const p = new Pieza('centralita_telefono');
  p.caja({ tam: [0.62, 0.14, 0.44], color: '#1c1e27' });
  p.caja({ tam: [0.56, 0.1, 0.36], en: [0, 0.14, 0.0], color: o.color });
  p.cilindro({ radio: 0.12, alto: 0.03, gira: [-25, 0, 0], en: [0, 0.27, 0.06], color: '#f2f4fa', lados: 20 });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; p.cilindro({ radio: 0.016, alto: 0.02, gira: [-25, 0, 0], en: [Math.cos(a) * 0.075, 0.28 + Math.sin(a) * 0.065 * 0.9, 0.065 + Math.sin(a) * 0.03], color: '#2a2d3a', lados: 8 }); }
  // auricular sobre la horquilla
  p.caja({ tam: [0.52, 0.07, 0.1], en: [0, 0.36, -0.1], color: '#1c1e27' });
  for (const s of [-1, 1]) p.caja({ tam: [0.14, 0.11, 0.12], en: [s * 0.26, 0.33, -0.1], color: '#1c1e27' });
  // rótulo ON
  p.caja({ tam: [0.04, 0.3, 0.04], en: [0, 0.14, -0.2], color: '#8d96a6' });
  p.caja({ tam: [0.56, 0.3, 0.05], en: [0, 0.44, -0.2], color: '#052a14' });
  const on = p.parte('on', { en: [0, 0.59, -0.168] });
  on.plano({ tam: [0.5, 0.25], textura: texOn(), emite: true, fuerza: 1.8 });
  if (o.luz) on.luz({ en: [0, 0.1, 1.0], color: '#5dff9a', fuerza: 1.6, alcance: 5 });
  return p.fin();
});
