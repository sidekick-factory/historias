// Tablón de corcho con marco de madera, notas y chinchetas (espalda en z = 0, origen en su centro). Mira a +Z.
// El papel grande que se clava en medio (AF) lo pone el plató delante.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('sotano_corcho', { mundo: 'comun', desc: 'Tablón de corcho de 1,3 x 1,0 m con marco de madera, notitas de colores y chinchetas; mira a +Z, origen en su centro.', op: { ancho: 1.3, alto: 1.0, semilla: 2 } }, (o) => {
  const p = new Pieza('sotano_corcho');
  const W = o.ancho, H = o.alto, m = 0.06;
  const t = texturaPropia('sotano_corcho:' + o.semilla, null, [512, 400], (g, w, h, r) => {
    g.fillStyle = '#c98a4b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(90,50,20,0.28)' : 'rgba(255,214,150,0.30)'; g.beginPath(); g.arc(r() * w, r() * h, r.entre(1, 4), 0, 7); g.fill(); }
  }, o.semilla);
  p.caja({ tam: [W + m * 2, H + m * 2, 0.05], en: [0, 0, 0.025], centro: true, color: '#5a3a22' });
  p.plano({ tam: [W, H], en: [0, 0, 0.052], textura: t, funde: true });
  // notitas alrededor (el hueco central queda para el papel AF)
  const notas = [[-0.5, 0.33, '#ffe45e', 6, '#2468d8'], [0.52, 0.34, '#ff9ad0', -8, '#d62f2f'], [-0.52, -0.3, '#8fe0a0', -5, '#2468d8'], [0.5, -0.32, '#ffd0a0', 9, '#23232c'], [-0.1, 0.4, '#a9d8ff', 3, '#d62f2f']];
  notas.forEach(([x, y, c, a, tinta], i) => {
    const gg = p.parte('nota' + i, { en: [x * W / 1.3 * 0.9, y * H / 1.0 * 0.92 + 0, 0.055], gira: [0, 0, a] });
    gg.caja({ tam: [0.2, 0.17, 0.004], en: [0, 0, 0], centro: true, color: c, sombra: false });
    for (let k = 0; k < 3; k++) gg.caja({ tam: [0.12 - k * 0.02, 0.012, 0.002], en: [-0.01, 0.04 - k * 0.04, 0.003], centro: true, color: tinta, sombra: false, tinta: false });
    gg.esfera({ radio: 0.016, en: [0, 0.07, 0.01], lados: 8, color: i % 2 ? '#2f7cff' : '#e03a2e' });
  });
  return p.fin();
});
