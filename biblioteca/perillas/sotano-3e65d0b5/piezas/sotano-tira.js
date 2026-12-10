// Tira de papel recortada con letras sueltas de un mensaje cifrado (para el tablón, la pizarra y las manos de un criptoanalista).
// Origen en el centro de la tira, espalda en z = 0; mira a +Z. `largo` en X.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('sotano_tira', { mundo: 'comun', desc: 'Tira de papel de 0,5 x 0,07 m con grupos de letras cifradas y huecos; mira a +Z, origen en su centro.', op: { largo: 0.5, ancho: 0.075, semilla: 1, tono: '#f4ecc8' } }, (o) => {
  const p = new Pieza('sotano_tira');
  const t = texturaPropia('sotano_tira:' + o.semilla + o.tono, null, [512, 80], (g, w, h, r) => {
    g.fillStyle = o.tono; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(120,90,40,0.5)'; g.lineWidth = 3; g.strokeRect(2, 2, w - 4, h - 4);
    g.fillStyle = '#1b1d33'; g.font = '900 46px "Courier New", monospace'; g.textBaseline = 'middle';
    const L = 'ABDEFGHKLMNPQRSTWXZ';
    let x = 14;
    while (x < w - 70) {
      const n = 2 + Math.floor(r() * 3);
      let s = ''; for (let i = 0; i < n; i++) s += L[Math.floor(r() * L.length)];
      g.fillText(s, x, h / 2 + 2); x += n * 28 + 20;
      if (r() < 0.3) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x, 12, 60, h - 24); g.fillStyle = '#1b1d33'; x += 76; }   // un hueco
    }
  }, o.semilla);
  p.caja({ tam: [o.largo, o.ancho, 0.004], en: [0, 0, 0.002], centro: true, color: '#e6dcb2', sombra: false });
  p.plano({ tam: [o.largo, o.ancho], en: [0, 0, 0.0045], textura: t, letrero: true, sombra: false, funde: true });
  return p.fin();
});
