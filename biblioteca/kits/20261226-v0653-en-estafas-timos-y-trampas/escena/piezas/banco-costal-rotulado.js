// Costal de arpillera con el nombre del banco pintado a plantilla (MERCHANTS / NATIONAL / BANK). Mira a +Z. 0,8 m.
import { Pieza, registrar, hacer, texturaPropia } from '../motor/src/motor.js';

function rotulo(texto, tinta) {
  return texturaPropia('banco-costal-rotulo:' + texto + tinta, null, [256, 256], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const lineas = texto.split('\n');
    g.textAlign = 'center'; g.textBaseline = 'middle';
    // marco de plantilla (rectángulo pintado) y letras
    g.strokeStyle = tinta; g.lineWidth = 7; g.strokeRect(14, 22, w - 28, h - 44);
    let tam = 62;
    const mide = () => { g.font = `900 ${tam}px Impact, "Arial Black", sans-serif`; return Math.max(...lineas.map((l) => g.measureText(l).width)); };
    while (mide() > w - 56 && tam > 14) tam -= 2;
    g.fillStyle = tinta;
    lineas.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * tam * 1.12));
  });
}

registrar('banco_costal_rotulado', {
  mundo: 'dinero',
  desc: 'Costal de arpillera con el nombre del banco pintado a plantilla en tinta negra (`texto` con saltos de línea). `tumbado` lo acuesta (el rótulo queda hacia +Z). 0,8 m.',
  op: { alto: 0.8, color: '#d8c08a', tinta: '#1d1612', texto: 'MERCHANTS\nNATIONAL\nBANK', tumbado: false },
}, (o) => {
  const p = new Pieza('banco_costal_rotulado');
  const h = o.alto, r = h * 0.34;
  p.pon(hacer('saco', { alto: h, color: o.color, tumbado: o.tumbado, parche: false }), {});
  const lado = h * 0.52;
  if (!o.tumbado) {
    p.plano({ tam: [lado, lado], en: [0, h * 0.4, r * 0.975], textura: rotulo(o.texto, o.tinta), letrero: true, alfa: 0.4, sombra: false, funde: true });
  } else {
    // acostado: el cuerpo rueda sobre su costado, el rótulo mira a +Z a media altura
    p.plano({ tam: [lado, lado], en: [0, r * 0.86, r * 0.99], textura: rotulo(o.texto, o.tinta), letrero: true, alfa: 0.4, sombra: false, funde: true });
  }
  return p.fin();
});
