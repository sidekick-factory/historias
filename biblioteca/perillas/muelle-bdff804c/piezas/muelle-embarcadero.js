// Pieza «muelle_embarcadero»: el suelo del puerto. Un muelle de tablones al frente (z de −1,6 a +18; la cara de agua en z = −1,6)
// y dos plataformas de adoquín a los lados de la ría (x < −2 y x > 7,2, hasta z = −32); entre ellas, la dársena de agua.
// Con norayas, pilotes de madera, defensas de cuerda, gaviotas y cabos hacia el barco (mar por debajo en y = −0,42).
// La cara superior está en y = 0; origen en (0,0,0).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('muelle_embarcadero', {
  mundo: 'comun',
  desc: 'Muelle de tablones y plataformas de adoquín con norayas, pilotes y gaviotas; la dársena queda entre x −2 y 7,2.',
  op: { izq: -2.0, der: 7.2 },
}, (o) => {
  const p = new Pieza('muelle_embarcadero', { tinta: 'edificio' });
  const tab = tex.tablones({ color: '#b07a46', tablas: 6, metros: 1.5, vertical: true });
  const ado = tex.adoquin({ color: '#b3a79a' });
  const sill = tex.sillares({ color: '#9a9288', filas: 3, columnas: 6, metros: 1.2 });
  // tablones del frente
  p.caja({ tam: [60, 0.2, 19.6], en: [0, -0.2, 8.2], textura: tab });
  p.caja({ tam: [60, 0.46, 19.4], en: [0, -0.66, 8.3], textura: sill });
  // plataformas de adoquín a los lados de la dársena
  for (const [x0, x1] of [[-30, o.izq], [o.der, 30]]) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    p.caja({ tam: [w, 0.12, 30.4], en: [cx, -0.12, -16.8], textura: ado });
    p.caja({ tam: [w, 0.54, 30.2], en: [cx, -0.66, -16.9], textura: sill });
  }
  p.caja({ tam: [o.der - o.izq, 0.12, 0.34], en: [(o.izq + o.der) / 2, 0, -1.5], color: '#6e4a2c' });
  // pilotes de madera (cabeza redondeada) y aros de cuerda
  for (const x of [-1.4, 0.2, 5.4, 6.7]) {
    p.cilindro({ radio: 0.16, alto: 1.8, lados: 8, en: [x, -0.9, -1.95], color: '#6a4528' });
    p.cilindro({ radio: 0.19, alto: 0.1, lados: 8, en: [x, 0.35, -1.95], color: '#d2b38a' });
  }
  // norayas de hierro
  for (const x of [-1.0, 3.0, 6.3]) {
    p.cilindro({ radio: 0.12, alto: 0.46, lados: 8, en: [x, 0, -1.1], color: '#2d303d' });
    p.cilindro({ radio: 0.19, alto: 0.1, lados: 8, en: [x, 0.42, -1.1], color: '#3a3f52' });
  }
  // cabos de las norayas al barco (mide desde el barco en [2.5, -0.42, -3.5])
  p.tubo({ puntos: [[3.0, 0.3, -1.1], [3.2, 0.6, -1.8], [3.9, 0.85, -2.45]], radio: 0.03, lados: 5, color: '#d2b38a' });
  p.tubo({ puntos: [[-1.0, 0.3, -1.1], [0.0, 0.6, -1.8], [0.8, 0.85, -2.45]], radio: 0.03, lados: 5, color: '#d2b38a' });
  // cabo tendido por el suelo, rollo de cabo y tablas sueltas más claras (rompen la regularidad de los tablones)
  p.tubo({ puntos: [[3.0, 0.45, -1.1], [3.5, 0.04, -0.3], [4.3, 0.04, 0.9], [3.7, 0.04, 2.4], [4.6, 0.04, 3.4]], radio: 0.035, lados: 5, color: '#cdb07a', tinta: false, sombra: false });
  p.torno({ perfil: [[0.14, 0.0], [0.34, 0.0], [0.36, 0.1], [0.34, 0.2], [0.14, 0.2]], lados: 14, en: [-1.3, 0.01, 3.3], color: '#cdb07a' });
  p.torno({ perfil: [[0.12, 0.0], [0.28, 0.0], [0.3, 0.1], [0.28, 0.2], [0.12, 0.2]], lados: 14, en: [5.8, 0.01, 2.9], color: '#c2a468' });
  for (const [x, z, g, l] of [[-0.9, 2.5, 6, 1.9], [1.6, 2.2, -4, 1.5], [0.4, 4.0, 3, 2.0], [3.0, 1.7, -8, 1.3], [-2.6, 2.9, 10, 1.7], [5.2, 1.6, 5, 1.6]])
    p.caja({ tam: [l, 0.02, 0.2], en: [x, 0.0, z], gira: [0, g, 0], color: '#c9985f', tinta: false, sombra: false });
  // gaviotas sobre pilotes
  for (const [x, y, z, g] of [[0.2, 0.52, -1.95, 20], [6.7, 0.52, -1.95, -30]]) {
    p.esfera({ radio: 0.13, achata: 0.8, en: [x, y + 0.06, z], lados: 8, color: '#f4f0ea' });
    p.esfera({ radio: 0.07, en: [x + (g > 0 ? 0.1 : -0.1), y + 0.2, z], lados: 6, color: '#f4f0ea' });
    p.caja({ tam: [0.1, 0.02, 0.025], en: [x + (g > 0 ? 0.19 : -0.19), y + 0.19, z], color: '#f2a22a' });
    p.caja({ tam: [0.26, 0.04, 0.12], en: [x + (g > 0 ? -0.1 : 0.1), y + 0.09, z], color: '#8e97a8' });
  }
  return p.fin();
});
