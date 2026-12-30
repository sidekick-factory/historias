// acto5 — el remate (planos 22–25, p174–p217): el millonario paga y sale feliz; la fachada con su letrero; los cómplices
// «cuelgan la gorra»; el maletín que se cierra. El último fotograma es el destello del remate: nada después.
import { rampa, lleva, T } from '../ayudas.js';

const CAMBIO = 'p212';   // desde aquí el banco es solo un decorado

export default [
  // ───────────── 22 · p174–p185 · «Al final entregó cincuenta mil dólares para un negocio, y salió feliz.»
  {
    plato: 'banco', de: 'p181', luz: 'interior_calido', transicion: 'destello',
    camara: [
      { pos: [1.0, 1.6, 5.9], mira: [0.15, 1.25, 0.8], focal: 30, empuje: 0.05 },
      // golpe: en p177 el maletín cambia de manos y la cámara se cierra hacia él
      { t: 'p185', pos: [0.9, 1.55, 5.0], mira: [0.15, 1.25, 0.8], focal: 30, dur: 0.35, empuje: 0.05 },
      // p180: el millonario echa a andar hacia la puerta; la cámara se abre y lo acompaña hasta allí
      { t: 'p189', pos: [1.8, 1.8, 8.8], mira: [1.4, 1.4, 2.0], focal: 28, mov: 'suave', dur: 1.2, empuje: 0.03 },
    ],
    actores: {
      millonario: {
        en: [-0.55, 0, 1.0], mira: 'der', pose: 'ofrecer', objeto: 'maletin', mano: 'der', expresion: 'orgulloso',
        acciones: [
          { t: 'p185', objeto: null, pose: 'jarras', expresion: 'contento' },
          { t: 'p188', expresion: 'risa', pose: 'arriba' },
          { t: 'p188f', anda: 'puerta', dur: 1.7, pose: 'arriba', expresion: 'risa' },
        ],
      },
      estafador: {
        en: [0.85, 0, 1.0], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p183', expresion: 'sorpresa', pose: 'ofrecer' },
          { t: 'p185', expresion: 'codicia', pose: 'sostener', objeto: 'maletin', mano: 'izq' },
          { t: 'p189', pose: 'frotar' },
          { t: 'p192', expresion: 'pillo' },
        ],
      },
      cajero1: {
        en: 'cajero1', mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p185', expresion: 'contento' }, { t: 'p193', expresion: 'guino' }],
      },
      apostador1: {
        en: [-1.6, 0, 1.7], mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p185', expresion: 'pillo' }, { t: 'p195', expresion: 'risa' }],
      },
    },
    efectos: [
      { tipo: 'billetes', en: [0.15, 1.3, 1.1], t: 'p185', n: 12 },
      { tipo: 'monedas', en: [0.15, 1.3, 1.1], t: 'p185', n: 10 },
      { tipo: 'brillos', sobre: 'estafador', t: 'p186' },
    ],
    alFotograma(_, { piezas }) {
      // el maletín va de mano en mano: el del mostrador no está en este plano
      if (piezas.maletin) piezas.maletin.visible = false;
      if (piezas.fajos) piezas.fajos.visible = false;
    },
  },

  // ───────────── 23 · p186–p197 · «El gran experto en estafadores, timado por un edificio y un letrero.»
  {
    plato: 'calle', de: 'p198', luz: { base: 'amanecer', sol: { az: 55, el: 13 } }, transicion: 'fundido',
    multitudes: [],
    camara: [
      { pos: [4.3, 4.2, 10.2], mira: [4.3, 4.2, -0.7], focal: 35, empuje: 0 },
      // pull-back lento: la fachada se hace entera y el letrero BANCO queda enmarcado
      { t: 'p198', pos: [4.3, 4.35, 12.6], mira: [4.3, 4.2, -0.7], focal: 35, mov: 'suave', dur: 3.4, empuje: 0 },
    ],
    actores: {
      millonario: {
        en: [4.3, 0, -0.1], mira: 'der', pose: 'arriba', expresion: 'risa', visible: false,
        acciones: [
          { t: 'p198', visible: true },
          { t: 'p198', anda: [4.3, 0, 2.6], dur: 2.0 },
          { t: 'p203', expresion: 'contento', pose: 'jarras' },
          { t: 'p207', expresion: 'orgulloso' },
        ],
      },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'millonario', t: 'p206', dur: 1.4 },
      { tipo: 'polvo', en: [4.3, 0.1, 0.6], t: 'p198+0.2' },
      { tipo: 'brillos', en: [4.3, 4.1, 0.3], t: 'p209', escala: 2.2 },
    ],
    alFotograma(_, { t, piezas }) {
      if (piezas.cartel_banco) piezas.cartel_banco.visible = true;
      if (piezas.cartel_viejo) piezas.cartel_viejo.visible = false;
      // la puerta del edificio viejo se abre justo antes de que salga
      const h = piezas.fachada_vieja && piezas.fachada_vieja.userData.partes.hoja;
      if (h) h.rotation.y = -1.25 * Math.min(1, Math.max(0, (t - (T('p198') - 0.25)) / 0.35));
    },
  },

  // ───────────── 24 · p198–p209 · «En todo ese banco, casi lo único que no era de utilería»
  {
    plato: 'banco', de: 'p212', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { pos: [0.2, 1.6, 6.4], mira: [-0.2, 1.1, 1.0], focal: 30, empuje: 0.04 },
      // se desplaza hacia los costales de rondanas
      { t: 'p216', pos: [-0.8, 1.5, 5.2], mira: [-2.6, 0.9, 2.0], focal: 34, mov: 'suave', dur: 1.6, empuje: 0.04 },
    ],
    actores: {
      estafador: {
        en: [1.4, 0, 2.3], mira: 'izq', pose: 'jarras', expresion: 'pillo',
        acciones: [{ t: 'p221', expresion: 'guino' }],
      },
      cajero1: {
        en: 'cajero1', mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p212', pose: 'rascar', expresion: 'neutro' }, { t: 'p213', pose: 'abajo' }, { t: 'p216', expresion: 'aburrido' }],
      },
      cajero2: {
        en: 'cajero2', mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p212+0.1', pose: 'rascar', expresion: 'neutro' }, { t: 'p213', pose: 'abajo' }, { t: 'p216', expresion: 'aburrido' }],
      },
      apostador1: {
        en: [-1.5, 0, 1.3], mira: 'der', pose: 'abajo', expresion: 'pillo',
        acciones: [{ t: 'p212+0.2', pose: 'rascar', expresion: 'neutro' }, { t: 'p213+0.1', pose: 'abajo' }, { t: 'p215', expresion: 'aburrido' }],
      },
      apostador2: {
        en: [0.5, 0, 1.4], mira: 'izq', pose: 'abajo', expresion: 'enfado',
        acciones: [{ t: 'p212', pose: 'rascar', expresion: 'neutro' }, { t: 'p213+0.2', pose: 'abajo' }, { t: 'p216', expresion: 'aburrido' }],
      },
      mensajero: {
        en: [-0.6, 0, 2.1], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p212+0.1', pose: 'rascar', expresion: 'neutro' }, { t: 'p214', pose: 'abajo' }, { t: 'p216', expresion: 'aburrido' }],
      },
    },
    efectos: [
      { tipo: 'polvo', en: 'costal', t: 'p217', escala: 1.3 },
      { tipo: 'polvo', en: [-1.0, 0.05, 2.0], t: 'p218+0.1', escala: 1.0 },
    ],
  },

  // ───────────── 25 · p210–p217 · «era su dinero, y ya no era suyo»
  {
    plato: 'banco', de: 'p222', luz: 'amanecer',
    camara: [
      { pos: [0.2, 1.35, 4.9], mira: [0.2, 1.0, 1.2], focal: 36, empuje: 0.06 },
      // p213: se cierra el maletín, la cámara aprieta
      { t: 'p224', pos: [0.2, 1.35, 4.4], mira: [0.2, 1.0, 1.2], focal: 38, mov: 'suave', dur: 1.0, empuje: 0.05 },
    ],
    actores: {
      estafador: {
        en: [0.2, 0, 1.2], mira: 'der', pose: 'abajo', expresion: 'codicia',
        acciones: [{ t: 'p224', expresion: 'guino' }, { t: 'p225', pose: 'sostener', objeto: 'maletin', mano: 'der' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [0.2, 1.05, 1.7], t: 'p223', dur: 1.0, escala: 1.2 },
      { tipo: 'destello', en: [0.2, 1.1, 1.7], t: 'p226', dur: 0.5, escala: 1.1 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      // el maletín abierto, en sus manos (inclinado hacia la cámara); entre p213 y p214 la tapa se cierra y él lo endereza
      const k = rampa(t, 'p223f', 'p225');
      const m = piezas.maletin;
      if (!m) return;
      if (t >= T('p225')) { m.visible = false; if (piezas.fajos) piezas.fajos.visible = false; return; }
      lleva(m, [0.2, 0.86 + 0.08 * k, 1.55], { camara, gira: [40 + 40 * k, 0, 0], escala: 1.15 });
      const tapa = m.userData.partes.tapa;
      if (tapa) tapa.rotation.x = -(72 * Math.PI / 180) * (1 - k);
      if (piezas.fajos) piezas.fajos.visible = false;
    },
  },
];
