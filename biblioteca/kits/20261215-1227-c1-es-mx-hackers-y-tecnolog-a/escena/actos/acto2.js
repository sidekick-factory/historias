// acto2 — la burla y la noche (planos 7-11, p52-p109)
import './../piezas/acto2-carta.js';
import { rampa, suave, anclaDe, lleva, porCamino, esconde } from '../ayudas.js';

export default [
  // ---- 7 · el funcionario se ríe con la carta en la mano (correos, día)
  { plato: 'correos', de: 'p52', luz: 'dia',
    camara: [
      { a: 'funcionario', alto: 1.7, lado: 10, focal: 40, apunta: 0.62, empuje: 0.02 },
      { t: 'p55', a: 'funcionario', plano: 'medio', lado: -12, focal: 40, empuje: 0.05 },
    ],
    actores: {
      funcionario: { en: 'funcionario', mira: 'der', pose: 'sostener', objeto: 'pergamino', mano: 'der', expresion: 'risa',
        habla: ['p52', 'p58'],
        acciones: [
          { t: 'p52', bote: true }, { t: 'p53+0.1', bote: true }, { t: 'p54', bote: true },
          { t: 'p56', expresion: 'orgulloso', pose: 'jarras', bote: true },
          { t: 'p57+0.1', expresion: 'enfado' },
        ] },
    },
    efectos: [{ tipo: 'enfado', junto: 'funcionario', t: 'p57', dir: 1 }],
  },

  // ---- 8 · tira la carta a la papelera
  { plato: 'correos', de: 'p59', luz: 'dia',
    camara: [
      { a: 'funcionario', plano: 'americano', lado: 0, focal: 35, empuje: 0.04 },
      { t: 'p63', a: [0.8, 0, -1.1], alto: 3.7, apunta: 0.86, lado: -4, focal: 35, empuje: 0.02 },
    ],
    actores: {
      funcionario: { en: [0.2, 0, -1.2], mira: 'der', pose: 'sostener', objeto: 'pergamino', mano: 'der', expresion: 'orgulloso',
        habla: ['p59', 'p62f'],
        acciones: [
          { t: 'p59', bote: true },
          { t: 'p60', expresion: 'risa', bote: true },
          { t: 'p63', pose: 'abajo', expresion: 'orgulloso' },
          { t: 'p64', pose: 'empujar', objeto: null, bote: true },
          { t: 'p66', pose: 'jarras', expresion: 'contento' },
        ] },
    },
    efectos: [{ tipo: 'polvo', en: [1.5, 0.75, -1.0], t: 'p66+0.2', escala: 1.2 }],
    alFotograma(_, { t, piezas, plato, camara }) {
      if (!piezas.acto2_carta) {
        const c = plato.pon(['acto2_carta', { id: 'acto2_carta' }]);
        plato.reposo(c, { visible: false });
      }
      const k = rampa(t, 'p64', 'p66+0.2');
      if (k <= 0) { esconde(piezas.acto2_carta); return; }
      const mano = anclaDe('funcionario', 'manoDer');
      const pos = porCamino([mano, [0.85, 1.25, -1.1], [1.5, 0.9, -1.0], [1.5, 0.55, -1.0]], k);
      lleva(piezas.acto2_carta, pos, { gira: [k * 280, k * 200, k * 120] });
      if (k >= 1) esconde(piezas.acto2_carta);   // ya dentro de la papelera
    },
  },

  // ---- 9 · de noche en el sótano: la clave de un banco
  { plato: 'sotano', de: 'p67', luz: 'noche', transicion: 'fundido',
    camara: [
      { a: ['melena', 'gafas'], alto: 2.6, apunta: 0.5, focal: 28, empuje: 0.04 },
      { t: 'p79', a: [0, 0, -1.3], alto: 1.9, apunta: 0.54, focal: 35, mov: 'rafaga', empuje: 0.03 },
    ],
    actores: {
      melena: { en: [-0.75, 0, -0.9], mira: 'der', pose: 'sostener', objeto: 'llave', mano: 'der', expresion: 'codicia',
        acciones: [{ t: 'p67', bote: true }, { t: 'p71', expresion: 'pillo' }, { t: 'p76', bote: true }, { t: 'p79', pose: 'alto', bote: true }] },
      gafas: { en: [0.75, 0, -0.9], mira: 'izq', pose: 'celebrar', expresion: 'contento',
        acciones: [{ t: 'p68', bote: true }, { t: 'p72', expresion: 'pillo', pose: 'senalar' }, { t: 'p76', bote: true }] },
    },
    efectos: [{ tipo: 'brillos', en: [0, 1.1, -1.5], t: 'p80', dur: 1.2, escala: 1.3 }],
  },

  // ---- 10 · el programa y el relé que pulsa la tecla
  { plato: 'sotano', de: 'p83', luz: 'noche',
    camara: [
      { a: ['melena', 'gafas'], alto: 2.6, apunta: 0.5, focal: 28, empuje: 0.03 },
      { t: 'p91', a: 'rele', alto: 0.8, lado: -25, altura: 12, focal: 40, desplaza: [0, 0.16], mov: 'rafaga', empuje: 0.02 },
    ],
    actores: {
      melena: { en: [-0.5, 0, -1.0], mira: 'der', pose: 'teclear', expresion: 'pensativo',
        acciones: [{ t: 'p87', expresion: 'contento', bote: true }] },
      gafas: { en: [0.85, 0, -0.95], mira: 'izq', pose: 'cruzados', expresion: 'pillo',
        acciones: [{ t: 'p90', expresion: 'guino', bote: true }] },
    },
    efectos: [{ tipo: 'chispas', en: 'rele', t: 'p94', desplaza: [-0.27, 0.05, 0.05], escala: 0.5 }],
  },

  // ---- 11 · la pantalla: HASPA, con los dos mirándola
  { plato: 'sotano', de: 'p99', luz: 'noche',
    camara: [
      { a: [0, 0, -1.3], alto: 3.1, apunta: 0.58, focal: 35, empuje: 0.04 },
    ],
    actores: {
      melena: { en: [-0.62, 0, -1.0], mira: 'der', pose: 'senalar', expresion: 'contento',
        acciones: [{ t: 'p103', bote: true }, { t: 'p107', expresion: 'pillo' }] },
      gafas: { en: [0.62, 0, -1.0], mira: 'izq', pose: 'frotar', expresion: 'contento',
        acciones: [{ t: 'p101', bote: true }, { t: 'p106', expresion: 'risa' }] },
    },
    efectos: [{ tipo: 'brillos', en: [0, 1.0, -1.5], t: 'p100', dur: 2.5, escala: 1.4 }],
  },
];
