// Acto 2 · la burla y la primera escalada (planos 5-8, p45-p81).
import { rampa } from '../ayudas.js';
import { sinProyecto } from './acto1.js';

const tiras = (piezas, t, desde, hasta) => {
  for (let k = 1; k <= 5; k++) {
    const p = piezas['tira' + k];
    if (p && p.userData.crece) p.userData.crece(rampa(t, desde + '+' + (k - 1) * 0.3, hasta));
  }
};

export default [
  // 5 · Somebody's inside, using his lab to sneak into army bases.
  { plato: 'base', de: 'p50', transicion: 'barrido',
    camara: [{ a: 'hacker', plano: 'conjunto', lado: 20, sigue: true }],
    actores: {
      hacker: { en: 'hacker', mira: 'der', expresion: 'pillo', agachado: true,
        acciones: [{ t: 'p50+0.1', anda: [0.6, 0, 2.0], dur: 1.5 }, { t: 'p57', anda: [0.5, 0, -1.6], dur: 1.3 }] },
      guardia: { en: 'guardia', mira: 'izq', expresion: 'dormido' },
    },
    efectos: [{ tipo: 'zetas', sobre: 'guardia', t: 'p50', hasta: 'p63' }] },

  // 6 · He calls the FBI. "Seventy-five cents? Call us when it's real money."
  { plato: 'fbi', de: 'p63', transicion: 'fundido', luz: 'dia',
    camara: [
      { a: 'agente', plano: 'medio', lado: -8 },
      { t: 'p68', a: ['agente', 'agente2'], plano: 'americano', lado: 0 },
    ],
    actores: {
      agente: { en: 'agente', mira: 'der', objeto: 'telefono', expresion: 'aburrido', habla: ['p66', 'p74f'],
        acciones: [{ t: 'p66', expresion: 'risa', bote: true }, { t: 'p72', tiembla: true, dur: 1.0 }] },
      agente2: { en: 'agente2', mira: 'izq', expresion: 'neutro',
        acciones: [{ t: 'p68', expresion: 'risa', pose: 'jarras', tiembla: true, dur: 1.2 }] },
    },
    efectos: [{ tipo: 'onda', junto: 'agente', t: 'p63' }, { tipo: 'notas', junto: 'agente2', t: 'p69', dir: 1 }] },

  // 7 · So he hooks a printer to every incoming line,
  { plato: 'laboratorio', de: 'p76', transicion: 'barrido', luz: 'noche',
    camara: [{ pos: [-0.5, 2.0, 3.8], mira: [4.2, 0.9, -0.3], focal: 28 }],
    actores: {
      astro: { en: [1.6, 0, 2.6], mira: 'der', expresion: 'nervioso',
        acciones: [{ t: 'p76+0.1', anda: [3.5, 0, 0.3], dur: 1.4 }, { t: 'p82', pose: 'empujar' }] },
    },
    efectos: [{ tipo: 'velocidad', sobre: 'astro', t: 'p77', hasta: 'p81' }],
    alFotograma(_, a) { sinProyecto(_, a); tiras(a.piezas, a.t, 'p77', 'p85f'); } },

  // 8 · recording every key the hacker types.
  { plato: 'laboratorio', de: 'p86', luz: 'noche',
    camara: [{ a: 'tira3', plano: 'primer', lado: -35, apunta: 0.75, empuje: 0.08 }],
    actores: {
      astro: { en: [3.75, 0, -1.25], mira: 'der', expresion: 'sorpresa' },
    },
    efectos: [{ tipo: 'chispas', en: [4.55, 0.95, -0.3], t: 'p86', escala: 0.5 }],
    alFotograma(_, a) {
      sinProyecto(_, a); const { t, piezas } = a;
      tiras(piezas, t, 'p67', 'p74');
      const p = piezas.tira3; if (p && p.userData.crece) p.userData.crece(0.15 + 0.85 * rampa(t, 'p86', 'p91f'));
    } },
];
