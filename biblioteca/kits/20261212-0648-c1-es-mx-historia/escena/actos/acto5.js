// Acto 5 (planos 22 a 25): Howe se queja, se va la flota y el coronel se ríe del fuerte de paja.
import { suave, rampa, pulso } from '../ayudas.js';

export default [
  // 22 · «Dicen que su general se quejó» — howe protesta con la lupa, primer lateral
  {
    plato: 'puerto', de: 'p189', luz: 'amanecer', transicion: 'corte',
    camara: [
      { a: 'howe', plano: 'medio', lado: 38, altura: 2, apunta: 0.6, focal: 42, empuje: 0.05 },
    ],
    actores: {
      howe: { en: 'howe', mira: 'izq', pose: 'senalar', expresion: 'enfado', objeto: 'lupa', mano: 'der', habla: ['p189', 'p194f'],
        acciones: [{ t: 'p192', bote: true, pose: 'jarras' }] },
    },
    efectos: [{ tipo: 'enfado', junto: 'howe', t: 'p190', dur: 1.2, dir: -1 }],
  },
  // 23 · «hicieron en una noche más que mi ejército en meses» — howe grita y golpea la baranda; el centinela se encoge
  {
    plato: 'puerto', de: 'p195', luz: 'amanecer', transicion: 'corte',
    camara: [
      { a: ['howe', 'centinela'], plano: 'medio', lado: -20, altura: -3, apunta: 0.55, focal: 38, empuje: 0.04 },
      { t: 'p200', a: 'howe', plano: 'primer', lado: -20, altura: -3, apunta: 0.75, focal: 42, dur: 0.5, mov: 'suave', empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p197', fuerza: 1.2 }],
    actores: {
      howe: { en: 'howe', mira: 'izq', pose: 'arriba', expresion: 'grito', objeto: 'lupa', mano: 'der', habla: ['p195', 'p204f'],
        acciones: [{ t: 'p195', bote: true }, { t: 'p198', pose: 'jarras', bote: true }, { t: 'p202', pose: 'arriba', bote: true }] },
      centinela: { en: [-0.3, 0.4, 2.4], mira: 'der', pose: 'encoger', expresion: 'miedo',
        acciones: [{ t: 'p197', bote: true }, { t: 'p201', tiembla: true, dur: 1.0 }] },
    },
    efectos: [{ tipo: 'sudor', sobre: 'howe', t: 'p201', hasta: 'p204f' }, { tipo: 'polvo', en: [0.2, 1.0, 2.0], t: 'p197', escala: 0.6 }],
  },
  // 24 · «Doce días después se van de Boston sin batalla» — los tres barcos se alejan
  {
    plato: 'puerto', de: 'p205', luz: 'dia', transicion: 'fundido',
    camara: [
      { pos: [-0.5, 2.0, 7], mira: [0.5, 1.2, -20], focal: 22, empuje: 0.01 },
      { t: 'p208', pos: [-0.5, 2.0, 7], mira: [-7, 1.2, -24], focal: 24, dur: 1.8, mov: 'suave', empuje: 0.01 },
    ],
    actores: {
      howe: { en: [-0.9, 0.4, 3.8], mira: 'der', pose: 'saludar', expresion: 'triste', habla: false,
        acciones: [{ t: 'p210', pose: 'abajo' }] },
    },
    efectos: [{ tipo: 'velocidad', en: [5, 2.2, -8], t: 'p207', dur: 1.8, escala: 4 }],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p206', 'p213f');
      const nave = (p, dx, dz, fase) => {
        if (!p) return;
        p.position.x += dx * k;
        p.position.z += dz * k;
        p.rotation.z += Math.sin(t * 2.2 + fase) * 0.025;
        p.position.y += Math.sin(t * 2.6 + fase) * 0.06;
      };
      nave(piezas.barco1, -30, -10, 0);
      nave(piezas.barco2, -36, -12, 1.5);
      nave(piezas.barco3, -42, -14, 3);
    },
  },
  // 25 · «el coronel se burló del fuerte de paja, y el lobo fue quien huyó» — el coronel ríe sobre el fuerte; la flota huye
  {
    plato: 'loma', de: 'p214', luz: 'dia', transicion: 'corte',
    camara: [
      { a: ['coronel', 'washington'], alto: 3.8, lado: 8, altura: -4, apunta: 0.5, focal: 40, empuje: 0.03 },
      { t: 'p222', pos: [1.0, 3.4, 3.5], mira: [1, 0.8, -44], focal: 38, dur: 0.35, empuje: 0.03 },
    ],
    actores: {
      coronel: { en: 'coronel', mira: 'der', pose: 'jarras', expresion: 'risa',
        acciones: [{ t: 'p217', pose: 'celebrar', bote: true }, { t: 'p221', bote: true }] },
      washington: { en: [-1.4, 0, 0.6], mira: 'der', pose: 'abajo', expresion: 'contento', miraA: 'coronel',
        acciones: [{ t: 'p219', pose: 'celebrar' }] },
    },
    efectos: [{ tipo: 'brillos', en: [0, 3.0, -2.5], t: 'p224', dur: 1.6, escala: 1.5 }],
    alFotograma(_, { t, piezas }) {
      const k = rampa(t, 'p214', 'p227f');
      const nave = (p, dx, dz, fase) => {
        if (!p) return;
        p.position.x += dx * k;
        p.position.z += dz * k;
        p.position.y += Math.sin(t * 2.4 + fase) * 0.08;
      };
      nave(piezas.barco1, -14, -3, 0);
      nave(piezas.barco2, -18, -4, 1.5);
      nave(piezas.barco3, -16, -3, 3);
    },
  },
];
