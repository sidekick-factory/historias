// acto2 — planos 7-10: los otros meses (escritorio), la sala de calendarios de Roma y la pregunta. 17,8–28,4 s.
import { suave, esconde, rampa, T as w } from '../ayudas.js';


export default [
  // 7 · «Otros, abril. Otros, enero. Otros, marzo.»
  { plato: 'escritorio', de: 'p66',
    camara: [
      { a: 'fulano', plano: 'americano', lado: 10, focal: 30 },
      { t: 'p68', a: 'mengano', plano: 'americano', focal: 30 },
      { t: 'p70', a: 'zutano', plano: 'americano', lado: -10, focal: 30 },
    ],
    actores: {
      fulano: { en: 'fulano', mira: 'der', pose: 'alto', expresion: 'orgulloso' },
      mengano: { en: 'mengano', mira: 'izq', pose: 'alto', expresion: 'orgulloso' },
      zutano: { en: 'zutano', mira: 'izq', pose: 'alto', expresion: 'orgulloso' },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'fulano', t: 'p67' }, { tipo: 'exclamacion', sobre: 'mengano', t: 'p69' },
      { tipo: 'exclamacion', sobre: 'zutano', t: 'p71' },
    ],
    alFotograma: (tl, { t, piezas }) => {
      const T = (id, x, z, ini) => {
        const p = piezas[id]; if (!p) return;
        if (t < ini) { p.visible = false; return; }
        p.scale.setScalar(0.5); p.position.set(x, 0.55 + 0.45 * suave(t, ini, ini + 0.25), z);
      };
      esconde(piezas.cartel_mayo);
      T('cartel_abril', -1.55, 1.55, w('p67') - 0.05);
      T('cartel_enero', 0.4, 1.75, w('p69') - 0.05);
      T('cartel_marzo', 1.6, 1.55, w('p71') - 0.05);
    } },

  // 8 · «hacia el año trescientos cincuenta, un calendario de Roma anota» (la nota aún no existe)
  { plato: 'roma', de: 'p74', transicion: 'fundido',
    camara: [
      { a: [0, 1.7, -1.0], alto: 5.6, apunta: 0, lado: 10, altura: 3, focal: 28 },
      { t: 'p80', a: [0, 1.9, -2.0], alto: 4.4, lado: 6, focal: 30, mov: 'suave', dur: 1.5 },
    ],
    actores: {
      obispo: { en: [-0.5, 0, -1.2], mira: 'der', pose: 'senalar', expresion: 'serio', objeto: 'pergamino',
        acciones: [{ t: 'p80', pose: 'alto', expresion: 'orgulloso' }] },
      sabio: { en: 'sabio', mira: 'der', expresion: 'contento' },
      maestro: { en: 'maestro', mira: 'izq', expresion: 'serio' },
    },
    alFotograma: (tl, { piezas }) => { esconde(piezas.nota25); } },

  // 9 · «Cristo nació el veinticinco de diciembre» (se escribe la nota y se sella)
  { plato: 'roma', de: 'p84', transicion: 'destello',
    camara: [
      { a: 'calendario', alto: 3.4, lado: -5, altura: 2, focal: 40 },
      { t: 'p86', a: [0, 1.5, -3.9], alto: 2.4, focal: 40, mov: 'suave', dur: 1.4 },
    ],
    efectos: [{ tipo: 'brillos', en: 'dia25', t: 'p88', dur: 1.6 }],
    alFotograma: (tl, { t, piezas }) => {
      const n = piezas.nota25; if (!n) return;
      const k = rampa(t, w('p85'), w('p87')), s = rampa(t, w('p88'), w('p88') + 0.18);
      n.visible = k > 0;
      const P = n.userData.partes || {};
      if (P.texto) P.texto.scale.setScalar(Math.max(0.001, k));
      if (P.circulo) P.circulo.scale.setScalar(Math.max(0.001, s * (1 + 0.25 * (1 - s))));
    } },

  // 10 · «Espera, ¿de dónde sacaron ese día?»
  { plato: 'roma', de: 'p90',
    camara: [
      { a: 'obispo', plano: 'medio', balanceo: -6, focal: 35 },
      { t: 'p93', a: 'obispo', plano: 'primer', focal: 45, balanceo: 0, dur: 0.3 },
    ],
    actores: {
      obispo: { en: 'obispo', mira: 'der', pose: 'alto', expresion: 'sospecha',
        acciones: [{ t: 'p93', expresion: 'sorpresa', pose: 'encoger' }] },
      sabio: { en: [-2.5, 0, -0.5], mira: 'der', expresion: 'neutro', acciones: [{ t: 'p91', pose: 'encoger' }] },
      maestro: { en: [0.9, 0, -0.6], mira: 'izq', expresion: 'neutro', acciones: [{ t: 'p92', pose: 'encoger' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'obispo', t: 'p91', hasta: 'p95f' }] },
];
