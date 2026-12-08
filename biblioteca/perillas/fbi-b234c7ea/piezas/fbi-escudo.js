// Plató fbi: emblema redondo de pared con «FBI». Trasera en z = 0, origen en su centro; mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fbi_escudo', { mundo: 'actual', desc: 'Emblema redondo de pared (1,1 m) con aro dorado, estrellas y «FBI» en grande. Trasera en z = 0, origen en el centro.',
  op: { radio: 0.55, color: '#1f3fa8', oro: '#f2c230', texto: 'FBI' } }, (o) => {
  const p = new Pieza('fbi_escudo');
  const R = o.radio;
  p.cilindro({ radio: R, alto: 0.05, lados: 36, centro: true, en: [0, 0, 0.025], gira: [90, 0, 0], color: o.oro, emite: o.oro, fuerza: 0.15 });
  p.cilindro({ radio: R * 0.8, alto: 0.02, lados: 36, centro: true, en: [0, 0, 0.055], gira: [90, 0, 0], color: o.color, funde: true });
  for (let i = 0; i < 13; i++) {
    const a = Math.PI / 2 + (i / 13) * Math.PI * 2;
    p.esfera({ radio: R * 0.045, en: [Math.cos(a) * R * 0.9, Math.sin(a) * R * 0.9, 0.055], lados: 6, color: '#fff6dc', tinta: false });
  }
  p.cartel({ texto: o.texto, tam: [R * 1.36, R * 0.62], en: [0, 0, 0.068], fondo: o.color, colorTexto: o.oro, borde: o.color });
  return p.fin();
});
