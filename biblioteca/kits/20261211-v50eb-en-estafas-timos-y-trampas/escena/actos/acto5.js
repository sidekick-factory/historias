// acto5 — p175 → fin: el uniforme manda (21 plaza/día, 22 comisaría/noche, 23 plaza/atardecer, 24 plaza/amanecer).
import { Pieza, registrar } from '../motor/src/motor.js';

// La estatua del plano 24: el zapatero en bronce (casco, bigote grande, botones dorados, manos en jarras) sobre el pedestal
// de la plaza. La pieza `estatua` del plató (una figura genérica con espada) queda oculta; el plano 24 saca esta.
registrar('estatua_zapatero_bronce', {
  mundo: 'comun', desc: 'El zapatero en bronce sobre pedestal de piedra: casco, bigote, botones dorados, manos en jarras (3,3 m).',
  op: { color: '#b58a4a' },
}, (o) => {
  const p = new Pieza('estatua_zapatero_bronce');
  const c = o.color, oscuro = '#8f6a35', claro = '#cfa459', oro = '#f2c85a', piedra = '#cfcabf';
  const y0 = 1.0;
  // pedestal
  p.caja({ tam: [1.2, 0.2, 1.2], color: '#bdb8ac' });
  p.caja({ tam: [0.95, 0.65, 0.95], en: [0, 0.2, 0], color: piedra });
  p.caja({ tam: [1.1, 0.15, 1.1], en: [0, 0.85, 0], color: '#bdb8ac' });
  // piernas y botas
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.07, alto: 0.62, en: [s * 0.17, y0, 0], lados: 8, color: oscuro });
    p.caja({ tam: [0.2, 0.09, 0.3], en: [s * 0.17, y0, 0.06], color: oscuro });
  }
  // torso en forma de alubia, ancho como el uniforme del zapatero
  const yT = y0 + 0.6;
  p.torno({ perfil: [[0.001, 0], [0.3, 0.04], [0.38, 0.3], [0.38, 0.55], [0.31, 0.8], [0.17, 0.93], [0.001, 0.98]], lados: 14, en: [0, yT, 0], color: c });
  // cinturón y hebilla
  p.torno({ perfil: [[0.385, 0.3], [0.41, 0.3], [0.41, 0.4], [0.385, 0.4]], lados: 14, en: [0, yT, 0], color: oscuro });
  p.caja({ tam: [0.13, 0.11, 0.05], en: [0, yT + 0.295, 0.395], color: oro });
  // botones dorados
  for (const [y, z] of [[0.48, 0.385], [0.62, 0.37], [0.76, 0.31]]) p.esfera({ radio: 0.042, en: [0, yT + y, z], lados: 8, color: oro });
  // brazos en jarras
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * 0.3, yT + 0.78, 0], [s * 0.6, yT + 0.58, 0.04], [s * 0.4, yT + 0.36, 0.1]], radio: 0.07, lados: 8, color: c });
  // cabeza, casco, bigote
  const yH = yT + 1.2;
  p.esfera({ radio: 0.36, en: [0, yH, 0], lados: 16, color: claro });
  p.esfera({ radio: 0.4, en: [0, yH + 0.1, 0], media: true, lados: 16, color: c });
  p.cilindro({ radio: 0.5, alto: 0.05, en: [0, yH + 0.08, 0], lados: 20, color: oscuro });
  p.caja({ tam: [0.52, 0.09, 0.07], centro: true, en: [0, yH - 0.11, 0.33], color: oscuro });
  p.esfera({ radio: 0.05, en: [0, yH - 0.02, 0.36], lados: 8, color: claro });
  for (const s of [-1, 1]) p.caja({ tam: [0.14, 0.035, 0.04], centro: true, en: [s * 0.13, yH + 0.09, 0.34], color: oscuro });
  return p.fin();
});

// La estatua se saca la primera vez que hace falta y vuelve a quedar oculta en reposo.
const enciendeEstatua = (_, { plato, piezas }) => {
  let e = piezas.estatua_bronce;
  if (!e) { e = plato.pon(['estatua_zapatero_bronce', { en: [3.4, 0, 1.2], id: 'estatua_bronce' }]); plato.reposo(e, { visible: false }); }
  e.visible = true;
};

const SOLDADO = { objeto: 'lanza', pose: 'sostener', expresion: 'serio' };

