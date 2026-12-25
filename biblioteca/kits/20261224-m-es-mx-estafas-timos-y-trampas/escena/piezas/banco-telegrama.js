// banco_telegrama: telegrama de 0,2 × 0,3 m con la palabra FRAUDE, de cara a +Z (origen en el centro de la base).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texto(t) {
  return texturaPropia('banco:telegrama:' + t, null, [320, 480], (g, w, h) => {
    g.fillStyle = '#f6efc9'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c92a2a'; g.fillRect(0, 0, w, 54);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 34px "Times New Roman", Georgia, serif'; g.fillText('TELEGRAM', w / 2, 29);
    g.fillStyle = '#2a2018'; g.font = '700 22px "Times New Roman", Georgia, serif';
    for (let i = 0; i < 3; i++) g.fillRect(30, 84 + i * 22, w - 60 - (i * 37) % 70, 5);
    g.fillStyle = '#b01818'; g.font = '900 64px "Times New Roman", Georgia, serif'; g.fillText(t, w / 2, 255);
    g.fillStyle = '#2a2018';
    for (let i = 0; i < 5; i++) g.fillRect(30, 330 + i * 22, w - 60 - (i * 53) % 90, 5);
  });
}

registrar('banco_telegrama', { mundo: 'comun', desc: 'Telegrama de papel (0,2 × 0,3 m) con un texto grande (por defecto FRAUDE). De cara a +Z.', op: { texto: 'FRAUDE' } }, (o) => {
  const p = new Pieza('banco_telegrama');
  p.caja({ tam: [0.2, 0.3, 0.004], en: [0, 0, 0], color: '#e9e0b0' });
  p.plano({ tam: [0.2, 0.3], en: [0, 0.15, 0.0035], textura: texto(o.texto), letrero: true, sombra: false });
  return p.fin();
});
