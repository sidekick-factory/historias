// Plató «dique» · el brulote: un barco viejo con vela gris y la cubierta llena de leña (proa a +X; flota con el
// agua en y = 0). partes.llamas: el incendio (oculto; el montador lo enseña: partes.llamas.visible = true), con su luz.
import { Pieza, hacer, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('dique_brulote', {
  mundo: 'medieval',
  desc: 'Brulote: barco viejo de 8 m (proa a +X) con vela gris y montones de leña en cubierta; flota con el agua en y = 0. partes.llamas: fuego con luz, oculto.',
  op: { largo: 8, color: '#7a5f45', vela: '#9c9aa8', semilla: 4 },
}, (o) => {
  const p = new Pieza('dique_brulote');
  const L = o.largo, M = 2.4, cal = 0.35, cub = -cal + 1.37;   // cubierta
  p.pon(hacer('barco', { largo: L, manga: M, color: o.color, vela: o.vela, color2: '#6c6a78', calado: cal, escudos: false }));
  const r = util.azar(o.semilla);
  // leña: haces de troncos atravesados en cubierta
  const lena = '#a8743e';
  for (const [x, n] of [[-L * 0.18, 3], [L * 0.12, 4], [L * 0.3, 3]]) {
    for (let fila = 0; fila < n; fila++) {
      const piso = Math.floor(fila / 2), k = fila % 2;
      for (let i = 0; i < 3; i++) {
        p.cilindro({ radio: 0.13, alto: M * 0.78, centro: true, lados: 7, en: [x + (i - 1) * 0.28 + k * 0.14, cub + 0.14 + piso * 0.24, 0], gira: [90, r.entre(-8, 8), 0], color: tono(lena, r.entre(0.85, 1.12)) });
      }
    }
  }
  // tinajas de brea
  for (const z of [-0.6, 0.6]) p.cilindro({ radio: 0.28, radio2: 0.2, alto: 0.7, lados: 10, en: [-L * 0.02, cub, z], color: '#3a2c2a' });
  // el fuego (oculto)
  const f = p.parte('llamas', { en: [0, 0, 0] });
  const lengua = (x, y, z, k) => {
    const perfil = (s) => [[0, 0], [0.45 * s, 0.3 * s], [0.38 * s, 0.8 * s], [0.14 * s, 1.55 * s], [0, 2.5 * s]];
    f.torno({ perfil: perfil(k), lados: 8, en: [x, y, z], emite: '#ff6a1f', fuerza: 1.9, tinta: false, sombra: false });
    f.torno({ perfil: perfil(k * 0.6), lados: 7, en: [x + 0.15 * k, y, z + 0.1 * k], emite: '#ffb430', fuerza: 2.5, tinta: false, sombra: false });
  };
  lengua(-L * 0.18, cub + 0.3, 0, 1.3); lengua(L * 0.12, cub + 0.4, 0.2, 1.6); lengua(L * 0.3, cub + 0.3, -0.2, 1.2);
  lengua(-L * 0.36, cub + 0.5, 0, 1.0); lengua(L * 0.02, cub + 2.2, 0, 1.1);
  f.luz({ en: [0, cub + 2.5, 1.5], color: '#ff9a3c', fuerza: 3, alcance: 18, parpadea: 0.35 });
  p.anima((t, g) => {
    const l = g.userData.partes.llamas; if (!l || !l.visible) return;
    l.scale.set(1 + 0.04 * Math.sin(t * 12), 1 + 0.07 * Math.sin(t * 8.6 + 1), 1 + 0.04 * Math.sin(t * 10.3));
  });
  const g = p.fin();
  g.userData.partes.llamas.visible = false;
  return g;
});
