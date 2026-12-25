// Un coche de punto de 1900: berlina negra con un caballo, de lado (morro a +X, se ve desde +Z). Sin parte móvil.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_carruaje', {
  mundo: 'comun',
  desc: 'Carruaje de caballos de 1900 (4,6 m, morro a +X): berlina con farolillos y un caballo de tiro.',
  op: { color: '#1f2a44', ruedas: '#c8402f', caballo: '#7a4a2a' },
}, (o) => {
  const p = new Pieza('calle_carruaje');
  // caja de la berlina
  p.caja({ tam: [1.9, 0.18, 1.15], en: [-0.5, 0.7, 0], color: '#14161e' });
  p.caja({ tam: [1.7, 1.0, 1.1], en: [-0.45, 0.85, 0], color: o.color });
  p.caja({ tam: [1.55, 0.7, 0.04], en: [-0.45, 1.05, 0.56], color: '#9fd0e8', sombra: false });
  p.caja({ tam: [1.95, 0.1, 1.25], en: [-0.45, 1.85, 0], color: '#14161e' });
  p.caja({ tam: [1.3, 0.34, 1.0], en: [-0.4, 1.95, 0], color: '#262a38' });       // equipaje en el techo
  p.caja({ tam: [0.9, 0.5, 0.7], en: [0.9, 0.72, 0], color: '#14161e' });          // pescante
  p.caja({ tam: [0.5, 0.45, 0.6], en: [0.78, 1.15, 0], color: '#6b2a2a' });
  for (const z of [-0.6, 0.6]) p.esfera({ radio: 0.09, en: [0.2, 1.7, z], emite: '#ffe3a0', fuerza: 1.4, sombra: false, tinta: false });
  // ruedas
  for (const [x, R] of [[-1.05, 0.55], [0.35, 0.42]]) for (const z of [-0.62, 0.62]) {
    p.cilindro({ radio: R, alto: 0.07, gira: [90, 0, 0], centro: true, en: [x, R, z], color: o.ruedas, lados: 14 });
    p.cilindro({ radio: R * 0.2, alto: 0.1, gira: [90, 0, 0], centro: true, en: [x, R, z], color: '#14161e', lados: 8 });
    for (let k = 0; k < 4; k++) p.caja({ tam: [R * 2 - 0.06, 0.04, 0.05], centro: true, en: [x, R, z], gira: [0, 0, k * 45], color: tono2(o.ruedas), sombra: false });
  }
  // varas y caballo (morro a +X)
  for (const z of [-0.35, 0.35]) p.tubo({ puntos: [[0.4, 0.62, z], [2.1, 0.98, z]], radio: 0.03, lados: 5, curva: false, color: '#14161e' });
  const cx = 2.4;
  p.caja({ tam: [1.5, 0.66, 0.5], en: [cx, 0.92, 0], color: o.caballo, centro: false });
  p.esfera({ radio: 0.42, achata: 0.9, en: [cx - 0.6, 1.25, 0], color: o.caballo });
  p.esfera({ radio: 0.4, en: [cx + 0.65, 1.25, 0], color: o.caballo });
  p.caja({ tam: [0.45, 0.85, 0.3], en: [cx + 0.8, 1.35, 0], gira: [0, 0, -25], color: o.caballo });                 // cuello
  p.caja({ tam: [0.62, 0.28, 0.26], en: [cx + 1.18, 2.1, 0], gira: [0, 0, -15], color: o.caballo });                 // cabeza
  p.caja({ tam: [0.1, 0.22, 0.05], en: [cx + 0.98, 2.38, 0.07], color: '#3a2414', sombra: false });                  // orejas
  p.caja({ tam: [0.1, 0.22, 0.05], en: [cx + 0.98, 2.38, -0.07], color: '#3a2414', sombra: false });
  p.caja({ tam: [0.14, 0.7, 0.1], en: [cx + 0.72, 1.55, 0], gira: [0, 0, -25], color: '#2a1a10', sombra: false });   // crin
  p.tubo({ puntos: [[cx - 0.75, 1.5, 0], [cx - 1.1, 1.0, 0], [cx - 1.05, 0.55, 0]], radio: 0.07, lados: 5, color: '#2a1a10' });   // cola
  for (const [x, z] of [[cx - 0.55, -0.17], [cx - 0.55, 0.17], [cx + 0.55, -0.17], [cx + 0.55, 0.17]]) {
    p.caja({ tam: [0.17, 0.95, 0.15], en: [x, 0, z], color: o.caballo });
    p.caja({ tam: [0.2, 0.1, 0.2], en: [x, 0, z], color: '#14161e' });
  }
  p.caja({ tam: [0.1, 0.8, 0.6], en: [cx + 0.2, 1.0, 0], color: '#2a1a10', sombra: false });                          // arnés
  return p.fin();
});

function tono2(c) { return c; }
