// joyeria_arana: lámpara de araña de latón y cristal (1,3 m de diámetro) con dos coronas de brazos, velas que emiten y lágrimas de cristal.
// El origen es el punto del techo; cuelga `alto` m. Una luz cálida debajo.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const ORO = '#e0b030';
registrar('joyeria_arana', { mundo: 'comun', desc: 'Lámpara de araña (1,3 m de diámetro) de latón con 12 velas y lágrimas de cristal; el origen es el techo y cuelga `alto` m.', op: { alto: 1.0, luz: true, fuerza: 2.4, alcance: 9 } }, (o) => {
  const p = new Pieza('joyeria_arana');
  const h = o.alto;
  p.cilindro({ radio: 0.16, radio2: 0.04, alto: 0.07, lados: 14, en: [0, -0.07, 0], color: ORO });        // florón
  p.cilindro({ radio: 0.014, alto: h - 0.4, lados: 6, en: [0, -h + 0.4, 0], color: ORO });
  p.torno({ perfil: [[0.01, -h + 0.5], [0.07, -h + 0.45], [0.05, -h + 0.38], [0.11, -h + 0.28], [0.03, -h + 0.17], [0.07, -h + 0.08], [0.01, -h]], lados: 12, color: ORO, emite: '#f0c040', fuerza: 0.35 });
  const corona = (R, y, n, fase) => {
    for (let i = 0; i < n; i++) {
      const a = fase + (i / n) * Math.PI * 2, x = Math.cos(a) * R, z = Math.sin(a) * R;
      p.tubo({ puntos: [[0, y - 0.04, 0], [x * 0.55, y - 0.16, z * 0.55], [x, y, z]], radio: 0.011, color: ORO, tramos: 8 });
      p.cilindro({ radio: 0.034, radio2: 0.026, alto: 0.04, lados: 8, en: [x, y, z], color: ORO, funde: true });
      p.cilindro({ radio: 0.016, alto: 0.1, lados: 6, en: [x, y + 0.04, z], color: '#fff6dc' });
      p.esfera({ radio: 0.03, achata: 1.5, en: [x, y + 0.165, z], lados: 8, emite: '#ffe9a0', fuerza: 3.2, tinta: false, sombra: false });
      p.cilindro({ radio: 0.002, radio2: 0.02, alto: 0.1, lados: 5, en: [x, y - 0.14, z], plana: true, color: '#bfeaff', emite: '#9fd8ff', fuerza: 1.5, tinta: false });
    }
  };
  corona(0.66, -h + 0.22, 8, 0.2);
  corona(0.38, -h + 0.42, 6, 0.55);
  p.cilindro({ radio: 0.002, radio2: 0.04, alto: 0.2, lados: 6, en: [0, -h - 0.2, 0], plana: true, color: '#bfeaff', emite: '#9fd8ff', fuerza: 1.4 });
  if (o.luz) p.luz({ en: [0, -h + 0.1, 0.1], color: '#ffe2a8', fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
