// Telegrama de atrezo (0,36 × 0,5 m): hoja de pie mirando a +Z con cabecera roja y el texto «SWALLOWED». `tumbado` la deja plana (normal +Y).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function pinta(g, w, h) {
  g.fillStyle = '#f7ecb9'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c8321f'; g.fillRect(0, 0, w, 62);
  g.fillStyle = '#fff6dc'; g.font = '900 40px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('TELEGRAM', w / 2, 46);
  g.fillStyle = '#2b2630'; g.font = '900 24px Nunito, sans-serif'; g.fillText('MOST SECRET - LONDON', w / 2, 100);
  g.strokeStyle = '#2b2630'; g.lineWidth = 5; g.lineCap = 'round';
  [128, 152, 176, 200].forEach((y, i) => { g.beginPath(); g.moveTo(26, y); g.lineTo(w - 26 - (i % 3) * 30, y); g.stroke(); });
  g.font = '900 58px Nunito, sans-serif'; g.lineWidth = 12; g.strokeStyle = '#fff6dc'; g.fillStyle = '#c8321f';
  g.save(); g.translate(w / 2, h - 80); g.rotate(-0.09); g.strokeText('SWALLOWED', 0, 0); g.fillText('SWALLOWED', 0, 0); g.restore();
  g.font = '900 24px Nunito, sans-serif'; g.fillStyle = '#2b2630'; g.fillText('ROD, LINE AND SINKER', w / 2, h - 26);
  g.strokeStyle = '#2b2630'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10);
}

registrar('salaguerra_telegrama', {
  mundo: 'comun', desc: 'Telegrama (0,36 × 0,5 m) con cabecera roja y «SWALLOWED». De pie mirando a +Z; `tumbado: true` lo deja plano.', op: { tumbado: false },
}, (o) => {
  const p = new Pieza('salaguerra_telegrama');
  const t = texturaPropia('salaguerra:telegrama', null, [360, 500], pinta);
  if (o.tumbado) { p.caja({ tam: [0.36, 0.006, 0.5], en: [0, 0, 0], color: '#cdbf86' }); p.plano({ suelo: true, tam: [0.36, 0.5], en: [0, 0.0065, 0], textura: t, funde: true, sombra: false }); }
  else { p.caja({ tam: [0.37, 0.51, 0.006], en: [0, 0.25, -0.004], centro: true, color: '#cdbf86' }); p.plano({ tam: [0.36, 0.5], en: [0, 0.25, 0.0], textura: t, dobleCara: true, funde: true, sombra: false }); }
  return p.fin();
});
