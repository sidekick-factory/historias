// Acto 5 (el remate): planos 20 a 24, de p164 a la última palabra. Platós: loteria (20, 21), licoreria (22), sala (23), tienda (24).
import { T, rampa, suave } from '../ayudas.js';

// el amanecer exagerado: sol casi a ras, rosa-naranja, sombras largas violetas y resplandor
const AMANECER = {
  base: 'amanecer',
  sol: { az: 150, el: 8, color: [1, 0.55, 0.45], fuerza: 1.5 },
  ambiente: { cielo: [0.72, 0.58, 0.95], suelo: [0.85, 0.62, 0.9] },
  grado: { saturacion: 1.22, resplandor: 0.8, vineta: 0.22 },
};
const AMANECER_TIENDA = {
  base: 'amanecer',
  sol: { az: 95, el: 7, color: [1, 0.5, 0.4], fuerza: 1.6 },
  ambiente: { cielo: [0.7, 0.55, 0.95], suelo: [0.85, 0.6, 0.9] },
  grado: { saturacion: 1.22, resplandor: 0.9, vineta: 0.22 },
};

export default [
  // 20 · «En 2005, el estado cerró el juego,» · el Funcionario, a un lado de la palanca, tira de ella: baliza, monitor en alarma, cartel «JUEGO CERRADO»
  {
    plato: 'loteria', de: 'p164', transicion: 'fundido',
    camara: [
      { pos: [2.0, 1.85, 3.3], mira: [1.95, 1.9, -2.0], focal: 28, empuje: 0.05 },
      { t: 'p169', pos: [-1.6, 1.9, 3.0], mira: [-3.0, 2.7, -3.0], focal: 28, mov: 'corte', empuje: 0.05 },
    ],
    actores: {
      funcionario: {
        en: [1.75, 0, -0.85], mira: 'der', pose: 'alto', expresion: 'serio', habla: false,
        acciones: [
          { t: 'p165', pose: 'empujar', expresion: 'orgulloso' },
          { t: 'p167', pose: 'empujar', expresion: 'serio', bote: true },
          { t: 'p168', pose: 'cruzados', expresion: 'serio' },
          // el cartel «JUEGO CERRADO» queda a su lado: él debajo, señalándolo
          { t: 'p169', en: [-2.4, 0, -1.6], mira: 'izq', pose: 'senalar', expresion: 'orgulloso', bote: true },
        ],
      },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'funcionario', t: 'p168' }],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p167+0.15', 'p168+0.15');
      const pal = piezas.palanca.userData.partes;
      pal.palanca.rotation.z = -3 * k;
      const dentro = t - T('p168');
      pal.baliza.visible = dentro >= 0 && (dentro < 0.3 || Math.floor(dentro * 6) % 2 === 0);
      const ok = piezas.estado.userData.partes;
      ok.ok.visible = dentro < 0.05;
      ok.alarma.visible = dentro >= 0.05;
    },
  },

  // 21 · «diciendo que las ventas iban bajando.» · el Funcionario se encoge de hombros; detrás, la pizarra «VENTAS ↓»
  {
    plato: 'loteria', de: 'p171',
    camara: [
      { pos: [-1.8, 1.45, -0.3], mira: [-5.7, 1.3, -1.6], focal: 28, empuje: 0.04 },
      { t: 'p173', pos: [-2.7, 1.45, -0.3], mira: [-5.7, 1.3, -1.6], focal: 28, empuje: 0.04, dur: 0.25 },
    ],
    actores: {
      funcionario: {
        en: [-5.2, 0, -0.9], mira: 'izq', pose: 'encoger', expresion: 'triste', habla: false,
        acciones: [{ t: 'p174', pose: 'encoger', expresion: 'triste' }],
      },
    },
    efectos: [{ tipo: 'sudor', sobre: 'funcionario', t: 'p175', hasta: 'p177' }],
  },

  // 22 · «El dueño que se rio acabó de socio,» · apretón de manos sobre el mostrador, contrato con su sello delante, monedas en «socio»
  {
    plato: 'licoreria', de: 'p177', luz: { base: 'interior_calido', grado: { resplandor: 0.15 } }, transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [0.0, 1.75, 2.3], mira: [0.0, 1.3, -0.7], focal: 30, empuje: 0.04 },
      { t: 'p182', pos: [0.0, 1.7, 1.95], mira: [0.0, 1.3, -0.7], focal: 30, empuje: 0.05, dur: 0.3 },
    ],
    actores: {
      dueno: {
        en: [0.4, 0.3, -0.75], mira: 'izq', pose: 'ofrecer', expresion: 'risa', habla: false,
        acciones: [{ t: 'p182', expresion: 'codicia', bote: true }, { t: 'p184', expresion: 'risa' }],
      },
      tendero: {
        en: [-0.4, 0.3, -0.75], mira: 'der', pose: 'ofrecer', expresion: 'neutro', habla: false,
        acciones: [{ t: 'p182', expresion: 'pillo', bote: true }, { t: 'p184', expresion: 'contento' }],
      },
    },
    efectos: [{ tipo: 'monedas', sobre: 'dueno', t: 'p184' }],
    alFotograma(_, { plato, piezas, t }) {
      let c = piezas.acto5_contrato;
      if (!c) { c = plato.pon(['contrato', { id: 'acto5_contrato', en: [0.0, 1.06, 0.38], tumbado: true, gira: 6, ancho: 0.7 }]); plato.reposo(c, { visible: false }); }
      c.visible = true;
    },
  },

  // 23 · «y entre dos estados ganaron casi ocho millones.» · la montaña de dinero, el Tendero y la Esposa en la cima
  {
    plato: 'sala', de: 'p185', luz: AMANECER, transicion: 'destello',
    camara: [
      { pos: [2.4, 1.6, 3.2], mira: [2.4, 2.9, -0.6], focal: 28, empuje: 0.04 },
      { t: 'p191', a: ['tendero', 'esposa'], plano: 'medio', altura: -22, lado: -25, focal: 35, empuje: 0.05 },
    ],
    actores: {
      tendero: { en: 'montana_izq', mira: 'der', pose: 'celebrar', expresion: 'risa', habla: false },
      esposa: { en: 'montana_der', mira: 'izq', pose: 'celebrar', expresion: 'risa', habla: false },
    },
    alFotograma(_, { plato, piezas }) {
      // el reloj de pared queda a ras de las piernas de la Esposa en el contrapicado: un cuadro lo tapa
      let q = piezas.acto5_cuadro;
      if (!q) { q = plato.pon(['cuadro', { id: 'acto5_cuadro', en: [2.9, 3.2, -2.7], ancho: 0.85, alto: 0.7, tipo: 'paisaje', marco: '#4a2a18', semilla: 21 }]); plato.reposo(q, { visible: false }); }
      q.visible = true;
    },
    efectos: [
      { tipo: 'billetes', sobre: 'tendero', t: 'p191', n: 14 },
      { tipo: 'monedas', sobre: 'esposa', t: 'p191', n: 14 },
    ],
  },

  // 24 · «Resulta que la lotería solo era tirar el dinero para quien no sacó la cuenta.» · remate en la tienda
  {
    plato: 'tienda', de: 'p193', luz: AMANECER_TIENDA, transicion: 'fundido',
    camara: [
      { pos: [-1.05, 1.5, 2.8], mira: [-1.4, 1.45, 0.0], focal: 35, empuje: 0.1 },
    ],
    actores: {
      tendero: {
        en: [-1.5, 0, -0.45], mira: 'der', pose: 'sostener', expresion: 'orgulloso', habla: false,
        acciones: [{ t: 'p203', expresion: 'pillo' }, { t: 'p207', expresion: 'guino', bote: true }],
      },
    },
    efectos: [{ tipo: 'brillos', sobre: 'tendero', t: 'p207' }],
    alFotograma(_, { plato, piezas }) {
      // la calculadora grande con la cuenta y la papelera limpia (las del plató se esconden y entran las de este plano)
      let c = piezas.acto5_calc;
      if (!c) {
        c = plato.pon(['calculadora', { id: 'acto5_calc', en: [-1.0, 1.38, 0.0], escala: 0.7, texto: '$7.9M', gira: -4 }]);
        plato.reposo(c, { visible: false });
      }
      let pa = piezas.acto5_papelera;
      if (!pa) {
        pa = plato.pon(['tienda_papelera', { id: 'acto5_papelera', en: [-1.8, 0, 0.2], papeles: 0 }]);
        plato.reposo(pa, { visible: false });
      }
      c.visible = true; pa.visible = true;
      piezas.calculadora.visible = false; piezas.papelera.visible = false;
    },
  },
];
