// Acto 2 (planos 6–9, p46–p87): el hallazgo. Grant llama, nadie contesta, añade a Eli y oye el cuarto de Nathan.
import { T, rampa, suave, anclaDe, lleva } from '../ayudas.js';

// Un móvil de atrezo con texto, creado la primera vez que hace falta y oculto en reposo.
function movilTexto(plato, id, texto, acento) {
  if (plato.piezas[id]) return plato.piezas[id];
  const g = plato.pon(['telefono', { id, alto: 0.42, texto, acento, fondo: '#10204a', pantalla: 'texto', luz: false }]);
  plato.reposo(g, { visible: false });
  return g;
}

export default [
  // ───────────── Plano 6 · p46–p59 · «NO ANSWER», pulsa «+» y aparece Eli ─────────────
  {
    plato: 'habitacion', de: 'p46', luz: 'interior_frio', transicion: 'corte',
    camara: [
      { a: 'grant', plano: 'medio', lado: 4, altura: 2, apunta: 0.88, focal: 34, desplaza: [-0.1, 0], empuje: 0.06 },
      { t: 'p52', pos: [-0.55, 1.1, 1.9], mira: [-0.6, 1.0, 0.7], focal: 38, empuje: 0.05 },
      { t: 'p53+0.12', pos: [0.0, 1.2, 3.4], mira: [-0.1, 1.05, 0.5], focal: 30, empuje: 0.05 },
    ],
    actores: {
      grant: {
        en: [-0.7, 0, 0.4], mira: 'der', pose: 'sostener', expresion: 'neutro', cara: [0.4, 0],
        acciones: [
          { t: 'p49', pose: 'encoger', expresion: 'aburrido' },
          { t: 'p52', pose: 'sostener', expresion: 'pillo', cara: [0.5, 0] },
          { t: 'p53+0.12', expresion: 'contento', miraA: 'eli' },
        ],
      },
      eli: {
        en: [0.5, 0, 0.5], mira: 'izq', pose: 'saludar', expresion: 'contento', visible: false,
        acciones: [{ t: 'p53', visible: true, bote: true }, { t: 'p55', expresion: 'risa' }],
      },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'eli', t: 'p53', dur: 1.0 },
      { tipo: 'interrogacion', sobre: 'grant', t: 'p49', dur: 0.9 },
    ],
    alFotograma(tl, { t, plato, camara }) {
      const na = movilTexto(plato, 'movil_noanswer', 'NO ANSWER', '#ff5d6c');
      const ad = movilTexto(plato, 'movil_add', '+ ADD', '#5cf2c2');
      const tAdd = T('p52');
      const arriba = [-0.3, 1.0, 0.7];
      if (t < tAdd) lleva(na, arriba, { camara, gira: [-6, 0, 0] });
      else lleva(ad, arriba, { camara, gira: [-6, 0, 0] });
      // al pulsar «+», el móvil da un botecito
      const p = Math.sin(rampa(t, 'p52', 'p53') * Math.PI);
      if (t >= tAdd) ad.position.y -= p * 0.04;
    },
  },

  // ───────────── Plano 7 · p60–p70 · Grant con el móvil en la oreja, no se lo cree ─────────────
  {
    plato: 'habitacion', de: 'p60', luz: 'interior_frio', transicion: 'corte',
    camara: [
      { a: 'grant', plano: 'medio', lado: -4, altura: 2, apunta: 0.8, focal: 36, desplaza: [-0.18, 0], empuje: 0.075, desenfoque: 3 },
    ],
    sacudidas: [{ t: 'p64', fuerza: 1.8 }],
    actores: {
      grant: {
        en: [-0.5, 0, 0.4], mira: 'der', pose: 'llamar', objeto: 'telefono', expresion: 'neutro',
        acciones: [{ t: 'p63', expresion: 'sorpresa' }, { t: 'p64', expresion: 'sorpresa', bote: true }, { t: 'p64', tiembla: true, dur: 0.5 }],
      },
      eli: {
        en: [0.15, 0, -0.5], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p64+0.1', expresion: 'sorpresa' }],
      },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'grant', t: 'p64', dur: 1.0 }],
  },

  // ───────────── Plano 8 · p71–p76 · el móvil de Nathan sigue sonando ─────────────
  {
    plato: 'nathan', de: 'p71', luz: 'interior_calido', transicion: 'corte',
    camara: [{ pos: [-1.4, 0.85, 0.7], mira: [-0.25, 0.9, -1.0], focal: 29, empuje: 0.07, foco: [-0.8, 0.6, -1.2], desenfoque: 6 }],
    actores: {
      nathan: { en: 'nathan', mira: 'izq', pose: 'abajo', expresion: 'dormido' },
    },
    efectos: [
      { tipo: 'onda', escala: 0.8, en: [-0.8, 0.7, -1.0], t: 'p71' },
      { tipo: 'onda', escala: 0.8, en: [-0.8, 0.7, -1.0], t: 'p71+0.5' },
      { tipo: 'onda', escala: 0.8, en: [-0.8, 0.7, -1.0], t: 'p73' },
      { tipo: 'onda', escala: 0.8, en: [-0.8, 0.7, -1.0], t: 'p73+0.5' },
      { tipo: 'onda', escala: 0.8, en: [-0.8, 0.7, -1.0], t: 'p75' },
      { tipo: 'onda', escala: 0.8, en: [-0.8, 0.7, -1.0], t: 'p75+0.5' },
      { tipo: 'zetas', sobre: 'nathan', t: 'p71', dur: 3 },
    ],
    alFotograma(tl, { t, piezas }) {
      // el móvil vibra sobre la mesilla
      const m = piezas.movil_nathan;
      if (m) { m.position.x += Math.sin(t * 90) * 0.006; m.position.y += Math.abs(Math.sin(t * 45)) * 0.004; }
    },
  },

  // ───────────── Plano 9 · p77–p87 · chocan las manos, el reloj corre ─────────────
  {
    plato: 'habitacion', de: 'p77', luz: 'interior_frio', transicion: 'corte',
    camara: [
      { pos: [0.4, 1.3, 2.9], mira: [0.35, 1.15, -1.0], focal: 34, empuje: 0.05 },
      { t: 'p84', a: ['grant', 'eli'], plano: 'medio', lado: 0, altura: 2, apunta: 0.75, focal: 36, empuje: 0.06, dur: 0.35 },
    ],
    actores: {
      grant: {
        en: [-0.1, 0, -0.9], mira: 'der', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p83', pose: 'alto', anda: [0.15, 0, -0.9], dur: 0.4 }, { t: 'p84', pose: 'celebrar', salta: 0.2 }],
      },
      eli: {
        en: [1.1, 0, -0.9], mira: 'izq', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p83', pose: 'alto', anda: [0.8, 0, -0.9], dur: 0.4 }, { t: 'p84', pose: 'celebrar', salta: 0.2 }],
      },
    },
    efectos: [{ tipo: 'estrellas', en: [0.5, 1.9, -0.9], t: 'p84', dur: 1.4, n: 5 }],
    alFotograma(tl, { t, piezas }) {
      const r = piezas.reloj && piezas.reloj.userData.partes;
      if (!r) return;
      const k = t - T('p77');
      r.minutero.rotation.z = -k * 14;
      if (r.horaria) r.horaria.rotation.z = -k * 14 / 12;
    },
  },
];
