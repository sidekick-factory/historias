// plaza_bandera — asta con bandera tricolor holandesa (rojo, blanco, azul) que ondea un poco. Alto 5,5 m, tela de 1,5 × 1 m hacia +X.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('plaza_bandera', { mundo: 'comun', desc: 'Asta con bandera tricolor holandesa que ondea (partes.tela). Alto 5,5 m.', op: { alto: 5.5, ancho: 1.7, color: '#c9c3b8' } }, (o) => {
  const p = new Pieza('plaza_bandera');
  const tri = texturaPropia('plaza_bandera:tri', null, [192, 128], (c, w, h) => {
    c.fillStyle = '#ae1c28'; c.fillRect(0, 0, w, h / 3); c.fillStyle = '#ffffff'; c.fillRect(0, h / 3, w, h / 3); c.fillStyle = '#21468b'; c.fillRect(0, 2 * h / 3, w, h / 3);
  });
  p.cilindro({ radio: 0.2, alto: 0.3, lados: 10, en: [0, 0, 0], color: '#6a6a78' });
  p.cilindro({ radio: 0.05, alto: o.alto, lados: 8, en: [0, 0.3, 0], color: o.color });
  p.esfera({ radio: 0.09, en: [0, o.alto + 0.35, 0], color: '#f2c230' });
  const t = p.parte('tela', { en: [0.05, o.alto - 0.1, 0] });
  t.plano({ tam: [o.ancho, o.ancho * 0.66], en: [o.ancho / 2, -o.ancho * 0.33, 0], textura: tri, dobleCara: true, tinta: false, sombra: false });
  p.anima((tt, g) => { g.userData.partes.tela.rotation.y = Math.sin(tt * 2.2) * 0.22; });
  return p.fin();
});
