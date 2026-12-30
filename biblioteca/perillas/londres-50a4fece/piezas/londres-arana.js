// Araña de bronce y cristal con seis velas encendidas; el origen es el punto del techo y cuelga `alto` m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('londres_arana', {
  mundo: 'comun',
  desc: 'Lámpara de araña dorada con seis llamas y gotas de cristal; origen en el techo, cuelga `alto` m. Da luz cálida.',
  op: { alto: 0.85, radio: 0.5, luz: true, fuerza: 1.6, alcance: 7 },
}, (o) => {
  const p = new Pieza('londres_arana');
  const h = o.alto, R = o.radio, oro = '#e8b52a';
  p.cilindro({ radio: 0.1, alto: 0.04, lados: 10, en: [0, -0.04, 0], color: oro });
  p.cilindro({ radio: 0.015, alto: h - 0.3, lados: 5, en: [0, -h + 0.3, 0], color: oro, tinta: false });
  p.esfera({ radio: 0.11, en: [0, -h + 0.22, 0], color: oro, lados: 10 });
  p.torno({ perfil: [[0.02, 0], [0.12, -0.05], [0.1, -0.15], [0.02, -0.25]], en: [0, -h + 0.24, 0], color: oro });
  p.cilindro({ radio: R, alto: 0.045, lados: 24, en: [0, -h + 0.2, 0], color: oro });
  p.cilindro({ radio: R - 0.04, alto: 0.02, lados: 24, en: [0, -h + 0.245, 0], color: '#7a4a12', funde: true });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, x = Math.cos(a) * R, z = Math.sin(a) * R;
    p.cilindro({ radio: 0.03, alto: 0.12, lados: 8, en: [x, -h + 0.22, z], color: '#fff3d6' });
    p.esfera({ radio: 0.045, en: [x, -h + 0.37, z], emite: '#ffe9a8', fuerza: 3, sombra: false, tinta: false, lados: 6 });
    p.esfera({ radio: 0.04, en: [x * 0.9, -h + 0.1, z * 0.9], color: '#bfe9ff', lados: 6, tinta: false });
    p.cilindro({ radio: 0.012, alto: 0.1, lados: 4, en: [x * 0.9, -h + 0.1, z * 0.9], color: '#e8b52a', tinta: false });
  }
  if (o.luz) p.luz({ en: [0, -h + 0.1, 0], color: '#ffd9a0', fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
