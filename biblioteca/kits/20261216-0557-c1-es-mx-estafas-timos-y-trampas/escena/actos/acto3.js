// acto3 — planos 11-16: la pizarra del escriba (de noche): el mecanismo de nueve meses. 28,4–42,4 s.
import { suave, esconde, T as w } from '../ayudas.js';


export default [
  // 11 · «Verás, una teoría seria dice que lo calcularon, aunque nadie lo ha probado»
  { plato: 'calculo', de: 'p96', transicion: 'fundido',
    camara: [
      { a: 'obispo', plano: 'medio', lado: -6, focal: 35 },
      { t: 'p104', a: [-2.0, 1.9, -3.4], alto: 3.6, focal: 35, mov: 'suave', dur: 0.9 },
    ],
    actores: {
      obispo: { en: 'obispo', mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [{ t: 'p104', expresion: 'guino', pose: 'senalar' }] },
    },
    efectos: [{ tipo: 'bombilla', sobre: 'obispo', t: 'p100' }, { tipo: 'interrogacion', sobre: 'obispo', t: 'p105', hasta: 'p108f' }],
    alFotograma: (tl, { piezas }) => { esconde(piezas.calendario_dic); } },

  // 12 · «Según ella, creían que su vida empezó»
  { plato: 'calculo', de: 'p109',
    camara: [
      { pos: [-2.0, 2.1, 1.2], mira: [-2.0, 1.9, -3.3], focal: 22 },
    ],
    actores: {
      obispo: { en: [-2.8, 0, -2.9], mira: 'izq', pose: 'senalar', expresion: 'contento' },
    },
    efectos: [{ tipo: 'brillos', en: 'punto_ini', t: 'p115', dur: 1.2 }],
    alFotograma: (tl, { piezas }) => { esconde(piezas.calendario_dic); } },

  // 13 · «y terminó el mismo día, un veinticinco de marzo» (la bolita roja llega a la verde)
  { plato: 'calculo', de: 'p116',
    camara: [
      { pos: [-2.0, 2.1, 1.2], mira: [-2.0, 1.9, -3.3], focal: 22 },
    ],
    actores: {
      obispo: { en: [-2.8, 0, -2.9], mira: 'izq', pose: 'senalar', expresion: 'contento',
        acciones: [{ t: 'p123', pose: 'celebrar', expresion: 'orgulloso' }] },
    },
    efectos: [{ tipo: 'destello', en: 'punto_ini', t: 'p123' }],
    alFotograma: (tl, { t, piezas }) => {
      esconde(piezas.calendario_dic);
      const f = piezas.punto_fin; if (!f) return;
      const k = suave(t, w('p119'), w('p121'));
      f.position.x = -0.6 + (-3.4 - -0.6) * k; f.position.y = 2.3 - 0.0 * k; f.position.z = -3.3 + 0.12 * k;
    } },

  // 14 · «Así que bastaba sumar nueve meses» (nueve hojas del calendario que vuelan)
  { plato: 'calculo', de: 'p125',
    camara: [
      { pos: [1.4, 1.5, 0.4], mira: [2.6, 1.5, -3.4], focal: 38 },
      { t: 'p130', pos: [1.9, 1.5, -0.4], mira: [2.7, 1.5, -3.4], focal: 38, mov: 'suave', dur: 1.4 },
    ],
    actores: {
      obispo: { en: [1.5, 0, -2.5], mira: 'der', pose: 'frotar', expresion: 'serio',
        acciones: [{ t: 'p129', expresion: 'contento' }] },
    },
    efectos: [{ tipo: 'velocidad', en: [2.85, 1.7, -3.1], t: 'p126', dur: 2.0 }],
    alFotograma: (tl, { t, piezas }) => {
      esconde(piezas.calendario_dic);
      const cal = piezas.calendario; if (!cal) return;
      for (let i = 0; i < 9; i++) {
        const h = cal.userData.partes && cal.userData.partes['hoja' + i]; if (!h) continue;
        const t0 = w('p126') + i * 0.2;
        h.rotation.x = -3.0 * suave(t, t0, t0 + 0.28);
      }
    } },

  // 15 · «igual que el doctor con una fecha de parto» (aparece el doctor)
  { plato: 'calculo', de: 'p133',
    camara: [
      { pos: [2.55, 1.5, 1.2], mira: [2.55, 1.5, -3.0], focal: 24 },
      { t: 'p136', pos: [2.6, 1.5, 0.6], mira: [2.6, 1.5, -3.0], focal: 28, mov: 'suave', dur: 1.0 },
    ],
    actores: {
      obispo: { en: [1.85, 0, -2.4], mira: 'der', pose: 'alto', expresion: 'contento',
        acciones: [{ t: 'p134', expresion: 'sorpresa', pose: 'encoger' }] },
      doctor: { en: [3.15, 0, -2.4], mira: 'izq', pose: 'senalar', expresion: 'contento', objeto: 'pergamino', visible: false,
        acciones: [{ t: 'p134', visible: true, bote: true }] },
    },
    efectos: [{ tipo: 'polvo', en: [3.15, 0, -2.4], t: 'p134' }, { tipo: 'exclamacion', sobre: 'obispo', t: 'p134' }],
    alFotograma: (tl, { piezas }) => { esconde(piezas.calendario); piezas.calendario_dic.visible = true; } },

  // 16 · «Y el veinticinco de diciembre habría salido solito»
  { plato: 'calculo', de: 'p140',
    camara: [
      { pos: [2.5, 1.5, 0.6], mira: [2.8, 1.5, -3.4], focal: 26 },
      { t: 'p144', pos: [2.6, 1.5, 0.2], mira: [2.8, 1.5, -3.4], focal: 26, mov: 'suave', dur: 1.2 },
    ],
    actores: {
      obispo: { en: [1.9, 0, -2.6], mira: 'der', pose: 'jarras', expresion: 'pillo',
        acciones: [{ t: 'p145', expresion: 'guino', pose: 'alto' }] },
    },
    efectos: [{ tipo: 'brillos', en: [2.85, 1.2, -3.2], t: 'p146', dur: 1.5 }, { tipo: 'notas', sobre: 'obispo', t: 'p145' }],
    alFotograma: (tl, { piezas }) => { esconde(piezas.calendario); piezas.calendario_dic.visible = true; } },
];
