// Menaje de cocina para encimeras (plató cocina). `tipo`: olla (con tapa), tetera, tostadora (con dos tostadas),
// frutero (manzanas, naranja y plátanos), botes (tres botes con tapa), cucharas (bote con cucharas de palo),
// cazos (barra de pared con tres sartenes colgadas: trasera en z = 0, la barra en y = 0). Todo se apoya en y = 0.
//   ['cocina-menaje', { tipo: 'olla', en: [x, 0.95, z], color: '#e23b3b' }]
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina-menaje', { mundo: 'comun', desc: 'Menaje de cocina: tipo olla, tetera, tostadora, frutero, botes, cucharas o cazos (de pared).', op: { tipo: 'olla', color: '#e23b3b', semilla: 1 } }, (o) => {
  const p = new Pieza('cocina-menaje');
  const c = o.color;
  if (o.tipo === 'olla') {
    p.cilindro({ radio: 0.15, alto: 0.17, lados: 20, color: c });
    p.cilindro({ radio: 0.158, radio2: 0.12, alto: 0.04, lados: 20, en: [0, 0.17, 0], color: c });
    p.esfera({ radio: 0.025, en: [0, 0.22, 0], lados: 10, color: '#2b2f3c' });
    for (const s of [-1, 1]) p.caja({ tam: [0.06, 0.025, 0.05], en: [s * 0.175, 0.13, 0], color: '#2b2f3c' });
  } else if (o.tipo === 'tetera') {
    p.torno({ perfil: [[0.08, 0], [0.12, 0.04], [0.125, 0.1], [0.1, 0.16], [0.05, 0.19], [0.02, 0.2]], lados: 18, color: c });
    p.esfera({ radio: 0.025, en: [0, 0.21, 0], lados: 8, color: '#2b2f3c' });
    p.tubo({ puntos: [[0.1, 0.06, 0], [0.17, 0.12, 0], [0.21, 0.17, 0]], radio: 0.016, color: c });
    p.tubo({ puntos: [[-0.07, 0.18, 0], [0, 0.27, 0], [0.07, 0.18, 0]], radio: 0.012, color: '#2b2f3c' });
  } else if (o.tipo === 'tostadora') {
    p.caja({ tam: [0.3, 0.19, 0.17], color: c });
    p.caja({ tam: [0.32, 0.03, 0.19], en: [0, 0, 0], color: '#3a3d4a' });
    for (const s of [-1, 1]) { p.caja({ tam: [0.2, 0.006, 0.03], en: [0, 0.19, s * 0.04], color: '#2b2f3c', funde: true }); p.caja({ tam: [0.15, 0.1, 0.015], en: [0, 0.15, s * 0.04], color: '#e8b36a' }); }
    p.caja({ tam: [0.03, 0.02, 0.04], en: [0.17, 0.12, 0], color: '#2b2f3c' });
  } else if (o.tipo === 'frutero') {
    p.torno({ perfil: [[0.06, 0], [0.07, 0.02], [0.17, 0.07], [0.2, 0.11]], lados: 20, color: c });
    for (const [x, z, col, r] of [[-0.07, 0.03, '#e23b3b', 0.06], [0.07, 0.04, '#7ccf3a', 0.058], [0, -0.06, '#ff9a1f', 0.062], [-0.02, 0.06, '#e23b3b', 0.055]]) p.esfera({ radio: r, en: [x, 0.1 + r * 0.6, z], lados: 12, color: col });
    p.tubo({ puntos: [[-0.13, 0.2, -0.02], [-0.02, 0.24, 0.0], [0.11, 0.22, -0.03], [0.15, 0.17, -0.04]], radio: 0.025, color: '#ffd84a' });
  } else if (o.tipo === 'botes') {
    [[-0.12, 0.24, '#ff8a3d'], [0.0, 0.2, '#2fb35a'], [0.11, 0.16, '#ffd23f']].forEach(([x, h, col]) => {
      p.cilindro({ radio: 0.055, alto: h, lados: 16, en: [x, 0, 0], color: '#fff6e6' });
      p.cilindro({ radio: 0.057, alto: 0.04, lados: 16, en: [x, h * 0.4, 0], color: col, funde: true });
      p.cilindro({ radio: 0.06, alto: 0.03, lados: 16, en: [x, h, 0], color: col });
    });
  } else if (o.tipo === 'cucharas') {
    p.cilindro({ radio: 0.07, alto: 0.16, lados: 16, color: c });
    for (const [x, z, a] of [[-0.02, 0, -12], [0.02, 0.01, 8], [0, -0.02, 20]]) {
      const r = (a * Math.PI) / 180, top = [x + Math.sin(r) * 0.26, 0.14 + Math.cos(r) * 0.26, z];
      p.tubo({ puntos: [[x, 0.1, z], top], radio: 0.009, curva: false, color: '#c98d55' });
      p.esfera({ radio: 0.03, achata: 0.5, en: top, lados: 8, color: '#c98d55' });
    }
  } else if (o.tipo === 'cazos') {
    p.cilindro({ radio: 0.012, alto: 1.0, lados: 8, en: [-0.5, 0, 0.06], gira: [0, 0, -90], color: '#3a3d4a' });
    [[-0.3, 0.12, c], [0.02, 0.1, '#2b2f3c'], [0.32, 0.13, '#ffc93c']].forEach(([x, r, col]) => {
      p.caja({ tam: [0.025, 0.2, 0.015], en: [x, -0.2, 0.06], color: '#2b2f3c' });
      p.cilindro({ radio: r, alto: 0.04, lados: 18, en: [x, -0.2 - r, 0.08], gira: [90, 0, 0], centro: true, color: col });
    });
  }
  return p.fin();
});
