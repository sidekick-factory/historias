// Acto 3 · la pregunta y el mecanismo (planos 13-18, p106-p158): el vestíbulo de Facebook (porteria) y la oficina.
import { T, rampa, suave, lleva, esconde, anclaDe, porCamino } from '../ayudas.js';

// Cartulinas de atrezo que viajan de mano en mano (se crean la primera vez que un plano las necesita y quedan ocultas en reposo).
function atrezo(plato, piezas, id, def) {
  let g = piezas[id];
  if (!g) {
    g = plato.pon(['cartel', { tipo: 'pared', id, dosCaras: true, ...def }]);
    plato.reposo(g, { visible: false });
  }
  return g;
}
const credencial = (plato, piezas) => atrezo(plato, piezas, 'credencial_mano', { texto: 'ID', ancho: 0.34, altoCartel: 0.22, fondo: '#f2d64a', colorTexto: '#1b1f4a' });
const notaMano = (plato, piezas) => atrezo(plato, piezas, 'nota_mano', { texto: 'HOLA', ancho: 0.4, altoCartel: 0.3, fondo: '#ffe14a', colorTexto: '#3a2a10' });

// puertas de la fila: id → x
const abre = (piezas, id, t, desde, hasta, ang = 1.35) => {
  const h = piezas[id].userData.partes.hoja;
  h.rotation.y = -ang * suave(t, desde, hasta);
};

