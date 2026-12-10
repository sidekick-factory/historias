// Globo terráqueo de sobremesa (plató washington): bola de 0,42 m con mares azules y continentes, aro meridiano de latón y
// base de nogal. Alto total ~0,62 m. `en` = pie de la base. partes.tierra (gira en Y; gira sola despacio con `gira: true`).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texTierra() {
  return texturaPropia('washington:globo', null, [1024, 512], (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a8fe0'); gr.addColorStop(0.5, '#2a78cf'); gr.addColorStop(1, '#3a8fe0');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 2;
    for (let i = 1; i < 12; i++) { g.beginPath(); g.moveTo(w * i / 12, 0); g.lineTo(w * i / 12, h); g.stroke(); }
    for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, h * i / 6); g.lineTo(w, h * i / 6); g.stroke(); }
    const tierra = (c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([u, v], i) => g[i ? 'lineTo' : 'moveTo'](u * w, v * h)); g.closePath(); g.fill(); };
    tierra('#e0b45a', [[0.08, 0.15], [0.24, 0.12], [0.30, 0.28], [0.27, 0.45], [0.21, 0.5], [0.16, 0.36]]);     // América N.
    tierra('#8fbf55', [[0.24, 0.50], [0.31, 0.56], [0.30, 0.78], [0.26, 0.9], [0.23, 0.7]]);                      // América S.
    tierra('#8fbf55', [[0.46, 0.20], [0.56, 0.16], [0.60, 0.32], [0.55, 0.42], [0.48, 0.36]]);                    // Europa/África N.
    tierra('#e0b45a', [[0.48, 0.42], [0.58, 0.44], [0.58, 0.66], [0.53, 0.76], [0.49, 0.6]]);                     // África
    tierra('#8fbf55', [[0.60, 0.12], [0.84, 0.14], [0.90, 0.30], [0.80, 0.42], [0.66, 0.40], [0.60, 0.28]]);      // Asia
    tierra('#e0b45a', [[0.78, 0.62], [0.88, 0.62], [0.90, 0.74], [0.80, 0.76]]);                                  // Australia
    tierra('#f4f8ff', [[0, 0.93], [1, 0.93], [1, 1], [0, 1]]);
    tierra('#f4f8ff', [[0, 0], [1, 0], [1, 0.07], [0, 0.07]]);
  });
}

registrar('washington_globo', {
  mundo: 'comun',
  desc: 'Globo terráqueo de sobremesa (0,62 m): bola azul con continentes, aro de latón y base de nogal. partes.tierra gira en Y (gira: true la hace girar sola).',
  op: { radio: 0.21, gira: true, base: '#5a2f16', laton: '#d9a92f' },
}, (o) => {
  const p = new Pieza('washington_globo');
  const R = o.radio, cy = 0.17 + R;
  p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.04, lados: 16, en: [0, 0, 0], color: o.base });
  p.cilindro({ radio: 0.16, radio2: 0.1, alto: 0.04, lados: 16, en: [0, 0.04, 0], color: o.laton });
  p.cilindro({ radio: 0.022, alto: 0.1, lados: 8, en: [0, 0.08, 0], color: o.laton });
  // aro meridiano: media vuelta alrededor de la bola
  const pts = [];
  for (let i = 0; i <= 16; i++) { const a = -Math.PI * 0.62 + (i / 16) * Math.PI * 1.24; pts.push([Math.sin(a) * (R + 0.03), cy + Math.cos(a) * (R + 0.03), 0]); }
  p.tubo({ puntos: pts, radio: 0.012, color: o.laton });
  p.cilindro({ radio: 0.012, alto: R * 2 + 0.16, lados: 6, en: [0, cy - R - 0.08, 0], color: o.laton, tinta: false });
  const t = p.parte('tierra', { en: [0, cy, 0] });
  t.esfera({ radio: R, lados: 22, textura: texTierra() });
  if (o.gira) p.anima((tt, g) => { g.userData.partes.tierra.rotation.y = tt * 0.35; });
  return p.fin();
});
