// muro_nota: una nota de papel pegada con cinta (cara que no recibe luz: siempre se lee). El origen es el CENTRO de la nota;
// va pegada a una pared que esté en z = origen − 1 cm. `texto` admite saltos de línea; `roll` la inclina (grados).
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono, rgba } = util;

registrar('muro_nota', {
  mundo: 'comun',
  desc: 'Nota adhesiva grande con texto y cinta, centrada en el origen y mirando a +Z.',
  op: { ancho: 1.6, alto: 1.0, texto: 'NOTA', color: '#ffe135', colorTexto: '#1b1630', roll: 0, cinta: true, borde: '#d9a900', lineas: true },
}, (o) => {
  const p = new Pieza('muro_nota');
  const PX = 400, cw = Math.round(o.ancho * PX), ch = Math.round(o.alto * PX);
  const t = texturaPropia('muro_nota:' + JSON.stringify(o), null, [cw, ch], (g) => {
    g.fillStyle = o.borde; g.fillRect(0, 0, cw, ch);
    g.fillStyle = o.color; g.fillRect(8, 8, cw - 16, ch - 16);
    g.fillStyle = rgba('#ffffff', 0.28); g.fillRect(8, 8, cw - 16, (ch - 16) * 0.32);
    g.fillStyle = rgba('#000000', 0.08); g.fillRect(8, ch - 8 - ch * 0.09, cw - 16, ch * 0.09);
    const L = String(o.texto).split('\n');
    let tam = Math.floor((ch * 0.78) / L.length);
    const mide = () => { g.font = `900 ${tam}px Nunito, sans-serif`; return Math.max(...L.map((l) => g.measureText(l).width)); };
    while (mide() > cw * 0.88 && tam > 12) tam -= 2;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = o.colorTexto;
    L.forEach((l, i) => g.fillText(l, cw / 2, ch / 2 + (i - (L.length - 1) / 2) * tam * 1.08 + tam * 0.04));
    if (o.lineas) {                                   // subrayado a rotulador
      g.strokeStyle = '#d6264a'; g.lineWidth = Math.max(4, tam * 0.07); g.lineCap = 'round';
      const y = ch / 2 + (L.length / 2) * tam * 1.08 + tam * 0.05;
      g.beginPath(); g.moveTo(cw * 0.1, y + 3); g.quadraticCurveTo(cw * 0.5, y - 6, cw * 0.9, y + 4); g.stroke();
    }
  });
  const q = new Pieza('muro_nota_papel');
  q.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0], textura: t, letrero: true, sombra: false });
  if (o.cinta) for (const sx of [-1, 1]) q.caja({ tam: [o.ancho * 0.16, o.alto * 0.09, 0.006], centro: true, en: [sx * o.ancho * 0.44, o.alto * 0.5, 0.004], gira: [0, 0, sx * 28], color: '#f4efe0', sombra: false });
  p.pon(q.fin(), { gira: [0, 0, o.roll] });
  return p.fin();
});
