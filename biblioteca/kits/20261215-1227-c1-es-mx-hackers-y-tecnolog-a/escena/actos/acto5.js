// acto5 — el remate (planos 19-24, p178 a p228)
import '../piezas/acto5-carta.js';
import { rampa, suave, lleva, anclaDe, porCamino, esconde } from '../ayudas.js';

// La carta (pieza propia): se crea la primera vez que hace falta y queda oculta en reposo.
function carta(plato, piezas) {
  if (!plato.piezas.acto5_carta_a) {
    const c = plato.pon(['acto5_carta', { en: [0, -5, 0], id: 'acto5_carta_a' }]);
    plato.reposo(c, { visible: false });
  }
  return plato.piezas.acto5_carta_a;
}

export default [
  // 19 — amanecer en el sótano: 13.504
  { plato: 'sotano', de: 'p178', transicion: 'fundido',
    luz: { base: 'amanecer', sol: { az: 20, el: 34, fuerza: 1.25 }, puntuales: 0.8 },
    camara: [
      { pos: [0.1, 1.3, 2.8], mira: [-0.1, 0.9, -1.2], focal: 26 },
      { t: 'p186', pos: [0.1, 1.25, 2.3], mira: [-0.1, 0.95, -1.2], focal: 26, mov: 'suave', dur: 1.8 },
    ],
    actores: {
      melena: { en: [-0.45, 0, -0.9], mira: 'der', pose: 'celebrar', expresion: 'risa', habla: false,
        acciones: [{ t: 'p187', salta: 0.12, dur: 0.4 }, { t: 'p189', pose: 'senalar', expresion: 'contento' }] },
      gafas: { en: [0.65, 0, -0.9], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p184', pose: 'celebrar', expresion: 'risa' }, { t: 'p188', salta: 0.12, dur: 0.4 }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.25, 1.0, -1.7], t: 'p186', dur: 1.6 },
      { tipo: 'brillos', sobre: 'gafas', t: 'p188', dur: 1.2 },
    ] },

  // 20 — la prensa: flash, barrido de entrada
  { plato: 'prensa', de: 'p190', transicion: 'barrido',
    camara: [
      { a: [0.0, 1.1, -1.2], alto: 3.8, lado: -48, altura: 7, focal: 35 },
      { t: 'p196', a: [0.0, 1.1, -1.2], alto: 3.3, lado: -40, altura: 7, focal: 35, mov: 'suave', dur: 1.5 },
    ],
    multitudes: ['de_pie'],
    actores: {
      melena: { en: [-0.55, 0.5, -1.5], mira: 'der', pose: 'arriba', expresion: 'orgulloso', objeto: 'pergamino', mano: 'der',
        acciones: [{ t: 'p193', pose: 'arriba', expresion: 'contento' }, { t: 'p196', pose: 'senalar', expresion: 'orgulloso' }] },
      reportera: { en: [0.7, 0, -0.7], mira: 'izq', pose: 'sostener', expresion: 'sorpresa', objeto: 'libro',
        acciones: [{ t: 'p194', expresion: 'contento', bote: true }, { t: 'p197', pose: 'abajo', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'destello', en: [2.4, 1.5, -0.2], t: 'p195', dur: 0.4 },
      { tipo: 'destello', en: [-1.6, 1.4, -0.3], t: 'p197+0.15', dur: 0.4 },
      { tipo: 'destello', en: [2.4, 1.5, -0.2], t: 'p198+0.1', dur: 0.4 },
    ] },

  // 21 — el funcionario, pálido ante el cartel
  { plato: 'correos', de: 'p200', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { pos: [-1.2, 1.3, 2.6], mira: [-1.45, 1.3, -1.5], focal: 35, empuje: 0.04 },
      { t: 'p203', pos: [-1.1, 1.4, 1.0], mira: [-1.0, 1.4, -1.2], focal: 35, mov: 'suave', dur: 1.2 },
    ],
    actores: {
      funcionario: { en: [-0.9, 0, -1.2], mira: 'der', pose: 'abajo', expresion: 'miedo',
        acciones: [{ t: 'p201', tiembla: true, dur: 1.2 }, { t: 'p204', expresion: 'nervioso', cara: [0.2, 0.5] }] },
    },
    efectos: [{ tipo: 'sudor', sobre: 'funcionario', t: 'p203', hasta: 'p205f' }] },

  // 22 — rescata la carta de la papelera y la lee con lupa
  { plato: 'correos', de: 'p206', luz: 'amanecer',
    camara: [
      { pos: [1.0, 1.25, 2.1], mira: [1.2, 1.0, -1.2], focal: 38, empuje: 0.04 },
      { t: 'p211', pos: [1.0, 1.4, 0.6], mira: [1.0, 1.35, -1.3], focal: 38, mov: 'rafaga', dur: 0.5 },
    ],
    actores: {
      funcionario: { en: [1.0, 0, -1.3], mira: 'der', pose: 'pensar', expresion: 'nervioso', objeto: 'lupa', mano: 'der',
        acciones: [
          { t: 'p207', agacha: true },
          { t: 'p208+0.3', agacha: false, expresion: 'asco', mira: 'izq' },
          { t: 'p212', expresion: 'dolor', pose: 'sostener' },
        ] },
    },
    efectos: [{ tipo: 'polvo', en: [1.5, 0.5, -1.0], t: 'p207' }, { tipo: 'exclamacion', sobre: 'funcionario', t: 'p213' }],
    alFotograma(_, { t, plato, piezas, camara }) {
      const c = carta(plato, piezas);
      const sube = suave(t, 'p207', 'p208+0.5');
      const mano = anclaDe('funcionario', 'manoIzq');
      const pap = [1.5, 0.75, -0.9];
      const alta = [mano[0], mano[1] + 0.22, mano[2] + 0.05];
      const p = sube < 1 ? porCamino([pap, [1.7, 1.2, -0.8], alta], sube) : alta;
      lleva(c, p, { camara, acerca: 0.1, gira: [0, 0, -10 + 5 * Math.sin(t * 6)], escala: 1.3 + 0.8 * suave(t, 'p209', 'p211') });
    } },

  // 23 — el cartel se parte y cae; la carta vuela
  { plato: 'correos', de: 'p215', luz: 'amanecer', transicion: 'corte',
    camara: [
      { a: [-1.0, 1.3, -2.0], alto: 4.8, focal: 30, lado: 0, empuje: 0.03 },
      { t: 'p217', a: [-1.2, 1.3, -2.0], alto: 5.2, focal: 30, lado: -6, mov: 'rafaga', dur: 0.4 },
    ],
    sacudidas: [{ t: 'p217', fuerza: 1.8 }, { t: 'p217+0.45', fuerza: 0.9 }],
    actores: {
      funcionario: { en: [-0.9, 0, -1.2], mira: 'der', pose: 'sostener', expresion: 'miedo', objeto: 'lupa', mano: 'der',
        acciones: [{ t: 'p217', pose: 'arriba', expresion: 'grito', tiembla: true, dur: 1.4, objeto: null }, { t: 'p220', pose: 'taparse', expresion: 'dolor' }] },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'funcionario', t: 'p217', dur: 1.8 },
      { tipo: 'polvo', en: [-1.9, 0.1, -2.7], t: 'p217+0.5' },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      const izq = piezas.cartel.userData.partes.mitad_izq, der = piezas.cartel.userData.partes.mitad_der;
      const k = rampa(t, 'p217', 'p217+0.6');
      const g = Math.min(1, rampa(t, 'p217', 'p218+0.2'));
      const cae = Math.min(1.3, 2.2 * g * g * 1.0 + 0.0);
      izq.rotation.z = 0.15 * Math.sin(Math.min(t, 1e9) * 40) * (1 - k) * (k > 0 ? 1 : 0) + k * 0.9;
      izq.position.y -= cae; izq.position.x -= k * 0.25;
      der.rotation.z = -k * 0.7;
      der.position.y -= Math.min(1.45, 2.8 * g * g); der.position.x += k * 0.3;
      // la carta, desde la mano, vuela hacia arriba y se va
      const c = carta(plato, piezas);
      const vuelo = rampa(t, 'p217', 'p220');
      const mano = anclaDe('funcionario', 'manoIzq');
      const p = vuelo <= 0 ? mano : porCamino([mano, [-0.6, 2.0, -0.8], [-1.4, 2.7, -0.8], [-2.2, 3.5, -0.8]], vuelo);
      lleva(c, p, { camara, acerca: 0.1, gira: [0, 0, 20 + vuelo * 540], escala: 1.2 + 0.6 * (1 - vuelo) });
    } },

  // 24 — el relé pulsa la última tecla; el club ríe de fondo
  { plato: 'sotano', de: 'p222', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { pos: [-0.4, 1.3, -0.3], mira: [0.2, 0.85, -1.65], focal: 35, empuje: 0.04 },
      { t: 'p226', pos: [0, 1.35, 2.7], mira: [0, 1.0, -1.5], focal: 24, mov: 'suave', dur: 0.7 },
    ],
    actores: {
      melena: { en: [-0.95, 0, -1.0], mira: 'der', pose: 'celebrar', expresion: 'risa', habla: false,
        acciones: [{ t: 'p226', salta: 0.15, dur: 0.4 }] },
      gafas: { en: [0.95, 0, -1.0], mira: 'izq', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p227', salta: 0.15, dur: 0.4 }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 1.0, -1.6], t: 'p224' },
      { tipo: 'chispas', en: [0.1, 0.85, -1.62], t: 'p225+0.1', n: 8 },
      { tipo: 'brillos', en: [-1.25, 1.1, -1.7], t: 'p226', dur: 1.8 },
    ] },
];
