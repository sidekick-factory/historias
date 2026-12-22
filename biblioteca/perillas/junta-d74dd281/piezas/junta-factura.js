// junta_factura: factura / contrato gigante de pie (1,0 × 1,4 m; origen en el suelo, centrada), con columna de importes y total.
// Pensada para crecer con `escala` (desde alFotograma: piezas.factura_gigante.scale.setScalar(k)). partes.hoja.
import { Pieza, tex, registrar, texturaPropia } from '../motor/src/motor.js';

const SERIF = '"Times New Roman", Georgia, "DejaVu Serif", serif';

export function texFactura(total, semilla = 1) {
  return texturaPropia(`junta:factura:${total}:${semilla}`, null, [640, 900], (g, w, h, r) => {
    g.fillStyle = '#f7edcf'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(130,90,30,${r() * 0.05})`; g.fillRect(r() * w, r() * h, 2 + r() * 9, 2 + r() * 9); }
    // doble filete verde
    g.strokeStyle = '#1f6a4a'; g.lineWidth = 8; g.strokeRect(16, 16, w - 32, h - 32);
    g.lineWidth = 2.5; g.strokeRect(30, 30, w - 60, h - 60);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#17302a';
    g.font = `900 46px ${SERIF}`; g.fillText('COUNTY OF NEW YORK', w / 2, 82);
    g.font = `700 26px ${SERIF}`; g.fillText('CONTRACTOR\u2019S BILL  \u00b7  No. 1870', w / 2, 124);
    g.fillRect(50, 150, w - 100, 4);
    // cabecera de la tabla
    g.textAlign = 'left'; g.font = `900 24px ${SERIF}`;
    g.fillText('ITEM', 62, 190); g.textAlign = 'center'; g.fillText('QTY', 360, 190); g.textAlign = 'right'; g.fillText('PRICE', w - 62, 190);
    g.fillRect(50, 210, w - 100, 3);
    const filas = [['Tables', '3', '$ 5,000.00'], ['Chairs', '40', '$ 179,729.60'], ['Plastering', '1', '$ 2,870,464.06'], ['Carpentry', '1', '$ 360,751.00'], ['Repairs', '1', '$ 133,180.00'], ['Sundries', '1', '$ 7,500.00']];
    let y = 252;
    for (const [a, b, c] of filas) {
      g.textAlign = 'left'; g.font = `700 28px ${SERIF}`; g.fillText(a, 62, y);
      g.textAlign = 'center'; g.fillText(b, 360, y);
      g.textAlign = 'right'; g.font = `900 30px ${SERIF}`; g.fillText(c, w - 62, y);
      g.fillStyle = 'rgba(31,106,74,0.35)'; g.fillRect(56, y + 24, w - 112, 2); g.fillStyle = '#17302a';
      y += 62;
    }
    // total
    g.fillRect(50, 640, w - 100, 5);
    g.textAlign = 'left'; g.font = `900 34px ${SERIF}`; g.fillText('TOTAL', 62, 706);
    g.textAlign = 'right'; let t = 62; g.font = `900 ${t}px Nunito, ${SERIF}`;
    while (g.measureText(total).width > w - 250 && t > 26) { t -= 2; g.font = `900 ${t}px Nunito, ${SERIF}`; }
    g.fillStyle = '#17714a'; g.fillText(total, w - 62, 710);
    g.fillStyle = '#17302a'; g.fillRect(250, 752, w - 312, 3); g.fillRect(250, 762, w - 312, 3);
    // sello APPROVED y firma
    g.save(); g.translate(150, 820); g.rotate(-0.22);
    g.strokeStyle = '#5b3fc0'; g.fillStyle = '#5b3fc0'; g.lineWidth = 6; g.strokeRect(-110, -34, 220, 68);
    g.textAlign = 'center'; g.font = `900 40px Nunito, ${SERIF}`; g.fillText('APPROVED', 0, 2); g.restore();
    g.strokeStyle = '#1b2a5a'; g.lineWidth = 4; g.beginPath(); g.moveTo(350, 840);
    for (let i = 0; i < 9; i++) g.quadraticCurveTo(370 + i * 22, 800 + (i % 2) * 70, 380 + i * 24, 836 - (i % 3) * 14);
    g.stroke();
  });
}

registrar('junta_factura', { mundo: 'comun', desc: 'Factura gigante de pie (1,0 × 1,4 m, origen en el suelo) con tabla de importes y total; crece con `escala`. partes.hoja.', op: { ancho: 1.0, alto: 1.4, total: '$ 3,556,924.66', semilla: 1 } }, (o) => {
  const p = new Pieza('junta_factura');
  const mad = tex.madera({ color: '#7a4a22' });
  // patas de caballete y listón
  p.caja({ tam: [0.06, 0.34, 0.06], en: [-o.ancho * 0.36, 0, 0.05], textura: mad });
  p.caja({ tam: [0.06, 0.34, 0.06], en: [o.ancho * 0.36, 0, 0.05], textura: mad });
  p.caja({ tam: [o.ancho * 0.9, 0.05, 0.1], en: [0, 0.2, 0.0], textura: mad });
  const h = p.parte('hoja', { en: [0, 0.3 + o.alto / 2, 0] });
  h.caja({ tam: [o.ancho + 0.07, o.alto + 0.07, 0.04], centro: true, en: [0, 0, -0.03], color: '#c9962f' });
  h.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.0], textura: texFactura(o.total, o.semilla), dobleCara: true, letrero: true, sombra: false });
  return p.fin();
});
