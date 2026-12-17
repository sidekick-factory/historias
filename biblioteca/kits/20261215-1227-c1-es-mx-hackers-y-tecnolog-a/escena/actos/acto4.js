// acto4 — el mecanismo (planos 16-18, p145-p177): la tienda cobra, la tarjeta del vecino, el vecino era un banco.
import { anclaDe, lleva, esconde, rampa, suave, pulso, T, entre } from '../ayudas.js';

const FRIO = { base: 'noche' };

export default [
  // 16 — «y el dinero iba a quien la había hecho»: el tendero cobra las monedas
  { plato: 'calle', de: 'p145', luz: FRIO,
    camara: [
      { pos: [0.7, 1.5, 0.5], mira: [0.5, 1.0, -2.4], focal: 35, empuje: 0.04 },
      { t: 'p147', pos: [0.5, 1.4, -0.1], mira: [0.5, 1.15, -2.0], focal: 35, mov: 'rafaga', dur: 0.4, empuje: 0.03 },
      { t: 'p151', pos: [0.6, 1.5, 0.3], mira: [0.5, 1.05, -2.4], focal: 35, mov: 'suave', dur: 0.9 },
    ],
    actores: {
      melena: { en: 'tras_mostrador', mira: 'der', pose: 'ofrecer', expresion: 'codicia',
        acciones: [{ t: 'p147', expresion: 'contento', bote: true }, { t: 'p150', expresion: 'codicia', pose: 'frotar' }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'melena', ancla: 'manoDer', t: 'p147', n: 16, dur: 1.4 },
      { tipo: 'monedas', en: [0.5, 1.0, -1.9], t: 'p150', n: 12, dur: 1.2 },
      { tipo: 'brillos', sobre: 'melena', t: 'p149' },
    ] },

  // 17 — «la tarjeta del vecino»: melena pasa la tarjeta mientras el vecino duerme
  { plato: 'calle', de: 'p154', luz: FRIO, transicion: 'corte',
    camara: [
      { a: ['vecino', 'melena'], alto: 3.1, apunta: 0.55, focal: 35, empuje: 0.03 },
      { t: 'p158', pos: [0.4, 1.5, 0.3], mira: [0.4, 1.2, -2.1], focal: 35, mov: 'suave', dur: 0.7 },
      { t: 'p163', pos: [0.4, 1.35, -0.2], mira: [0.4, 1.2, -1.85], focal: 35, mov: 'rafaga', dur: 0.35 },
      { t: 'p168', pos: [0.5, 1.5, 0.4], mira: [0.5, 1.2, -2.3], focal: 35, mov: 'suave', dur: 0.8 },
    ],
    actores: {
      vecino: { en: 'vecino', mira: 'der', expresion: 'dormido', pose: 'cruzados' },
      melena: { en: 'tras_mostrador', mira: 'izq', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p158', pose: 'ofrecer', expresion: 'pillo', bote: true }, { t: 'p163', expresion: 'codicia', pose: 'frotar' }, { t: 'p167', pose: 'ofrecer', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'vecino', t: 'p154', hasta: 'p171' },
      { tipo: 'monedas', en: [0.5, 1.15, -1.9], t: 'p161', n: 10, dur: 1.2 },
      { tipo: 'monedas', en: [0.5, 1.15, -1.9], t: 'p163', n: 12, dur: 1.2 },
      { tipo: 'monedas', en: [0.5, 1.15, -1.9], t: 'p165', n: 12, dur: 1.2 },
      { tipo: 'monedas', en: [0.5, 1.15, -1.9], t: 'p167', n: 14, dur: 1.2 },
      { tipo: 'monedas', en: [0.5, 1.15, -1.9], t: 'p169', n: 16, dur: 1.2 },
      { tipo: 'brillos', en: [0.5, 1.2, -1.7], t: 'p165' },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      if (!piezas.acto4_tarjeta) {
        const p = plato.pon(['tarjeta', { id: 'acto4_tarjeta', ancho: 0.4, color: '#3565d8' }]);
        plato.reposo(p, { visible: false });
      }
      const tj = piezas.acto4_tarjeta;
      if (!tj) return;
      // aparece sobre el vecino en p157-p160 y vuela a la tienda; luego se pasa (sube y baja) una y otra vez
      const vuelo = suave(t, 'p157', 'p160');
      const ini = [-0.9, 1.5, -0.6], fin = [0.5, 1.07, -1.75];
      const swipe = t > T('p161') ? Math.sin((t - T('p161')) * 11) : 0;
      const k = rampa(t, 'p157', 'p160');
      if (t < T('p157')) { esconde(tj); return; }
      const x = ini[0] + (fin[0] - ini[0]) * vuelo;
      const y = ini[1] + (fin[1] - ini[1]) * vuelo + 0.03 * swipe * (k >= 1 ? 1 : 0);
      const z = ini[2] + (fin[2] - ini[2]) * vuelo;
      lleva(tj, [x + 0.13 * swipe * (k >= 1 ? 1 : 0), y, z], { camara, acerca: 0.05, gira: [0, 0, -8 + 12 * swipe] });
    } },

  // 18 — «Y aquí el vecino era un banco»: barrido de la tienda al edificio, el banquero dormido
  { plato: 'calle', de: 'p171', luz: FRIO,
    camara: [
      { pos: [2.4, 1.9, 8.5], mira: [2.6, 1.7, -3], focal: 24, empuje: 0 },
      { t: 'p172', pos: [5.5, 1.3, 1.8], mira: [5.5, 1.35, -3.5], focal: 30, mov: 'rafaga', dur: 0.5 },
      { t: 'p175', pos: [5.5, 1.25, 1.2], mira: [5.5, 1.3, -3.5], focal: 30, mov: 'suave', dur: 1.3 },
    ],
    actores: {
      vecino: { en: 'vecino', mira: 'der', expresion: 'dormido', pose: 'cruzados' },
      melena: { en: 'tras_mostrador', mira: 'izq', pose: 'ofrecer', expresion: 'contento' },
      banquero: { en: 'puerta_banco', mira: 'izq', expresion: 'dormido', pose: 'cruzados',
        acciones: [{ t: 'p175', expresion: 'nervioso', pose: 'taparse', bote: true }] },
    },
    sacudidas: [{ t: 'p177', fuerza: 1.2 }],
    efectos: [
      { tipo: 'zetas', sobre: 'vecino', t: 'p171', hasta: 'p174' },
      { tipo: 'zetas', sobre: 'banquero', t: 'p172', hasta: 'p175' },
      { tipo: 'sudor', sobre: 'banquero', t: 'p175', hasta: 'p178' },
      { tipo: 'exclamacion', sobre: 'banquero', t: 'p177' },
    ] },
];
