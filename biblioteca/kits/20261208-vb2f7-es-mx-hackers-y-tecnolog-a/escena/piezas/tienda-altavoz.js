// Altavoz de techo de supermercado (bocina de los años 60) colgado de una escuadra. El origen es el punto del techo
// donde se sujeta; la bocina cuelga `cuelga` m y mira a +Z inclinada hacia abajo. `partes.ondas` (oculta en reposo)
// lleva tres anillos que laten solos: la historia solo tiene que ponerla visible desde alFotograma:
//   piezas.altavoz.userData.partes.ondas.visible = true;
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('tienda_altavoz', { mundo: 'comun', desc: 'Altavoz de bocina colgado del techo (origen = punto de sujeción; cuelga hacia abajo y mira a +Z). partes.ondas (oculta; ponla visible) con anillos que laten; partes.bocina.',
  op: { cuelga: 0.55, color: '#d9d4c7', color2: '#e23b3b', ondas: false, escala: 1 } }, (o) => {
  const p = new Pieza('tienda_altavoz');
  const L = o.cuelga;
  // placa de techo y varilla
  p.caja({ tam: [0.5, 0.06, 0.34], en: [0, -0.06, 0], color: '#4a4f5e' });
  p.cilindro({ radio: 0.03, alto: L, lados: 6, en: [0, -L - 0.06, 0], color: '#4a4f5e', funde: true });
  // la bocina: eje local Y -> mira a +Z y 25 grados hacia abajo
  const b = p.parte('bocina', { en: [0, -L - 0.12, 0], gira: [115, 0, 0] });
  b.cilindro({ radio: 0.16, alto: 0.3, lados: 14, en: [0, -0.3, 0], color: o.color2 });
  b.cilindro({ radio: 0.2, radio2: 0.16, alto: 0.06, lados: 14, en: [0, -0.06, 0], color: '#4a4f5e', funde: true });
  b.cilindro({ radio: 0.13, radio2: 0.42, alto: 0.6, lados: 18, en: [0, 0, 0], color: o.color });
  b.cilindro({ radio: 0.44, radio2: 0.44, alto: 0.07, lados: 18, abierto: true, en: [0, 0.57, 0], color: o.color2, funde: true });
  b.cilindro({ radio: 0.36, radio2: 0.36, alto: 0.015, lados: 18, en: [0, 0.6, 0], color: '#3a2d47', tinta: false });
  b.cilindro({ radio: 0.22, radio2: 0.22, alto: 0.02, lados: 16, en: [0, 0.612, 0], color: '#8f84a3', tinta: false });
  b.cilindro({ radio: 0.07, radio2: 0.07, alto: 0.03, lados: 12, en: [0, 0.625, 0], color: '#3a2d47', tinta: false });
  // ondas: tres anillos planos delante de la boca, perpendiculares al eje
  const on = b.parte('ondas', { en: [0, 0.68, 0] });
  for (let i = 0; i < 3; i++) {
    const a = on.parte('onda' + i, { en: [0, 0, 0] });
    a.torno({ perfil: [[0.46, 0], [0.54, 0], [0.54, 0.035], [0.46, 0.035]], lados: 28, color: '#fff2a0', emite: '#ffe36b', fuerza: 1.6, tinta: false, sombra: false });
  }
  p.anima((t, g) => {
    const P = g.userData.partes;
    for (let i = 0; i < 3; i++) {
      const k = (t * 1.3 + i / 3) % 1, e = P['onda' + i];
      e.scale.setScalar(0.45 + k * 1.15);
      e.position.y = k * 0.9;
    }
  });
  const g = p.fin();
  g.userData.partes.ondas.visible = !!o.ondas;
  if (o.escala !== 1) g.scale.setScalar(o.escala);
  return g;
});
