// acto4: el mecanismo (planos 18-21 del plan; p127 → p171). Dos programas (uso y cobro), la cuenta sin dueño y el medidor de luz.
import { T, suave, anclaDe } from '../ayudas.js';
import '../piezas/acto4-lupa.js';

// lab (atardecer): tele_uso en x -1,0 · tele_cobro en x 0,3 (ambas y 1,5-2,25, pared z -3,49). casa (atardecer): medidor en x 1,8.
export default [
  // 18 · p127→p137 · «uno medía todo el uso,» — el astrónomo, a la izquierda, señala «USO TOTAL»
  {
    plato: 'lab', de: 'p132', luz: 'atardecer', transicion: 'barrido',
    camara: [
      { pos: [-1.15, 1.35, 0.6], mira: [-1.15, 1.35, -3.4], focal: 28, empuje: 0.045 },
      { t: 'p136', pos: [-1.2, 1.5, 0.4], mira: [-1.2, 1.55, -3.4], focal: 28, balanceo: 2, mov: 'suave', dur: 0.6, empuje: 0.03 },
    ],
    actores: {
      astronomo: {
        en: [-1.8, 0, -2.5], mira: 'der', pose: 'senalar', expresion: 'contento', habla: false,
        acciones: [
          { t: 'p132', expresion: 'contento' },
          { t: 'p136', expresion: 'sorpresa', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.0, 1.95, -3.35], t: 'p136', dur: 1.2, escala: 1.4 },
    ],
  },

  // 19 · p138→p144 · «y otro se lo cobraba a cada usuario.» — la cámara barre a «COBRO»; el astrónomo corre a su lado
  {
    plato: 'lab', de: 'p140', luz: 'atardecer',
    camara: [
      { pos: [-1.2, 1.5, 0.4], mira: [-1.2, 1.55, -3.4], focal: 28, balanceo: 2, empuje: 0 },
      { t: 'p140', pos: [0.7, 1.5, 0.5], mira: [0.7, 1.6, -3.4], focal: 28, balanceo: 0, mov: 'rafaga', dur: 0.5, empuje: 0.04 },
    ],
    actores: {
      astronomo: {
        en: [-1.8, 0, -2.5], mira: 'der', pose: 'senalar', expresion: 'contento',
        acciones: [
          { t: 'p140+0.18', en: [1.4, 0, -2.5], mira: 'izq', pose: 'senalar', expresion: 'contento', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [0.3, 2.1, -3.2], t: 'p142', dur: 1.3, n: 12 },
    ],
  },

  // 20 · p145→p154 · «El intruso usaba una cuenta sin nadie a quien cobrarle.» — rodea la fila «???» con la lupa
  {
    plato: 'lab', de: 'p146', luz: 'atardecer',
    camara: [
      { pos: [0.7, 1.6, 0.5], mira: [0.65, 1.65, -3.4], focal: 28, empuje: 0.04 },
    ],
    actores: {
      astronomo: {
        en: [1.4, 0, -2.5], mira: 'izq', pose: 'senalar', expresion: 'sospecha', habla: false,
        acciones: [
          { t: 'p151', expresion: 'sorpresa' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'astronomo', t: 'p151' },
      { tipo: 'brillos', en: [0.7, 1.62, -3.3], t: 'p154', dur: 1.0 },
    ],
    // la lupa gigante rodea la fila «???» (y 1,61): barre de «???» a «—» dando vueltas y se queda en el renglón
    alFotograma(tl, { t, plato, camara, THREE }) {
      let g = plato.piezas.acto4_lupa_gr;
      if (!g) { g = plato.pon(['acto4_lupa', { id: 'acto4_lupa_gr', radio: 0.2 }]); plato.reposo?.(g, { visible: false }); }
      g = plato.piezas.acto4_lupa_gr || g;
      const a = T('p146'), k = suave(t, 'p146', 'p154');
      const fin = suave(t, 'p152', 'p154');
      const vuelta = (t - a) * 5.0, r = 0.09 * (1 - fin);
      // punto sobre la pantalla (z -3,45) donde queremos el aro; la lupa se pone delante, en la línea de la cámara
      const objetivo = new THREE.Vector3(-0.2 + 0.9 * k + Math.cos(vuelta) * r * 1.6, 1.61 + Math.sin(vuelta) * r, -3.45);
      const f = 0.68, s = f * 0.8 * (1 + 0.12 * Math.sin(Math.PI * fin));
      const pos = camara.position.clone().lerp(objetivo, f);
      g.visible = true;
      g.position.copy(pos);
      g.scale.setScalar(s);
      const mano = anclaDe('astronomo', 'manoDer');
      const dx = (mano[0] - pos.x) / s, dy = (mano[1] - pos.y) / s, L = Math.hypot(dx, dy) || 1;
      const m = g.userData.partes?.mango;
      if (m) {
        m.rotation.z = Math.atan2(dy, dx);
        m.scale.x = Math.max(0.1, L - 0.2);
        m.position.set(0.2 * dx / L, 0.2 * dy / L, 0);
      }
    },
  },

  // 21 · p155→p170 · «Es como un medidor de luz que marca de más: alguien está colgado de tu cable.»
  {
    plato: 'casa', de: 'p155', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { pos: [0.95, 1.7, 4.2], mira: [0.95, 1.7, -0.4], focal: 28, empuje: 0.04 },
      { t: 'p162', pos: [1.0, 2.5, 4.6], mira: [1.0, 3.0, 0.2], focal: 28, dur: 0.6, empuje: 0.03 },
    ],
    actores: {
      astronomo: { en: [0.3, 0, 0.9], mira: 'der', pose: 'senalar', expresion: 'serio', acciones: [{ t: 'p162', expresion: 'sorpresa', cara: [0.4, 0.8] }] },
      intruso: {
        en: [1.0, 1.95, 0.25], pose: 'arriba', expresion: 'miedo', visible: false,
        acciones: [{ t: 'p162', visible: true }, { t: 'p164', tiembla: true, dur: 1.2 }],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'intruso', t: 'p164', hasta: 'p166f' },
      { tipo: 'chispas', en: 'cable_medio', t: 'p164', dur: 1.0 },
    ],
  },
];
