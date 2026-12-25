// campamento_rama: rama de ~0,9 m (a lo largo de X, origen en su centro) con una manzana roja, un mango naranja-amarillo
// y un plátano amarillo colgando. partes: manzana, mango, platano (cada una con su pivote en el punto de donde cuelga: se
// pueden balancear con rotation.z o escalar para el «pop»).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('campamento_rama', {
  mundo: 'comun',
  desc: 'Rama de 0,9 m con manzana, mango y plátano colgando (partes.manzana/mango/platano; ~0,3 m de fruta bajo la rama).',
  op: { hojas: '#4fbf3a', corteza: '#7a4a28' },
}, (o) => {
  const p = new Pieza('campamento_rama');
  // rama principal (ligeramente curva) y dos ramitas
  p.tubo({ puntos: [[-0.47, -0.02, 0], [-0.25, 0.0, 0.01], [0, 0.015, 0], [0.25, 0.0, -0.01], [0.47, 0.04, 0]], radio: 0.026, lados: 7, color: o.corteza });
  p.tubo({ puntos: [[-0.47, -0.02, 0], [-0.52, 0.06, 0.02], [-0.56, 0.14, 0.02]], radio: 0.014, lados: 5, color: o.corteza });
  p.tubo({ puntos: [[0.47, 0.04, 0], [0.55, 0.1, 0.01], [0.6, 0.2, 0.01]], radio: 0.014, lados: 5, color: o.corteza });
  p.tubo({ puntos: [[0.12, 0.012, 0], [0.16, 0.09, 0.01], [0.2, 0.16, 0]], radio: 0.012, lados: 5, color: o.corteza });
  // hojas
  const hoja = (x, y, z, rz, s = 1, c = o.hojas) => p.esfera({ radio: 0.055 * s, achata: 0.28, en: [x, y, z], lados: 6, plana: true, gira: [0, 0, rz], color: c });
  [[-0.56, 0.17, 0.02, 30], [-0.5, 0.1, 0.03, -20, 1.1], [-0.4, 0.06, 0.03, 15, 0.9], [0.6, 0.23, 0.02, -35], [0.55, 0.14, 0.03, 25, 1.1], [0.2, 0.19, 0.01, 20],
    [0.14, 0.12, 0.03, -25, 0.9], [-0.15, 0.06, 0.03, 10, 1], [0.38, 0.07, 0.03, -15, 1], [-0.3, 0.05, -0.02, 20, 0.9], [0.0, 0.07, 0.03, 0, 0.9]]
    .forEach(([x, y, z, rz, s], i) => hoja(x, y, z, rz, s || 1, i % 3 === 0 ? '#2fae4f' : o.hojas));

  const cuelga = (nombre, x, hilo) => {
    const g = p.parte(nombre, { en: [x, 0, 0] });
    g.tubo({ puntos: [[0, 0, 0], [0.004, -hilo * 0.5, 0], [0, -hilo, 0]], radio: 0.007, lados: 4, curva: false, color: '#4d6a2a' });
    return g;
  };

  // manzana roja: esfera achatada con hoyuelo, rabito y hoja
  const m = cuelga('manzana', -0.27, 0.07);
  m.esfera({ radio: 0.105, achata: 0.92, en: [0, -0.07 - 0.1, 0], lados: 14, color: '#e8202a', emite: '#e8202a', fuerza: 0.35 });
  m.esfera({ radio: 0.03, en: [0.05, -0.14, 0.085], lados: 8, color: '#ff9aa0', emite: '#ff7a80', fuerza: 0.4, funde: true, sombra: false });
  m.esfera({ radio: 0.05, achata: 0.35, en: [-0.05, -0.065 - 0.0, 0], lados: 6, plana: true, gira: [0, 0, -30], color: '#2fae4f' });

  // mango: óvalo naranja-amarillo con mejilla roja
  const g = cuelga('mango', 0.0, 0.09);
  g.esfera({ radio: 0.095, achata: 1.5, en: [0, -0.09 - 0.125, 0], lados: 14, gira: [0, 0, 14], color: '#ffa81d', emite: '#ff9a10', fuerza: 0.35 });
  g.esfera({ radio: 0.05, achata: 1.5, en: [0.04, -0.25, 0.06], lados: 8, gira: [0, 0, 14], color: '#ff7a2a', emite: '#ff6a2a', fuerza: 0.25, funde: true, sombra: false });

  // plátano: tubo curvo amarillo con punta marrón y rabo verde
  const b = cuelga('platano', 0.27, 0.05);
  b.tubo({ puntos: [[-0.015, -0.05, 0], [-0.02, -0.1, 0.005], [0.0, -0.19, 0.01], [0.05, -0.27, 0.01], [0.115, -0.3, 0.01]], radio: 0.042, lados: 8, color: '#ffd92a', emite: '#ffcc10', fuerza: 0.35 });
  b.tubo({ puntos: [[0.115, -0.3, 0.01], [0.135, -0.305, 0.01]], radio: 0.02, lados: 6, curva: false, color: '#4a3016' });
  b.tubo({ puntos: [[-0.015, -0.05, 0], [-0.012, -0.015, 0]], radio: 0.02, lados: 6, curva: false, color: '#4d8a2a' });
  // arista visible en el plátano
  b.tubo({ puntos: [[-0.002, -0.1, 0.045], [0.017, -0.19, 0.05], [0.065, -0.265, 0.048]], radio: 0.006, lados: 4, color: '#e0a800', funde: true, sombra: false });

  p.anima((t, gr) => {
    const k = gr.userData.partes;
    if (k.manzana) k.manzana.rotation.z = 0.04 * Math.sin(t * 1.7);
    if (k.mango) k.mango.rotation.z = 0.04 * Math.sin(t * 1.5 + 1);
    if (k.platano) k.platano.rotation.z = 0.05 * Math.sin(t * 1.9 + 2);
  });
  return p.fin();
});
