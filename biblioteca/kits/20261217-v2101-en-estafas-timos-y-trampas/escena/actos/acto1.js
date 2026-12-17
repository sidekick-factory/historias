// acto1 — planos 1-6: la fiesta (gancho) y el taller de copistas (situación, burla, primeras fechas). 0,0–17,8 s.
import { suave, esconde, T as w } from '../ayudas.js';

const ESC = ['cartel_mayo', 'cartel_abril', 'cartel_enero', 'cartel_marzo'];
const guarda = (...quedan) => (tl, { piezas }) => { for (const id of ESC) if (!quedan.includes(id)) esconde(piezas[id]); };

export default [
  // 1 · «Cada veinticinco de diciembre celebran el cumpleaños de Jesús»
  { plato: 'fiesta', de: 0,
    camara: [
      { pos: [0.3, 1.4, 4.4], mira: [0, 1.9, -1.8], focal: 24 },
      { t: 'p5', pos: [0.2, 1.3, 2.9], mira: [0, 2.0, -2.0], focal: 24, mov: 'suave', dur: 1.6 },
    ],
    actores: {
      obispo: { en: [-0.9, 0, 1.7], mira: 'der', pose: 'alto', expresion: 'risa',
        acciones: [{ t: 'p4', pose: 'celebrar' }] },
    },
    efectos: [{ tipo: 'notas', sobre: 'obispo', t: 0 }, { tipo: 'brillos', en: 'pastel', t: 'p6', dur: 1.5 }] },

  // 2 · «y nadie sabe qué día nació»
  { plato: 'fiesta', de: 'p9', transicion: 'destello',
    camara: [
      { pos: [0.0, 2.3, -0.4], mira: [0, 1.8, -3.45], focal: 24 },
      { t: 'p11', pos: [0.1, 2.2, -0.75], mira: [0, 1.85, -3.45], focal: 24, mov: 'suave', dur: 1.2 },
    ],
    actores: {
      obispo: { en: [-1.0, 0, -2.65], mira: 'der', pose: 'rascar', expresion: 'pensativo',
        acciones: [{ t: 'p12', expresion: 'sorpresa', pose: 'encoger' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'obispo', t: 'p12', hasta: 'p14f' }],
    alFotograma: (tl, { t, piezas }) => { const c = piezas.calendario && piezas.calendario.userData.partes; if (c && c.preguntas) { const q = t >= w('p12'); c.normal.visible = !q; c.preguntas.visible = q; } } },

  // 3 · «Resulta que dos Evangelios cuentan su nacimiento, pero ninguno apunta la fecha»
  { plato: 'escritorio', de: 'p15', transicion: 'fundido',
    camara: [
      { a: [-0.5, 1.2, -0.8], alto: 4.6, altura: 14, focal: 35 },
      { t: 'p23', a: 'libro_a', plano: 'primer', altura: 42, focal: 35, mov: 'suave', dur: 0.9 },
    ],
    actores: {
      sabio: { en: 'sabio', mira: 'der', pose: 'senalar', expresion: 'contento',
        acciones: [{ t: 'p23', pose: 'pensar', expresion: 'pensativo' }] },
    },
    efectos: [{ tipo: 'interrogacion', en: [-0.68, 1.4, -1.0], t: 'p26', hasta: 'p28f' }],
    alFotograma: guarda() },

  // 4 · «Y un maestro famoso decía: ¿Cumpleaños? Eso es cosa de faraones y de reyes crueles»
  { plato: 'escritorio', de: 'p30',
    camara: [
      { a: 'maestro', plano: 'medio', focal: 35 },
      { t: 'p38', a: [2.5, 1.8, -3.5], alto: 3.4, focal: 35, dur: 0.25 },
      { t: 'p40', a: 'maestro', plano: 'medio', focal: 35, dur: 0.25 },
    ],
    actores: {
      maestro: { en: 'maestro', mira: 'izq', pose: 'senalar', expresion: 'serio', habla: ['p34', 'p41f'],
        acciones: [{ t: 'p34', expresion: 'enfado' }] },
      sabio: { en: [1.2, 0, 1.5], mira: 'der', expresion: 'neutro',
        acciones: [{ t: 'p34', expresion: 'miedo', pose: 'taparse' }] },
    },
    efectos: [{ tipo: 'enfado', junto: 'maestro', t: 'p34' }, { tipo: 'exclamacion', sobre: 'sabio', t: 'p35' }],
    sacudidas: [{ t: 'p34', fuerza: 1.2 }],
    alFotograma: guarda() },

  // 5 · «Pero la gente quería un día, y cada quien puso el suyo»
  { plato: 'escritorio', de: 'p42',
    camara: [
      { a: ['fulano', 'mengano', 'zutano'], plano: 'conjunto', focal: 35 },
      { t: 'p47', a: ['fulano', 'mengano', 'zutano'], plano: 'americano', focal: 35, mov: 'suave', dur: 1.2 },
    ],
    actores: {
      fulano: { en: 'fulano', mira: 'der', pose: 'alto', expresion: 'enfado', acciones: [{ t: 'p45', expresion: 'grito' }] },
      mengano: { en: 'mengano', mira: 'izq', pose: 'alto', expresion: 'risa', acciones: [{ t: 'p48', expresion: 'enfado' }] },
      zutano: { en: 'zutano', mira: 'izq', pose: 'alto', expresion: 'nervioso', acciones: [{ t: 'p43', expresion: 'enfado' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'fulano', t: 'p45' }, { tipo: 'enfado', junto: 'zutano', t: 'p47', dir: -1 }],
    alFotograma: guarda() },

  // 6 · «Un sabio de Alejandría anotó que unos decían el veinte de mayo»
  { plato: 'escritorio', de: 'p52', transicion: 'barrido',
    camara: [
      { a: 'sabio', plano: 'medio', lado: 8, focal: 35 },
      { t: 'p58', a: 'cartel_mayo', alto: 2.4, lado: -6, focal: 35, dur: 0.3 },
    ],
    actores: {
      sabio: { en: [-1.5, 0, -0.1], mira: 'izq', pose: 'teclear', expresion: 'contento', objeto: 'pergamino',
        acciones: [{ t: 'p59', pose: 'senalar', expresion: 'orgulloso' }] },
    },
    efectos: [{ tipo: 'brillos', en: [-2.8, 1.2, -0.3], t: 'p59', dur: 1.4 }],
    alFotograma: guarda('cartel_mayo') },
];
