// acto5 — el remate (planos 22–24, palabras 199–224): Churchill y el telegrama, Hitler con sus espías, Martin y el overdraft.
import { rampa, lleva, anclaDe, esconde } from '../ayudas.js';

// la carta gigante del overdraft del plano 24 (se crea la primera vez que hace falta y vive oculta en reposo)
function cartaGigante(plato, piezas) {
  if (!piezas.carta_gigante) {
    const c = plato.pon(['contrato', { en: [0.55, 1.0, -3.2], ancho: 0.5, escala: 3.3, gira: [0, -8, 0], id: 'carta_gigante' }]);
    plato.reposo(c, { visible: false });
    const t = plato.pon(['cartel', { tipo: 'pared', texto: 'SOBREGIRO', en: [0.4, 2.9, -3.0], ancho: 1.5, altoCartel: 0.34, fondo: '#b3202c', colorTexto: '#fff6dc', id: 'cartel_overdraft' }]);
    plato.reposo(t, { visible: false });
    const s = plato.pon(['cartel', { tipo: 'pared', texto: 'OK', en: [0.7, 2.2, -2.9], ancho: 0.95, altoCartel: 0.5, fondo: '#1f9a4a', colorTexto: '#ffffff', gira: [0, 0, -12], id: 'sello_ok' }]);
    plato.reposo(s, { visible: false });
  }
  return piezas;
}

export default [
  // ───────────── 22 · «London had already cabled Churchill: they swallowed it, rod, line, and sinker» ─────────────
  {
    plato: 'sala-guerra', de: 'p202', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { pos: [0.8, 1.55, 3.4], mira: [0.8, 1.5, -0.2], focal: 32, empuje: 0.04 },
      { t: 'p210', pos: [0.5, 1.62, 2.0], mira: [0.4, 1.5, -0.2], focal: 45, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      churchill: { en: 'churchill', mira: 'der', pose: 'sostener', expresion: 'sorpresa',
        acciones: [
          { t: 'p207', expresion: 'contento' },
          { t: 'p210', expresion: 'risa', bote: true },
          { t: 'p212', bote: true },
        ] },
      agente: { en: 'agente', mira: 'izq', pose: 'jarras', expresion: 'neutro',
        acciones: [
          { t: 'p204', expresion: 'pillo' },
          { t: 'p210', expresion: 'orgulloso', pose: 'cruzados' },
          { t: 'p216', expresion: 'pillo', pose: 'senalar' },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'churchill', t: 'p207' },
      { tipo: 'corazones', sobre: 'churchill', t: 'p214', dur: 1.5 },
      { tipo: 'brillos', en: [0.75, 2.3, -3.3], t: 'p216', escala: 1.5 },
    ],
    sacudidas: [{ t: 'p212', fuerza: 0.8 }],
    alFotograma(tl, { t, piezas, camara }) {
      // el telegrama en las manos de Churchill (en vez de sobre el mapa)
      const m = anclaDe('churchill', 'manoDer');
      lleva(piezas.telegrama, [m[0] - 0.1, m[1] + 0.05, m[2]], { camara, acerca: 0.3, gira: [90, 0, 0], escala: 0.95 });
    },
  },

  // ───────────── 23 · «Hitler had spies, tanks, and generals» ─────────────
  {
    plato: 'despacho', de: 'p218', luz: 'interior_calido', transicion: 'corte',
    camara: [
      { pos: [0.1, 1.5, 3.8], mira: [0, 1.0, -0.2], focal: 28, empuje: 0.05 },
      { t: 'p220', mov: 'corte', pos: [-0.85, 1.3, 1.6], mira: [-0.85, 1.2, -0.55], focal: 34, empuje: 0.05 },
      { t: 'p221', mov: 'corte', pos: [0.85, 1.3, 1.6], mira: [0.85, 1.2, -0.55], focal: 34, empuje: 0.05 },
      { t: 'p223', mov: 'corte', pos: [0.1, 1.4, 2.3], mira: [0.05, 1.1, 0.15], focal: 34, empuje: 0.05 },
    ],
    actores: {
      hitler: { en: [0, 0, 0.15], mira: 'der', pose: 'jarras', expresion: 'orgulloso', habla: false,
        acciones: [{ t: 'p218', bote: true }, { t: 'p223', pose: 'celebrar', expresion: 'risa' }] },
      espia: { en: [-0.85, 0, -0.55], mira: 'der', pose: 'cruzados', expresion: 'codicia',
        acciones: [{ t: 'p220', bote: true, expresion: 'orgulloso' }] },
      ayudante2: { en: [0.85, 0, -0.55], mira: 'izq', pose: 'sostener', expresion: 'orgulloso',
        acciones: [{ t: 'p221', bote: true }, { t: 'p223', bote: true, pose: 'saludar' }] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'espia', t: 'p220' },
      { tipo: 'brillos', sobre: 'ayudante2', t: 'p223' },
      { tipo: 'brillos', sobre: 'hitler', t: 'p222' },
    ],
    sacudidas: ['p223'],
    alFotograma(tl, { t, piezas, camara }) {
      // la maqueta de tanque en la mano del ayudante, bien a la vista
      const m = anclaDe('ayudante2', 'manoIzq');
      lleva(piezas.tanques_maqueta, [m[0], m[1] + 0.12, m[2]], { camara, acerca: 0.15, gira: [0, 0, 0], escala: 0.3 });
      esconde(piezas.tanques_maqueta_b); esconde(piezas.tanques_maqueta_c);
    },
  },

  // ───────────── 24 · «but a dead man's overdraft outsmarted them all» ─────────────
  {
    plato: 'morgue', de: 'p224', luz: 'interior_calido', transicion: 'destello',
    camara: [
      { pos: [0.55, 1.7, 2.4], mira: [0.45, 1.3, -2], focal: 34, empuje: 0.02 },
      { t: 'p228', pos: [0.4, 1.55, 1.4], mira: [0.3, 1.35, -2], focal: 40, mov: 'suave', dur: 1.2, empuje: 0 },
    ],
    actores: {
      martin: { en: [0.1, 0.8, -2], mira: 'izq', agachado: true, expresion: 'dormido',
        acciones: [
          { t: 'p224', bote: true },
          { t: 'p225', expresion: 'pillo' },
          { t: 'p228', expresion: 'guino', bote: true },
        ] },
      hitler: { en: [1.0, 0, -1.2], mira: 'izq', expresion: 'nervioso',
        acciones: [
          { t: 'p227', expresion: 'miedo' },
          { t: 'p229', expresion: 'mareado', cae: true },
        ] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'martin', t: 'p228' },
      { tipo: 'estrellas', sobre: 'hitler', t: 'p229', dur: 0.75 },
      { tipo: 'destello', en: [0.4, 1.9, -2.9], t: 'p228', escala: 1.4 },
    ],
    sacudidas: [{ t: 'p228', fuerza: 1.4 }, { t: 'p229', fuerza: 0.8 }],
    alFotograma(tl, { t, plato, piezas, camara }) {
      cartaGigante(plato, piezas);
      const k = rampa(t, 'p224', 'p225');
      if (piezas.carta_gigante) { piezas.carta_gigante.visible = true; piezas.carta_gigante.scale.setScalar(2.4 + 0.9 * k); }
      if (piezas.cartel_overdraft) piezas.cartel_overdraft.visible = true;
      // el sello OK cae de golpe en «overdraft» (p221)
      const s = piezas.sello_ok;
      if (s) {
        const q = rampa(t, 'p228', 'p228+0.18');
        s.visible = q > 0;
        s.scale.setScalar(2.6 - 1.6 * q);
      }
    },
  },
];
