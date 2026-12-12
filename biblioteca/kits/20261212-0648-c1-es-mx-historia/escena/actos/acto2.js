// acto2 · planos 7-11 · la solución del carpintero y la burla (p61 → p103)

// martillazos: alterna `arriba` y `abajo` desde una palabra, cada `paso` s, `n` veces
const martilla = (desde, n, paso = 0.34, off = 0) => {
  const a = [];
  for (let i = 0; i < n; i++) a.push({ t: `${desde}+${(off + i * paso).toFixed(2)}`, pose: i % 2 === 0 ? 'arriba' : 'abajo' });
  return a;
};

export default [
  // 7 · PUERTO · Howe sonríe tranquilo con la lupa, el centinela bosteza
  {
    plato: 'puerto', de: 'p61', luz: 'dia', transicion: 'corte',
    alFotograma(_, { piezas }) { for (const k of ['fuerte_lejano', 'fuerte_lejano2', 'fuerte_lejano3']) if (piezas[k]) piezas[k].visible = false; },
    camara: [
      { a: ['howe', 'centinela'], plano: 'americano', lado: -4, altura: 2, focal: 42, desplaza: [0.03, 0.05], empuje: 0.06 },
    ],
    actores: {
      howe: { en: [0.75, 0.4, 2], mira: 'izq', pose: 'jarras', expresion: 'contento', objeto: 'lupa', mano: 'der',
        acciones: [{ t: 'p64', pose: 'pensar', expresion: 'contento' }, { t: 'p67', bote: true }] },
      centinela: { en: [-0.35, 0.4, 2.5], mira: 'der', pose: 'abajo', expresion: 'aburrido',
        acciones: [{ t: 'p66', pose: 'abajo', expresion: 'dormido' }, { t: 'p67', expresion: 'aburrido' }] },
    },
    efectos: [{ tipo: 'zetas', sobre: 'centinela', t: 'p66', hasta: 'p69' }],
  },

  // 8 · TALLER · Putnam martillea, idea; retrocede al claro
  {
    plato: 'taller', de: 'p69', luz: 'atardecer', transicion: 'corte',
    camara: [
      { a: 'putnam', plano: 'medio', lado: 22, focal: 40, empuje: 0.05 },
      { t: 'p71', a: [-0.5, 1.0, -1.5], alto: 8.5, apunta: 0.45, altura: 4, focal: 30, mov: 'suave', dur: 1.2, empuje: 0.03 },
    ],
    actores: {
      putnam: { en: 'putnam', mira: 'izq', pose: 'abajo', expresion: 'serio', objeto: 'martillo', mano: 'der',
        acciones: [
          ...martilla('p69', 3, 0.3),
          { t: 'p70', pose: 'alto', expresion: 'pillo' },
          { t: 'p73', pose: 'sostener', expresion: 'pillo' },
        ] },
      soldado4: { en: 'soldado4', mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p71', bote: true, expresion: 'contento' }, { t: 'p74', bote: true }] },
    },
    efectos: [{ tipo: 'bombilla', sobre: 'putnam', t: 'p70' }],
  },

  // 9 · TALLER · detalle del marco con heno
  {
    plato: 'taller', de: 'p79', luz: 'atardecer', transicion: 'corte',
    camara: [
      { pos: [-0.95, 0.75, 3.1], mira: [-0.95, 0.6, 1.5], focal: 35, empuje: 0.04 },
      { t: 'p79', pos: [-0.6, 0.8, 3.0], mira: [-1.0, 0.65, 1.5], focal: 35, mov: 'suave', dur: 1.8 },
    ],
    actores: {
      soldado4: { en: [-1.35, 0, 2.0], mira: 'der', pose: 'ofrecer', expresion: 'serio',
        acciones: [{ t: 'p81', pose: 'abajo' }, { t: 'p82', pose: 'ofrecer' }, { t: 'p83+0.2', pose: 'abajo' }] },
    },
    efectos: [{ tipo: 'polvo', en: [-1, 0.9, 1.8], t: 'p82', n: 10, color: '#e8d08a' }],
  },

  // 10 · TALLER · el coronel se ríe del fuerte de paja; sopla el heno
  {
    plato: 'taller', de: 'p85', luz: 'atardecer', transicion: 'corte',
    camara: [
      { a: 'coronel', plano: 'medio', lado: -14, focal: 45, empuje: 0.05 },
      { t: 'p93', a: ['coronel', 'putnam'], alto: 3.4, apunta: 0.5, altura: 3, lado: 12, focal: 34, mov: 'suave', dur: 0.6, empuje: 0.03 },
    ],
    actores: {
      coronel: { en: [1.6, 0, 0.4], mira: 'izq', pose: 'senalar', expresion: 'risa', habla: ['p85', 'p88f'],
        acciones: [{ t: 'p89', expresion: 'risa', bote: true }, { t: 'p93', pose: 'jarras', expresion: 'pillo' }] },
      putnam: { en: [0.1, 0, 0.3], mira: 'der', pose: 'cruzados', expresion: 'serio' },
    },
    efectos: [
      { tipo: 'polvo', actor: 'coronel', ancla: 'boca', t: 'p94', n: 36, escala: 2.2, color: '#e8d08a', desplaza: [-0.6, -0.1, 0.3] },
      { tipo: 'velocidad', actor: 'coronel', ancla: 'boca', t: 'p94', dur: 0.9, escala: 2.2, desplaza: [-0.8, 0, 0.3] },
    ],
  },

  // 11 · TALLER · atardecer → noche; Putnam sigue a lo suyo, el coronel se enfada
  {
    plato: 'taller', de: 'p97', luz: { de: 'atardecer', a: 'noche', desde: 'p100', hasta: 'p102' }, transicion: 'corte',
    camara: [
      { a: 'putnam', plano: 'medio', lado: 22, focal: 40, empuje: 0.05 },
      { t: 'p98', a: 'coronel', plano: 'medio', lado: 5, focal: 42, dur: 0.25 },
      { t: 'p100+0.1', a: 'putnam', plano: 'medio', lado: 22, focal: 40, dur: 0.25 },
    ],
    actores: {
      putnam: { en: [0.1, 0, 0.3], mira: 'izq', pose: 'abajo', expresion: 'serio', objeto: 'martillo', mano: 'der',
        acciones: martilla('p97', 12, 0.3) },
      coronel: { en: [1.6, 0, 0.4], mira: 'izq', pose: 'cruzados', expresion: 'enfado' },
    },
    efectos: [{ tipo: 'enfado', junto: 'coronel', t: 'p98', dir: -1 }],
  },
];
