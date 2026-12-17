// Acto 1 (planos 1-5): el gancho y la situación. Calle de Nueva York, 1849, de día.
import { rampa, anclaDe, lleva, T } from '../ayudas.js';

// El reloj de oro es una pieza creada desde el plano (la primera vez que hace falta) y oculta en reposo.
function sacaReloj(plato, piezas) {
  if (!piezas.reloj_a1) {
    const g = plato.pon(['reloj_oro', { id: 'reloj_a1', radio: 0.17, cadena: 0.3 }]);
    plato.reposo(g, { visible: false });
  }
  return piezas.reloj_a1;
}

// Coloca el reloj con la punta de la cadena en la mano `de` y el cuerpo del reloj sobre `a` (la palma): la pieza se
// construye con la cadena abajo y el reloj arriba (y = cadena + radio), así que se gira para que apunte de `de` a `a`.
function relojEntre(reloj, de, a, camara, minimo = 1) {
  const dx = a[0] - de[0], dy = a[1] - de[1];
  const ang = Math.atan2(-dx, dy);
  const tam = Math.max(minimo, Math.hypot(dx, dy) / 0.47);
  lleva(reloj, de, { camara, acerca: 0.12, gira: [0, 0, (ang * 180) / Math.PI], escala: tam });
}

export default [
  // ---------------------------------------------------------------- 1 · p0-p13 · el gancho
  {
    plato: 'calle', de: 'p0', luz: 'dia',
    camara: [
      { a: ['timador', 'senor'], alto: 3.8, lado: -8, altura: 3, focal: 35, empuje: 0.04 },
      { t: 'p1', a: ['timador', 'senor'], alto: 3.8, lado: 8, altura: 3, focal: 35, dur: 1.8, mov: 'suave', empuje: 0.04 },
      { t: 'p10', a: ['timador', 'senor'], alto: 2.5, apunta: 0.55, lado: 6, altura: 0, focal: 40, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      timador: { en: [-0.55, 0, 0.2], mira: 'der', pose: 'ofrecer', expresion: 'pillo', acciones: [{ t: 'p12', expresion: 'contento' }] },
      senor: { en: [0.55, 0, 0.2], mira: 'izq', pose: 'sostener', mano: 'der', expresion: 'contento', acciones: [{ t: 'p12', expresion: 'risa' }] },
    },
    efectos: [{ tipo: 'brillos', actor: 'timador', ancla: 'manoDer', t: 'p9', dur: 1.0 }],
    alFotograma(tl, { t, plato, piezas, camara }) {
      const reloj = sacaReloj(plato, piezas);
      const palma = anclaDe('timador', 'manoDer');
      const mano = anclaDe('senor', 'manoDer');
      relojEntre(reloj, mano, [palma[0], palma[1] + 0.03, palma[2]], camara, 1);
    },
  },

  // ---------------------------------------------------------------- 2 · p14-p21 · Nueva York, 1849
  {
    plato: 'calle', de: 'p14', luz: 'dia', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { a: [0, 2.2, -3], alto: 15, apunta: 0.5, lado: 22, altura: 7, focal: 30, empuje: 0.02 },
      { t: 'p18', a: [0, 2.2, -3], alto: 14, apunta: 0.5, lado: -18, altura: 7, focal: 30, dur: 2.4, mov: 'suave', empuje: 0.02 },
    ],
    actores: {
      timador: { en: [-5, 0, 0.5], mira: 'der', pose: 'abajo', expresion: 'contento' },
      senor: { en: [-3.6, 0, 0.5], mira: 'izq', pose: 'abajo', expresion: 'contento', acciones: [{ t: 'p19', pose: 'saludar' }] },
    },
    efectos: [{ tipo: 'polvo', en: [4, 0, -6], t: 'p14', dur: 2.5, escala: 1.4 }],
    alFotograma(tl, { t, piezas }) {
      const c = piezas.carro; if (!c) return;
      const k = rampa(t, 'p14', 'p22');
      const x = 12 - k * 22;                                    // cruza el fondo de derecha a izquierda
      c.position.x = x; c.rotation.y = Math.PI;
      const pp = c.userData.partes;
      if (pp) { if (pp.rueda_izq) pp.rueda_izq.rotation.z = (k * 22) / 0.55; if (pp.rueda_der) pp.rueda_der.rotation.z = (k * 22) / 0.55; if (pp.patas_a) pp.patas_a.rotation.z = Math.sin(k * 70) * 0.35; if (pp.patas_b) pp.patas_b.rotation.z = -Math.sin(k * 70) * 0.35; }
    },
  },
  // ---------------------------------------------------------------- 3 · p22-p30 · «a young guy in a nice coat»
  {
    plato: 'calle', de: 'p22', luz: 'dia',
    camara: [
      { a: 'timador', plano: 'entero', lado: 10, altura: -8, focal: 35, empuje: 0.05 },
      { t: 'p27', a: 'timador', plano: 'americano', lado: -6, altura: -4, focal: 40, dur: 0.5, mov: 'suave', empuje: 0.06 },
    ],
    actores: {
      timador: { en: [-0.2, 0, 0.5], mira: 'der', pose: 'saludar', expresion: 'pillo', acciones: [{ t: 'p25', pose: 'jarras', expresion: 'orgulloso' }, { t: 'p28', expresion: 'guino', bote: true }] },
    },
    efectos: [{ tipo: 'brillos', actor: 'timador', ancla: 'pecho', t: 'p28', dur: 0.9 }],
  },
  // ---------------------------------------------------------------- 4 · p31-p44 · lo ve, se acerca, abre los brazos
  {
    plato: 'calle', de: 'p31', luz: 'dia',
    camara: [
      { a: [-0.9, 1.0, 0.4], alto: 6.0, apunta: 0.5, lado: -8, altura: 2, focal: 35, empuje: 0.03 },
      { t: 'p36', a: ['timador', 'senor'], alto: 4.4, apunta: 0.5, lado: -4, altura: 1, focal: 38, sigue: true, dur: 1.6, mov: 'suave', empuje: 0.04 },
      { t: 'p39', a: ['timador', 'senor'], alto: 3.0, apunta: 0.55, lado: 12, altura: 0, focal: 40, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      timador: { en: [-2.3, 0, 0.5], mira: 'der', pose: 'abajo', expresion: 'sospecha',
        acciones: [{ t: 'p33', expresion: 'codicia' }, { t: 'p34', anda: [-0.5, 0, 0.4], dur: 3.0 }, { t: 'p38', expresion: 'contento' }, { t: 'p39', pose: 'abrir', expresion: 'risa', bote: true }] },
      senor: { en: [1.0, 0, 0.4], mira: 'izq', pose: 'abajo', expresion: 'neutro', acciones: [{ t: 'p40', expresion: 'pensativo' }, { t: 'p42', expresion: 'sorpresa' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'senor', t: 'p42' }],
  },
  // ---------------------------------------------------------------- 5 · p45-p54 · charlan
  {
    plato: 'calle', de: 'p45', luz: 'dia',
    camara: [
      { a: ['timador', 'senor'], plano: 'americano', lado: -12, altura: 0, focal: 38, empuje: 0.06 },
      { t: 'p49', a: ['timador', 'senor'], plano: 'americano', lado: 12, altura: 1, focal: 38, dur: 2.0, mov: 'suave', empuje: 0.06 },
    ],
    actores: {
      timador: { en: [-0.5, 0, 0.4], mira: 'der', pose: 'senalar', expresion: 'contento', habla: ['p45', 'p54f'],
        acciones: [{ t: 'p47', pose: 'arriba' }, { t: 'p50', pose: 'abrir' }, { t: 'p53', pose: 'jarras', expresion: 'pillo' }] },
      senor: { en: [1.0, 0, 0.4], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p49', pose: 'saludar', bote: true }, { t: 'p52', pose: 'abajo', expresion: 'risa' }] },
    },
    efectos: [{ tipo: 'notas', junto: 'timador', t: 'p46', dur: 1.5, dir: -1 }],
  },
];
