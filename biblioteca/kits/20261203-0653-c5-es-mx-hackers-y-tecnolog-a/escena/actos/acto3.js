// acto3: planos 13-17 (p87 - p127): el intruso se esfuma antes del rastreo, la trampa SDInet, la guarida (reloj y venta) y la pregunta.
// Platós: lab (noche), sdinet, guarida (x2), lab (atardecer).
import { rampa, suave, pulso, T } from '../ayudas.js';

const TAU = Math.PI * 2;

export default [
  // 13 · p87-p95 · «Pero nunca se queda lo suficiente para rastrearlo.»
  // La terminal pasa de LOGIN a DESCONECTADO en p92: el intruso se esfuma en humo y la cámara sube al reloj.
  {
    plato: 'lab', de: 'p87', luz: 'noche',
    camara: [
      { a: ['astronomo', 'intruso'], alto: 4.4, lado: -6, altura: -3, apunta: 0.5, desplaza: [0, 0.07], balanceo: -5, focal: 35, empuje: 0.05 },
      { t: 'p92', pos: [0.4, 1.3, 4.8], mira: [0.7, 1.9, -3.5], focal: 30, balanceo: 4, empuje: 0.04, dur: 0.35 },
    ],
    actores: {
      astronomo: { en: [-0.3, 0, 0.35], mira: 'der', pose: 'rascar', expresion: 'enfado',
        acciones: [{ t: 'p92', expresion: 'enfado', bote: true, pose: 'sostener' }, { t: 'p94', pose: 'jarras' }] },
      intruso: { en: [0.75, 0, -0.55], mira: 'izq', pose: 'teclear', expresion: 'pillo',
        acciones: [{ t: 'p91', expresion: 'sorpresa' }, { t: 'p92', visible: false }] },
    },
    efectos: [
      { tipo: 'humo', en: [0.75, 0.9, -0.55], t: 'p92', escala: 1.8, n: 14 },
      { tipo: 'humo', en: [0.36, 1.1, -1.55], t: 'p92+0.1', escala: 1.2 },
      { tipo: 'enfado', junto: 'astronomo', t: 'p94', dir: -1 },
      { tipo: 'exclamacion', sobre: 'astronomo', t: 'p92+0.15' },
    ],
    sacudidas: [{ t: 'p92', fuerza: 1.2 }],
    alFotograma(_, { t, piezas }) {
      const parte = piezas.terminales.userData.partes;
      const off = t >= T('p92');
      const login = piezas.terminal_login, apagada = piezas.terminal_off;
      if (!off) { login.visible = true; parte.t6.visible = false; }
      else { apagada.visible = true; parte.t3.visible = false; }
    },
  },

  // 14 · p95-p105 · «Entonces inventa un proyecto militar secreto, lleno de papeleo aburridísimo.»
  // Bombilla, el cartel SDInet baja y se balancea; en p101 la cámara se abre y las pilas de carpetas crecen hasta el techo.
  {
    plato: 'sdinet', de: 'p95', luz: 'interior_calido', transicion: 'fundido',
    camara: [
      { pos: [0.35, 1.3, 4.3], mira: [0.4, 2.2, -2.9], focal: 40, empuje: 0.03 },
      { t: 'p101', a: ['astronomo', 'pilas'], alto: 4.6, apunta: 0.5, lado: 8, desplaza: [0, 0.1], empuje: 0.03, dur: 0.45 },
    ],
    actores: {
      astronomo: { en: [0.95, 0, 0.4], mira: 'izq', pose: 'senalar', expresion: 'pillo',
        acciones: [
          { t: 'p96', bote: true, expresion: 'contento' },
          { t: 'p99', anda: [-0.9, 0, 0.5], dur: 0.8, mira: 'izq' },
          { t: 'p101', pose: 'celebrar', expresion: 'contento', mira: 'izq' },
        ] },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'astronomo', t: 'p96' },
      { tipo: 'polvo', en: [-2.5, 0.1, -1.0], t: 'p102', escala: 1.4 },
      { tipo: 'polvo', en: [-1.2, 0.1, -2.2], t: 'p103' },
    ],
    alFotograma(_, { t, piezas }) {
      // el cartel entra desde arriba y se balancea con amortiguación desde p96
      const pend = piezas.cartel_sdinet.userData.partes.pendulo;
      const k = rampa(t, 'p96', 'p97+0.3');
      pend.position.y = (1 - suave(t, 'p96', 'p97+0.3')) * 1.0;
      const dt = Math.max(0, t - T('p97+0.3'));
      pend.rotation.z = k < 1 ? 0.12 * (1 - k) : 0.1 * Math.exp(-dt * 1.6) * Math.cos(dt * 7);
      // las pilas crecen carpeta a carpeta (aplastadas): de casi nada a su altura completa
      const g = (id, a, b) => { piezas[id].scale.y = 0.06 + 0.94 * suave(t, a, b); };
      g('pilas', 'p100', 'p103+0.2');
      g('pila1', 'p101', 'p104');
      g('pila2', 'p101+0.2', 'p104+0.1');
      g('pila3', 'p101', 'p104');
    },
  },

  // 15 · p105-p115 · «Se lo traga durante horas, y por fin lo ubican:»
  // El reloj de la pared corre a toda velocidad; al final se frena en seco, y el intruso se tapa.
  {
    plato: 'guarida', de: 'p105', luz: 'interior_frio', transicion: 'corte',
    camara: [
      { pos: [0.0, 1.5, 2.4], mira: [0.7, 1.7, -2.7], focal: 35, empuje: 0.04 },
      { t: 'p113', pos: [0.1, 1.4, 1.9], mira: [0.5, 1.6, -2.4], focal: 35, empuje: 0.08, dur: 0.3 },
    ],
    actores: {
      intruso: { en: 'intruso', mira: 'der', pose: 'teclear', expresion: 'aburrido',
        acciones: [
          { t: 'p108', expresion: 'dormido' },
          { t: 'p112', expresion: 'sorpresa' },
          { t: 'p114', pose: 'taparse', expresion: 'miedo', tiembla: true, dur: 0.8 },
        ] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'intruso', t: 'p106', hasta: 'p111' },
      { tipo: 'exclamacion', sobre: 'intruso', t: 'p114' },
      { tipo: 'onda', sobre: 'intruso', t: 'p114' },
    ],
    sacudidas: [{ t: 'p114', fuerza: 1.2 }],
    alFotograma(_, { t, piezas }) {
      // el reloj (1800 veces más rápido) se queda clavado en p113
      const P = piezas.reloj_g.userData.partes;
      const h = 3.5 + (Math.min(t, T('p113')) * 1800) / 3600;
      P.horaria.rotation.z = -((h % 12) / 12) * TAU;
      P.minutero.rotation.z = -(h % 1) * TAU;
      // luz de alarma roja sobre la ventana-foco al ubicarlo: el neón del rayo parpadea
    },
  },

  // 16 · p115-p121 · «vendía lo robado a los soviéticos.»
  {
    plato: 'guarida', de: 'p115', luz: 'interior_frio', transicion: 'corte',
    camara: [
      { a: ['intruso', 'sovietico'], plano: 'americano', lado: 8, focal: 40, apunta: 0.55, empuje: 0.05 },
    ],
    actores: {
      intruso: { en: [0.7, 0, -0.1], mira: 'der', pose: 'sostener', objeto: 'maletin', mano: 'der', expresion: 'pillo',
        acciones: [
          { t: 'p116', pose: 'ofrecer' },
          { t: 'p117', objeto: null, pose: 'abajo' },
          { t: 'p119', objeto: 'saco', mano: 'izq', pose: 'sostener', expresion: 'codicia', bote: true },
        ] },
      sovietico: { en: [1.75, 0, 0.05], mira: 'izq', pose: 'abajo', expresion: 'serio',
        acciones: [
          { t: 'p117', objeto: 'maletin', mano: 'izq', pose: 'sostener', expresion: 'contento', bote: true },
          { t: 'p118', objeto: 'saco', mano: 'der', pose: 'ofrecer' },
          { t: 'p119', objeto: null, pose: 'abajo', expresion: 'risa' },
        ] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'sovietico', ancla: 'manoDer', t: 'p119', n: 12 },
      { tipo: 'brillos', sobre: 'sovietico', t: 'p117' },
    ],
  },

  // 17 · p121-p127 · «¿Pero cómo lo delataron nueve segundos?»
  {
    plato: 'lab', de: 'p121', luz: 'atardecer', transicion: 'corte',
    camara: [
      { pos: [-0.75, 1.4, 3.4], mira: [-0.75, 1.5, 0.0], focal: 40, empuje: 0.07 },
    ],
    actores: {
      astronomo: { en: [-1.15, 0, 0.0], mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [{ t: 'p124', pose: 'rascar', expresion: 'sospecha' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'astronomo', t: 'p122' },
      { tipo: 'sudor', sobre: 'astronomo', t: 'p124', hasta: 'p127' },
    ],
    alFotograma(_, { t, plato, piezas }) {
      // un «9» enorme flotando junto a su cabeza (cartel que se crea la primera vez)
      let n = plato.piezas.cartel_nueve;
      if (!n) {
        n = plato.pon(['cartel', { id: 'cartel_nueve', tipo: 'pared', texto: '9', ancho: 0.7, altoCartel: 0.8, fondo: '#1148c9', colorTexto: '#ffd23f', en: [-0.4, 1.55, 0.0] }]);
        plato.reposo?.(n, { visible: false });
      }
      n = plato.piezas.cartel_nueve || n;
      n.visible = true;
      const k = 1 + 0.08 * pulso(t, 'p125', 'p126f');
      n.scale.setScalar(k);
    },
  },
];
