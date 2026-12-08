// Montón de memos (folios grandes de atrezo), ~0,6 m de alto, un poco torcido; el de arriba lleva «MEMO» y renglones.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { azar } = util;

function texMemo() {
  return texturaPropia('lab-memo', null, [256, 320], (g, w, h) => {
    g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2456c8'; g.fillRect(0, 0, w, 64);
    g.fillStyle = '#ffffff'; g.font = '900 46px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MEMO', w / 2, 34);
    g.fillStyle = '#8b93a8'; for (let i = 0; i < 8; i++) g.fillRect(24, 90 + i * 27, (i % 3 === 2 ? 120 : 200), 9);
    g.fillStyle = '#d62828'; g.font = '900 30px Nunito, sans-serif'; g.fillText('SDINET', w / 2, h - 22);
  });
}

registrar('laboratorio_memos', {
  mundo: 'actual',
  desc: 'Montón de memos de atrezo (0,36 × 0,46 m de folio, `alto` 0,6). partes.monton (pivote en la base: scale.y = 0..1 lo hace crecer; el folio de arriba sube con él).',
  op: { alto: 0.6, semilla: 2 },
}, (o) => {
  const p = new Pieza('laboratorio_memos');
  const r = azar(o.semilla), m = p.parte('monton', { en: [0, 0, 0] });
  const n = Math.max(3, Math.round(o.alto / 0.05)), h = o.alto / n;
  const colores = ['#fbfaf4', '#eef3fb', '#fff3c4', '#fbfaf4', '#f6e9f3'];
  for (let i = 0; i < n; i++) m.caja({ tam: [0.36, h, 0.46], en: [r.entre(-0.025, 0.025), i * h, r.entre(-0.02, 0.02)], gira: [0, r.entre(-6, 6), 0], color: colores[i % colores.length] });
  m.plano({ suelo: true, tam: [0.34, 0.44], en: [0, o.alto + 0.003, 0], gira: [0, 4, 0], textura: texMemo(), funde: true });
  return p.fin();
});
