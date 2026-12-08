// acto4 · el mecanismo (planos 15–20, p112–p163). Plan en ../../planos.md.
// Las piezas que crea este acto (sobres que vuelan) llevan id «a4_…», se crean la primera vez que hacen falta y en
// reposo quedan ocultas: no salen en los planos de otros actos.
import { T, rampa, suave, pulso, anclaDe, lleva, porCamino } from '../ayudas.js';

// Una pieza propia del acto: se crea una vez, oculta en reposo.
const propia = (plato, id, nombre, op = {}) =>
  plato.piezas[id] || plato.reposo(plato.pon([nombre, { ...op, id }]), { visible: false });

// La mano del actor que queda más a la izquierda de la pantalla (la del lado de la papelera).
const manoIzquierda = (actor) => {
  const a = anclaDe(actor, 'manoDer'), b = anclaDe(actor, 'manoIzq');
  return a[0] < b[0] ? a : b;
};

const EMBUDO = [0, 0, -2.5];   // origen de la pieza «embudo» en el plató filtro (sin giro ni escala)

export default [
  // ---------------------------------------------------------------- 15 · enviar no cuesta nada
  {
    plato: 'cuarto', de: 'p116',
    camara: [
      { pos: [-0.85, 1.5, 2.4], mira: [-0.7, 1.2, -1.2], focal: 26, empuje: 0.05 },                     // él y la pantalla: enviar
      { t: 'p122', dur: 0.35, pos: [-0.45, 1.35, 0.3], mira: [-0.68, 1.15, -1.42], focal: 40, empuje: 0.07 },   // «nothing»: $0.00 llena el cuadro
    ],
    actores: {
      timador: {
        en: 'timador', mira: 'der', pose: 'teclear', expresion: 'pillo',
        acciones: [
          { t: 'p118', bote: true, expresion: 'contento' },                 // clic: «enviar»
          { t: 'p121', pose: 'jarras', expresion: 'contento' },             // tan pancho
          { t: 'p123', expresion: 'guino', bote: true },                    // «nothing»
        ],
      },
    },
    efectos: [
      { tipo: 'velocidad', en: [0.3, 1.9, -0.6], t: 'p118+0.15', dur: 1.6, dir: 1 },
      { tipo: 'brillos', en: [-0.68, 1.35, -1.3], t: 'p123', escala: 0.8 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      piezas.calculadora.visible = true;
      // el «tin» de nothing: la calculadora da un bote
      const b = pulso(t, 'p123', 'p123+0.3');
      piezas.calculadora.scale.setScalar(1 + 0.08 * b);
      // los sobres salen de la pantalla sin parar desde el clic
      const N = 8, s = t - T('p118+0.1');
      for (let i = 0; i < N; i++) {
        const p = propia(plato, `a4_vuela${i}`, 'sobre', { escala: 0.45, ribete2: i % 2 ? '#2456c8' : '#e23b3b' });
        const u = s * 1.3 - i / N;
        if (u < 0) continue;
        const k = u % 1, x0 = ((i * 0.37) % 1 - 0.5) * 1.1;
        const en = porCamino([[x0 * 0.6, 1.45, -1.62], [x0 + 0.25, 2.1, -0.6], [x0 * 1.6 + 0.7, 2.9, 1.0]], k);
        lleva(p, en, { camara, gira: [Math.sin(t * 5 + i) * 25, 0, Math.sin(t * 4 + i * 2) * 35 + k * 90], escala: 0.45 * Math.min(1, k * 6) });
      }
    },
  },

  // ---------------------------------------------------------------- 16 · lo que cuesta es la respuesta (semanas)
  {
    plato: 'cuarto', de: 'p124',
    luz: { de: 'dia', a: 'noche', desde: 'p124', hasta: 'p136f' },
    camara: [
      { pos: [0.2, 1.45, 2.1], mira: [0.15, 1.15, -1.3], focal: 30, empuje: 0.05 },
      { t: 'p133', dur: 0.35, pos: [0.7, 1.3, 0.7], mira: [1.3, 0.8, -1.75], focal: 32, empuje: 0.06 },   // la pila de formularios
      { t: 'p135', dur: 0.35, a: 'timador', plano: 'medio', lado: 15, focal: 40, empuje: 0.08 },        // coge el teléfono
    ],
    actores: {
      timador: {
        en: [-0.45, 0, -1.0], mira: 'der', pose: 'teclear', expresion: 'contento',
        acciones: [
          { t: 'p129', expresion: 'sorpresa', bote: true },                 // «reply»: ¡contestan!
          { t: 'p130', expresion: 'nervioso' },                             // semanas de mensajes
          { t: 'p133', mira: 'der', tiembla: true, dur: 0.6 },
          { t: 'p135', pose: 'llamar', objeto: 'telefono', expresion: 'miedo', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'timador', t: 'p129' },
      { tipo: 'sudor', sobre: 'timador', t: 'p130', hasta: 'p137' },
      { tipo: 'polvo', en: [1.35, 0.05, -1.45], t: 'p133+0.1' },
      { tipo: 'exclamacion', sobre: 'timador', t: 'p135' },
    ],
    alFotograma(_, { t, piezas }) {
      // la pantalla: llega la respuesta en «reply»
      const pa = piezas.pantalla.userData.partes;
      if (t >= T('p128')) { pa.email1.visible = false; pa.respuesta.visible = true; }
      // las semanas pasan: las agujas del reloj de pared giran a toda velocidad
      const r = piezas.reloj?.userData?.partes, tl = t - T('p124');
      if (r && tl >= 0) { r.minutero.rotation.z = -tl * Math.PI * 2 * 3; r.horaria.rotation.z = -tl * Math.PI * 2 * 0.25 - 1.2; }
      // la pila de formularios crece a golpes (semana a semana): 0,3 → 1,2 m
      const k = rampa(t, 'p129', 'p135') * 6, f = Math.floor(k) + Math.min(1, (k - Math.floor(k)) * 4);
      piezas.papeles.scale.y = 1 + 3 * Math.min(6, f) / 6;
      // el teléfono de la mesa vibra antes de cogerlo y luego ya lo tiene él
      const tel = piezas.telefono;
      if (t >= T('p135')) tel.visible = false;
      else if (t >= T('p134')) { tel.rotation.y += Math.sin(t * 70) * 0.12; tel.position.y += Math.abs(Math.sin(t * 50)) * 0.02; }
    },
  },

  // ---------------------------------------------------------------- 17 · si sospechas en la semana tres, todo a la basura
  {
    plato: 'salon', de: 'p137', transicion: 'barrido', luz: 'interior_calido',
    camara: [
      { a: 'vecina', plano: 'medio', lado: -12, altura: 4, focal: 40, empuje: 0.06 },
      { t: 'p144', dur: 0.3, a: 'papelera', plano: 'medio', lado: -10, altura: 10, apunta: 0.6, focal: 40, empuje: 0.05 },
    ],
    actores: {
      vecina: {
        en: 'vecina', mira: 'der', pose: 'llamar', objeto: 'telefono', expresion: 'neutro',
        acciones: [
          { t: 'p139', expresion: 'sospecha' },                             // «suspicious»
          { t: 'p143', pose: 'abajo', expresion: 'asco', mira: 'izq', bote: true },   // cuelga
          { t: 'p144', pose: 'senalar', expresion: 'enfado' },              // y lo tira
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'vecina', t: 'p139' },
      { tipo: 'enfado', junto: 'vecina', t: 'p143', dir: -1 },
      { tipo: 'polvo', en: [-1.55, 0.6, -1.6], t: 'p145+0.25' },
    ],
    alFotograma(_, { t, plato, camara }) {
      // el formulario del príncipe: en su mano mientras habla; en «all» vuela a la papelera
      const p = propia(plato, 'a4_tiro', 'sobre', { escala: 0.5 });
      const mano = manoIzquierda('vecina');
      const k = suave(t, 'p144', 'p145+0.25');
      const dentro = [-1.55, 0.45, -1.6];
      const en = k <= 0 ? [mano[0], mano[1] - 0.12, mano[2] + 0.05]
        : porCamino([[mano[0], mano[1], mano[2] + 0.05], [(mano[0] + dentro[0]) / 2, mano[1] + 0.12, (mano[2] + dentro[2]) / 2], dentro], k);
      lleva(p, en, { camara, acerca: 0.04, gira: [0, 0, -10 + k * 260], escala: 0.5 * (1 - 0.3 * k) });
    },
  },

  // ---------------------------------------------------------------- 18 · el email tonto es un filtro
  {
    plato: 'filtro', de: 'p146', transicion: 'fundido',
    camara: [
      { a: [0, 3.6, -2.5], alto: 11, apunta: 0.5, lado: 0, altura: 6, focal: 30, empuje: 0.03 },
      { t: 'p150', mov: 'suave', dur: 1.0, a: [0, 3.5, -2.5], alto: 6.5, apunta: 0.5, lado: 0, altura: 4, focal: 30, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p152', fuerza: 0.6 }],
    actores: {
      credulo: {
        en: 'credulo', mira: 'izq', expresion: 'contento', cara: [0.2, 0.7],
        acciones: [{ t: 'p152', bote: true, expresion: 'sorpresa' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 5.3, -2.5], t: 'p148', escala: 2 },
      { tipo: 'onda', en: [0, 3.95, -1.6], t: 'p152', escala: 1.5 },
    ],
  },

  // ---------------------------------------------------------------- 19 · quien duda, lo borra
  {
    plato: 'filtro', de: 'p154',
    camara: [
      { pos: [-1.5, 3.4, 2.6], mira: [-3.1, 1.0, -3.4], focal: 26, empuje: 0.05 },                     // en alto, de frente: la papelera y la fila                     // de frente: la papelera entera y la fila
    ],
    actores: {},
    efectos: [
      { tipo: 'interrogacion', en: [-2.5, 2.05, -2.9], t: 'p155' },
      { tipo: 'polvo', en: [-4.0, 2.6, -1.5], t: 'p158', escala: 1.6 },
      { tipo: 'polvo', en: [-4.0, 2.6, -1.5], t: 'p159', escala: 1.4, semilla: 3 },
    ],
    alFotograma(_, { t, plato, camara }) {
      // los primeros de la fila tiran su sobre a la papelera gigante, uno tras otro
      const boca = [-4.0, 2.45, -1.5];
      for (let i = 0; i < 4; i++) {
        const p = propia(plato, `a4_tira${i}`, 'sobre', { ribete2: i % 2 ? '#2456c8' : '#e23b3b' });
        const desde = [-2.5 + 0.083 * i, 1.25, -2.9 - 0.617 * i + 0.1];
        const t0 = T('p156') + i * 0.3;
        const k = rampa(t, t0, t0 + 0.55);
        if (k >= 1) continue;
        const en = k <= 0 ? desde : porCamino([desde, [(desde[0] + boca[0]) / 2, 3.4, (desde[2] + boca[2]) / 2], boca], k);
        lleva(p, en, { camara, gira: [0, 0, k * 320 * (i % 2 ? 1 : -1)], escala: 0.6 });
      }
    },
  },

  // ---------------------------------------------------------------- 20 · solo contesta el que se lo cree todo
  {
    plato: 'filtro', de: 'p161',
    camara: [
      { pos: [-0.5, 0.95, 0.0], mira: [0, 1.0, -2.5], focal: 40, empuje: 0.05 },                       // la boca del embudo
      { t: 'p161+0.1', dur: 0.4, a: 'credulo', plano: 'medio', lado: -12, focal: 45, empuje: 0.06 },   // el crédulo
    ],
    actores: {
      credulo: {
        en: 'credulo', mira: 'izq', pose: 'abrir', expresion: 'sorpresa', cara: [0.3, 0.5],
        acciones: [
          { t: 'p161+0.4', pose: 'sostener', expresion: 'contento', bote: true, cara: [0, 0] },   // lo atrapa
          { t: 'p165', pose: 'celebrar', expresion: 'risa', mira: 'der' },                         // «anything»
          { t: 'p166', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 1.0, -2.3], t: 'p161', escala: 0.7 },
      { tipo: 'corazones', sobre: 'credulo', t: 'p165', dur: 1.4 },
    ],
    alFotograma(_, { t, piezas }) {
      // el único sobre: se mece en la salida, cae en «the» y se queda en la mano del crédulo
      const s = piezas.embudo.userData.partes.sobre_salida;
      const k = rampa(t, 'p161', 'p161+0.4');
      if (k <= 0) { s.rotation.z = Math.sin(t * 16) * 0.14; return; }
      const m = anclaDe('credulo', 'manoDer');
      const fin = [m[0] - EMBUDO[0], m[1] + 0.26 - EMBUDO[1], m[2] + 0.08 - EMBUDO[2]];
      const en = porCamino([[0, 1.2, 0], [0.25, 1.05, 0.35], fin], k * k);
      s.position.set(en[0], en[1], en[2]);
      s.rotation.z = (1 - k) * 0.6 + Math.sin(t * 3) * 0.06;
    },
  },
];