export default [
  // 21 · p175 «Los soldados no miraron al hombre. Miraron el uniforme»
  {
    plato: 'plaza', de: 'p181', transicion: 'corte', luz: 'dia', multitudes: ['tropa'],
    camara: [
      { a: [-1.3, 1.45, 1.2], alto: 1.9, lado: 0, apunta: 0.5, focal: 35, empuje: 0.05 },
      { t: 'p189', a: 'zapatero', plano: 'detalle', apunta: 0.55, focal: 40, empuje: 0.05 },
    ],
    actores: {
      soldado: { en: [-1.75, 0, 1.2], mira: 'der', cara: [0.45, -0.85], expresion: 'sorpresa', ...SOLDADO,
        acciones: [{ t: 'p189', expresion: 'serio', cara: [0.4, -0.7] }] },
      zapatero: { en: [-0.95, 0, 1.2], mira: 'izq', pose: 'jarras', expresion: 'neutro',
        acciones: [{ t: 'p189', expresion: 'orgulloso' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'zapatero', ancla: 'pecho', t: 'p189', dur: 1.6, escala: 1.4, n: 10 },
    ],
  },

  // 22 · p184 «Lo atraparon diez días después: un excompañero de celda lo delató»
  {
    plato: 'comisaria', de: 'p193', transicion: 'fundido',
    camara: [
      { pos: [1.3, 1.5, 2.4], mira: [1.1, 1.35, -2], focal: 28, empuje: 0.04 },
      { t: 'p201', a: 'zapatero', alto: 6.2, lado: 0, apunta: 0.5, focal: 35, empuje: 0.03 },
    ],
    actores: {
      excompanero: { en: [0.1, 0, -1.2], mira: 'der', pose: 'abajo', expresion: 'pillo',
        acciones: [{ t: 'p201', pose: 'senalar', mira: 'izq', expresion: 'pillo' }] },
      policia: { en: [1.6, 0, -1.5], mira: 'izq', pose: 'jarras', expresion: 'neutro',
        acciones: [{ t: 'p195', expresion: 'sospecha' }, { t: 'p202', expresion: 'sorpresa', mira: 'izq' }] },
      zapatero: { en: 'callejon', espaldas: true, mira: 'izq', pose: 'abajo', expresion: 'miedo',
        acciones: [{ t: 'p203', tiembla: true, dur: 1.2 }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'policia', t: 'p202' },
    ],
  },

  // 23 · p195 «Quedó mal el orgulloso ejército del káiser: obedeció a un disfraz»
  {
    plato: 'plaza', de: 'p208', transicion: 'corte', multitudes: ['tropa'],
    luz: { base: 'atardecer', sol: { az: 40, el: 11, color: [1.0, 0.62, 0.34], fuerza: 1.5 }, ambiente: { cielo: [0.42, 0.38, 0.7], suelo: [0.46, 0.32, 0.4] }, grado: { exposicion: 1.1 } },
    camara: [
      { pos: [-0.2, 1.6, 8.4], mira: [-0.2, 1.3, 1.2], focal: 24, empuje: 0.04 },
      { t: 'p215', a: 'coronel', plano: 'medio', lado: 8, focal: 40, mov: 'rafaga', empuje: 0.05 },
    ],
    actores: {
      zapatero: { en: [1.4, 0.9, 2.0], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p211', pose: 'jarras', expresion: 'orgulloso', bote: true }] },
      coronel: { en: [-1.9, 0, 2.4], mira: 'der', pose: 'taparse', expresion: 'dolor',
        acciones: [{ t: 'p215', tiembla: true, dur: 1.0 }] },
      soldado: { en: [-2.3, 0, 0.9], pose: 'alto', expresion: 'serio', mira: 'der' },
      soldado2: { en: [-1.4, 0, 0.7], pose: 'alto', expresion: 'serio', mira: 'der' },
      soldado3: { en: [-0.5, 0, 0.9], pose: 'alto', expresion: 'serio', mira: 'der' },
      soldado4: { en: [2.6, 0, 0.8], pose: 'alto', expresion: 'serio', mira: 'izq' },
      soldado5: { en: [3.5, 0, 0.6], pose: 'alto', expresion: 'serio', mira: 'izq' },
      soldado6: { en: [0.4, 0, 0.6], pose: 'alto', expresion: 'serio', mira: 'der' },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'coronel', t: 'p215', hasta: 'p218f' },
    ],
  },

  // 24 · p206 «Hoy tiene estatua frente a ese ayuntamiento: probó que un uniforme manda más que un hombre»
  {
    plato: 'plaza', de: 'p219', transicion: 'fundido', multitudes: ['tropa'],
    luz: { base: 'amanecer', sol: { az: 38, el: 15, color: [1.0, 0.76, 0.42], fuerza: 1.5 }, ambiente: { cielo: [0.5, 0.46, 0.72], suelo: [0.5, 0.38, 0.4] }, grado: { exposicion: 1.12, saturacion: 1.15 } },
    camara: [
      { a: [3.4, 2.1, 1.2], alto: 3.4, lado: -8, altura: -4, focal: 35, empuje: 0.04 },
      { t: 'p222', pos: [0.4, 2.2, 9.0], mira: [2.0, 3.6, -1], focal: 30, mov: 'rafaga', dur: 3.2, empuje: 0.015 },
    ],
    actores: {
      nino: { en: [1.7, 0, 3.0], mira: 'der', pose: 'senalar', expresion: 'contento',
        acciones: [{ t: 'p221', salta: 0.15, dur: 0.4 }, { t: 'p226', expresion: 'risa', salta: 0.2, dur: 0.4 }] },
    },
    alFotograma: enciendeEstatua,
    efectos: [
      { tipo: 'brillos', en: [3.4, 2.7, 1.8], t: 'p226', dur: 2.2, escala: 2.2, n: 12 },
    ],
  },
];
