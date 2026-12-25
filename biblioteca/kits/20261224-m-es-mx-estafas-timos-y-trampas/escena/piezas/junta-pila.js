// junta_pila_facturas: pila enorme de facturas atadas con una cinta (~0,5 × 0,68 m y hasta 0,4 m de alto), para ponerla sobre un escritorio.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const SERIF = '"Times New Roman", Georgia, "DejaVu Serif", serif';
function texTapa() {
  return texturaPropia('junta:pila:tapa', null, [320, 440], (g, w, h, r) => {
    g.fillStyle = '#f7edcf'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#1f6a4a'; g.lineWidth = 5; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#17302a'; g.textAlign = 'center'; g.font = `900 26px ${SERIF}`; g.fillText('BILL OF WORKS', w / 2, 52);
    g.fillRect(24, 68, w - 48, 3);
    g.textAlign = 'left';
    for (let i = 0; i < 9; i++) { g.font = `700 20px ${SERIF}`; g.fillText('Item ' + (i + 1), 28, 108 + i * 32); g.textAlign = 'right'; g.fillText('$ ' + (1000 + Math.floor(r() * 899000)).toLocaleString('en-US') + '.00', w - 28, 108 + i * 32); g.textAlign = 'left'; }
    g.save(); g.translate(w * 0.5, h * 0.82); g.rotate(-0.2); g.strokeStyle = '#5b3fc0'; g.fillStyle = '#5b3fc0'; g.lineWidth = 5; g.strokeRect(-85, -28, 170, 56);
    g.textAlign = 'center'; g.font = `900 32px Nunito, ${SERIF}`; g.fillText('APPROVED', 0, 2); g.restore();
  });
}

registrar('junta_pila_facturas', { mundo: 'comun', desc: 'Pila enorme de facturas atadas con cinta (0,5 × 0,68 m); `n` hojas.', op: { n: 24, semilla: 1 } }, (o) => {
  const p = new Pieza('junta_pila_facturas');
  const col = ['#f7edcf', '#ecdcae', '#fbf3da', '#d4e1f0', '#f2d6bf', '#f7edcf'];
  let s = o.semilla * 9301 + 49297; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const e = 0.0135;
  for (let i = 0; i < o.n; i++) {
    p.caja({ tam: [0.5 + az() * 0.03, e, 0.68 + az() * 0.03], en: [(az() - 0.5) * 0.04, i * e, (az() - 0.5) * 0.04], gira: [0, (az() - 0.5) * 7, 0], color: col[i % col.length] });
  }
  const top = o.n * e;
  p.plano({ tam: [0.5, 0.68], suelo: true, en: [0, top + 0.002, 0], textura: texTapa(), letrero: true, sombra: false });
  // cinta de cuero atando la pila
  p.caja({ tam: [0.06, top + 0.012, 0.74], en: [-0.07, -0.003, 0], color: '#7a4a22' });
  p.caja({ tam: [0.055, 0.004, 0.58], en: [-0.07, top + 0.009, 0], color: '#a8692e', funde: true });
  // dos hojas sueltas al pie
  p.caja({ tam: [0.36, 0.006, 0.48], en: [0.42, 0, 0.2], gira: [0, 24, 0], color: '#f7edcf' });
  p.caja({ tam: [0.34, 0.006, 0.46], en: [0.44, 0.007, 0.16], gira: [0, -12, 0], color: '#d4e1f0' });
  return p.fin();
});