export default [
  // 13 · p106-p122 · «Resulta que Facebook te dejaba publicar en un muro sin comprobar que fueras amigo de su dueño.»
  {
    plato: 'porteria', de: 'p102',
    camara: [
      { pos: [0.1, 1.5, 3.8], mira: [0.1, 1.5, -4], focal: 30, empuje: 0.05 },
      { t: 'p108', a: 'khalil', plano: 'americano', lado: 8, focal: 36, sigue: true, empuje: 0.04, dur: 0.5 },
      { t: 'p117', pos: [1.5, 1.6, -0.2], mira: [1.1, 1.5, -4.9], focal: 35, empuje: 0.05, dur: 0.4 },
    ],
    actores: {
      portero: { en: 'portero', mira: 'der', pose: 'sostener', expresion: 'aburrido', objeto: 'telefono', mano: 'der',
        acciones: [{ t: 'p114', expresion: 'sorpresa' }] },
      khalil: { en: [-0.8, 0, 1.0], mira: 'der', expresion: 'contento', pose: 'abajo',
        acciones: [
          { t: 'p103', anda: [0.0, 0, -0.4], dur: 2.0 },
          { t: 'p110', anda: [0.6, 0, -2.6], dur: 1.6 },
          { t: 'p115', anda: 'khalil_puerta', dur: 0.8 },
          { t: 'p115', expresion: 'pillo' },
          { t: 'p117', pose: 'abrir', expresion: 'contento' },
        ] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'portero', t: 'p105', hasta: 'p114' },
      { tipo: 'exclamacion', sobre: 'portero', t: 'p114' },
      { tipo: 'brillos', en: [1.1, 1.3, -4.7], t: 'p118', dur: 0.8 },
    ],
    alFotograma(tl, { t, piezas }) {
      abre(piezas, 'puerta_jefe', t, 'p117+0.15', 'p118f', 1.4);
    },
  },

  // 14 · p123-p133 · «Como un portero que te pide la credencial en la entrada,»
  {
    plato: 'porteria', de: 'p119',
    camara: [
      { a: ['portero', 'khalil'], plano: 'medio', lado: 12, focal: 40, empuje: 0.05 },
      { t: 'p124', a: ['portero', 'khalil'], plano: 'medio', lado: 4, focal: 46, empuje: 0.05, dur: 0.5, mov: 'suave' },
    ],
    actores: {
      portero: { en: [-3.4, 0, -3.2], mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'lupa', mano: 'der',
        acciones: [{ t: 'p124', pose: 'arriba' }, { t: 'p125', expresion: 'contento' }] },
      khalil: { en: [-2.1, 0, -1.6], mira: 'izq', pose: 'ofrecer', expresion: 'neutro',
        acciones: [{ t: 'p125', expresion: 'contento', pose: 'abajo' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'portero', t: 'p122' },
      { tipo: 'brillos', actor: 'portero', ancla: 'manoIzq', t: 'p125', dur: 0.9 },
    ],
    alFotograma(tl, { t, plato, piezas, camara }) {
      const c = credencial(plato, piezas);
      const mK = anclaDe('khalil', 'manoDer'), mP = [-3.2, 1.38, -2.5];
      const k = suave(t, 'p123', 'p124+0.2');
      if (t < T('p123')) lleva(c, mK, { camara, acerca: 0.08 });
      else lleva(c, porCamino([mK, mP], k), { camara, acerca: 0.08 });
      // la lupa pasa sobre la credencial al final
    },
  },

  // 15 · p134-p140 · «y luego te deja abrir cualquier puerta.»
  {
    plato: 'porteria', de: 'p129',
    camara: [
      { a: ['portero', 'khalil'], plano: 'conjunto', lado: -10, focal: 32, empuje: 0.03 },
      { t: 'p131', a: 'khalil', plano: 'conjunto', lado: -10, focal: 32, sigue: true, mov: 'suave', dur: 0.8, empuje: 0.03 },
    ],
    actores: {
      portero: { en: [-2.1, 0, -2.2], mira: 'der', pose: 'ofrecer', expresion: 'contento', escala: 1,
        acciones: [{ t: 'p129+0.1', bote: true }, { t: 'p133', bote: true }] },
      khalil: { en: [-1.2, 0, -3.4], mira: 'der', pose: 'abrir', expresion: 'risa',
        acciones: [
          { t: 'p130', anda: [0.2, 0, -3.4], dur: 0.5 },
          { t: 'p131+0.15', anda: [1.5, 0, -3.4], dur: 0.5 },
          { t: 'p133', anda: [2.8, 0, -3.4], dur: 0.5 },
          { t: 'p134+0.1', anda: [4.1, 0, -3.4], dur: 0.5 },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: [4.1, 0, -3.2], t: 'p134+0.1' },
    ],
    alFotograma(tl, { t, piezas }) {
      abre(piezas, 'puerta_fotos', t, 'p129+0.1', 'p130+0.1');
      abre(piezas, 'puerta_chat', t, 'p131', 'p131+0.4');
      abre(piezas, 'puerta_jefe', t, 'p132+0.1', 'p133');
      abre(piezas, 'puerta_eventos', t, 'p134', 'p134+0.3');
      abre(piezas, 'puerta_notas', t, 'p135', 'p135+0.3');
    },
  },

  // 16 · p141-p147 · «Por eso el empleado no veía nada:»
  {
    plato: 'oficina', de: 'p136', luz: 'interior_frio',
    camara: [
      { pos: [1.0, 3.2, 1.8], mira: [1.0, 1.0, -3.5], focal: 35, empuje: 0.04 },
    ],
    actores: {
      gerardo: { en: 'gerardo', mira: 'der', pose: 'encoger', expresion: 'neutro',
        acciones: [{ t: 'p138', expresion: 'sospecha' }, { t: 'p140', cara: [0.6, 0.1] }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'gerardo', t: 'p139' },
    ],
    alFotograma(tl, { t, piezas }) {
      const m = piezas.monitor_pared.userData.partes;
      m.v_x.visible = false;
      m.v_privado.visible = true;
      piezas.monitor_pared.position.y += 0.22;
    },
  },

  // 17 · p148-p152 · «ver estaba protegido, escribir no.»
  {
    plato: 'porteria', de: 'p142',
    camara: [
      { pos: [6.4, 1.5, 1.0], mira: [6.4, 1.3, -4.8], focal: 35, empuje: 0.04 },
      { t: 'p145', pos: [6.9, 1.5, -0.4], mira: [6.9, 1.3, -4.8], focal: 38, empuje: 0.06, dur: 0.35 },
    ],
    actores: {
      khalil: { en: [7.3, 0, -2.7], mira: 'izq', pose: 'senalar', expresion: 'contento',
        acciones: [
          { t: 'p144', pose: 'abrir' },
          { t: 'p146', expresion: 'risa' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [6.7, 1.3, -4.6], t: 'p145', dur: 1.2 },
      { tipo: 'onda', en: [5.4, 1.1, -4.7], t: 'p143', dur: 0.5, color: '#9aa6ff' },
    ],
    alFotograma(tl, { t, plato, piezas, camara }) {
      const n = notaMano(plato, piezas);
      const mK = anclaDe('khalil', 'manoIzq');
      const k = rampa(t, 'p144+0.3', 'p145+0.25');
      if (t < T('p144+0.3')) lleva(n, mK, { camara, acerca: 0.08 });
      else if (k < 1) lleva(n, porCamino([mK, [7.0, 1.4, -4.0], [6.7, 1.2, -4.8]], k), { camara, acerca: 0.05, escala: 1 - 0.3 * k });
      else esconde(n);
    },
  },

  // 18 · p153-p158 · «Minutos después, un ingeniero de Facebook» (hasta p159, donde entra el acto 4)
  {
    plato: 'oficina', de: 'p147', luz: { base: 'amanecer', grado: { exposicion: 1.45, saturacion: 1.2 } }, transicion: 'fundido',
    camara: [
      { a: 'ines', plano: 'americano', lado: 18, focal: 40, empuje: 0.04 },
      { t: 'p150', a: 'ines', plano: 'americano', lado: 18, focal: 40, empuje: 0.07, dur: 0.3 },
    ],
    actores: {
      ines: { en: 'ines', mira: 'der', pose: 'teclear', expresion: 'neutro',
        acciones: [
          { t: 'p149', expresion: 'sorpresa' },
          { t: 'p150', pose: 'arriba', expresion: 'miedo', salta: 0.35, dur: 0.5 },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'ines', t: 'p150' },
    ],
    alFotograma(tl, { t, piezas }) {
      piezas.rayo_sol.visible = true;
    },
  },
];
