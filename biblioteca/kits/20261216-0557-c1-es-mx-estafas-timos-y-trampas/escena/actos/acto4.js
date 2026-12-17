// acto4 — planos 17-23: el monasterio, el palacio de Herodes y el remate en la fiesta. 42,4–61,5 s.
import { suave, esconde, rampa, T as w } from '../ayudas.js';

export default [
  // 17 · «Pero el año tampoco cuadra: un monje llamado Dionisio inventó el año uno»
  { plato: 'monasterio', de: 'p148', transicion: 'fundido',
    camara: [
      { a: 'monje', plano: 'medio', focal: 35 },
      { t: 'p157', a: 'cartel_ano1', alto: 2.6, focal: 38, dur: 0.3 },
    ],
    actores: {
      monje: { en: 'monje', mira: 'der', pose: 'ofrecer', expresion: 'orgulloso', objeto: 'pergamino' },
    },
    efectos: [{ tipo: 'brillos', en: 'cartel', t: 'p159', dur: 1.5 }] },

  // 18 · «contando desde la venida de Cristo»
  { plato: 'monasterio', de: 'p161',
    camara: [
      { a: 'monje', plano: 'primer', focal: 40 },
      { t: 'p164', a: 'estrella', alto: 2.4, focal: 38, mov: 'suave', dur: 0.9 },
    ],
    actores: {
      monje: { en: 'monje', mira: 'der', pose: 'pensar', expresion: 'contento' },
    },
    efectos: [{ tipo: 'brillos', en: 'estrella', t: 'p165', dur: 1.5 }] },

  // 19 · «Solo que el rey Herodes, el de su nacimiento, murió»
  { plato: 'palacio', de: 'p167', transicion: 'fundido',
    camara: [
      { a: 'herodes', plano: 'medio', focal: 35 },
      { t: 'p175', a: [0.8, 0.9, -2.6], alto: 3.6, focal: 32, dur: 0.3 },
    ],
    actores: {
      herodes: { en: 'herodes', mira: 'der', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p171', expresion: 'miedo' }, { t: 'p175', expresion: 'dolor', pose: 'taparse' }, { t: 'p176', cae: 'atras' }] },
    },
    efectos: [{ tipo: 'estrellas', sobre: 'herodes', t: 'p176', dur: 1.4 }, { tipo: 'polvo', en: [0, 0, -3.0], t: 'p176' }],
    sacudidas: [{ t: 'p176', fuerza: 1.6 }] },

  // 20 · «según casi todos los historiadores, cuatro años antes de ese año uno»
  { plato: 'palacio', de: 'p177',
    camara: [
      { pos: [2.8, 1.4, 0.8], mira: [2.8, 1.3, -3.3], focal: 30 },
      { t: 'p183', pos: [5.2, 1.4, 0.8], mira: [5.2, 1.3, -3.3], focal: 30, mov: 'suave', dur: 2.4 },
    ],
    actores: {
      monje: { en: [5.4, 0, -2.2], mira: 'izq', pose: 'senalar', expresion: 'sorpresa', objeto: 'pergamino', visible: false,
        acciones: [{ t: 'p184', visible: true, bote: true }] },
    },
    efectos: [
      { tipo: 'humo', en: [3.2, 1.5, -3.3], t: 'p182', dur: 1.2 }, { tipo: 'humo', en: [3.9, 1.5, -3.3], t: 'p183', dur: 1.2 },
      { tipo: 'humo', en: [4.6, 1.5, -3.3], t: 'p184', dur: 1.2 }, { tipo: 'humo', en: [5.3, 1.5, -3.3], t: 'p185', dur: 1.2 },
    ],
    alFotograma: (tl, { t, piezas }) => {
      [['vela1', 'p182'], ['vela2', 'p183'], ['vela3', 'p184'], ['vela4', 'p185']].forEach(([id, p]) => {
        const l = piezas[id] && piezas[id].userData.partes && piezas[id].userData.partes.llama;
        if (l && t >= w(p)) l.visible = false;
      });
    } },

  // 21 · «Así que el monje que contó los años se pasó por varios»
  { plato: 'monasterio', de: 'p189', transicion: 'fundido',
    camara: [
      { a: 'monje', plano: 'primer', focal: 40, balanceo: 3 },
      { t: 'p195', a: 'abaco', alto: 2.0, focal: 38, balanceo: -5, mov: 'suave', dur: 0.8 },
    ],
    actores: {
      monje: { en: 'monje', mira: 'der', pose: 'encoger', expresion: 'nervioso',
        acciones: [{ t: 'p195', expresion: 'asco' }] },
    },
    efectos: [{ tipo: 'sudor', sobre: 'monje', t: 'p190', hasta: 'p196' }, { tipo: 'estrellas', sobre: 'monje', t: 'p197', dur: 1.0 }],
    alFotograma: (tl, { t, piezas }) => {
      const c = piezas.cartel_ano1; if (c) c.rotation.z = 0.35 * suave(t, w('p191'), w('p193'));
      const a = piezas.abaco; if (!a || !a.userData.partes) return;
      for (let i = 0; i < 30; i++) {
        const q = a.userData.partes['cuenta' + i]; if (!q) continue;
        const d = Math.max(0, t - (w('p194') + (i % 6) * 0.05 + Math.floor(i / 6) * 0.03));
        q.position.y -= Math.min(0.5 * 9.8 * d * d, 0.7); q.rotation.z += d * 3 * (i % 2 ? 1 : -1);
      }
    } },

  // 22 · «El cumpleaños más famoso del mundo» (vuelve la fiesta, ahora de amanecer)
  { plato: 'fiesta', de: 'p201', transicion: 'fundido', luz: 'amanecer',
    camara: [
      { pos: [0.3, 1.5, 5.6], mira: [0, 1.5, -1.6], focal: 24 },
    ],
    actores: {
      obispo: { en: [-0.9, 0, 1.7], mira: 'der', pose: 'celebrar', expresion: 'risa' },
    },
    efectos: [{ tipo: 'notas', sobre: 'obispo', t: 'p201' }, { tipo: 'corazones', en: 'pastel', t: 'p203', dur: 1.4 }] },

  // 23 · «un día quizá sacado de una cuenta, y un año que no cuadra»
  { plato: 'fiesta', de: 'p208', luz: 'amanecer',
    camara: [
      { pos: [0.0, 2.3, -0.4], mira: [0, 1.8, -3.45], focal: 24 },
      { t: 'p212', pos: [0.1, 2.2, -0.75], mira: [0, 1.85, -3.45], focal: 24, mov: 'suave', dur: 1.6 },
    ],
    actores: {
      obispo: { en: [-0.75, 0, -2.65], mira: 'der', pose: 'alto', expresion: 'sospecha',
        acciones: [{ t: 'p214', expresion: 'guino', pose: 'encoger' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'obispo', t: 'p217', hasta: 'p219f' }],
    alFotograma: (tl, { t, piezas }) => { const c = piezas.calendario && piezas.calendario.userData.partes; if (c && c.preguntas) { const q = t >= w('p215'); c.normal.visible = !q; c.preguntas.visible = q; } } },
];
