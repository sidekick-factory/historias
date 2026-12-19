// acto4 — planos 20 a 25 (p166–p223): apostar a las ocho, el salón, los corredores, el tribunal y el remate.
import { rampa, suave, lleva, esconde, T } from '../ayudas.js';

// ---- plano 20: los ocho boletos del mostrador (las 8 combinaciones de 4 y 6) ----
const COMBOS = ['444', '446', '464', '466', '644', '646', '664', '666'];
const bolX = (i) => -1.0 + i * 0.3;               // la hilera, de izquierda a derecha, sobre el mostrador
function boleto(plato, piezas, i) {
  const id = 'ocho_' + i;
  if (!piezas[id]) {
    const g = plato.pon(['cartel', { tipo: 'pared', texto: COMBOS[i], ancho: 0.26, altoCartel: 0.2, fondo: '#fff6dc', colorTexto: COMBOS[i][0] === '4' ? '#d6221c' : '#1f56d6', id }]);
    plato.reposo(g, { visible: false });
  }
  return piezas[id];
}

// ---- plano 25: la máquina vacía y en calma; solo la 6 asoma por el tubo del centro ----
function maquinaVacia(piezas) {
  const P = piezas.maquina.userData.partes, s = piezas.maquina.userData.sitios;
  for (let d = 0; d < 3; d++) for (let n = 0; n < 10; n++) {
    const b = P[`b${d}_${n}`];
    if (d === 1 && n === 6) { b.visible = true; b.position.set(s.boca[1][0], s.boca[1][1] + 0.1, s.boca[1][2]); } else b.visible = false;
  }
}

export default [
  // ============ 20 · p166–p175 · «Y para cobrar, había que apostar justo a esas ocho» ============
  {
    plato: 'tienda', de: 'p166', transicion: 'fundido',
    camara: [
      { a: ['complice', 'complice2'], plano: 'medio', lado: 20, focal: 35, empuje: 0.05 },
      { t: 'p172+0.1', pos: [0.1, 1.75, 4.3], mira: [0.1, 1.1, 0.5], focal: 28, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      complice: {
        en: 'complice', mira: 'der', pose: 'ofrecer', expresion: 'codicia',
        acciones: [
          { t: 'p170', bote: true, expresion: 'risa' },
          { t: 'p172', anda: [-1.5, 0, 1.7], dur: 0.7 },
          { t: 'p173', mira: 'der', pose: 'senalar', expresion: 'codicia' },
        ],
      },
      complice2: {
        en: 'complice2', mira: 'izq', pose: 'jarras', expresion: 'pillo',
        acciones: [
          { t: 'p170', bote: true },
          { t: 'p172', anda: [2.0, 0, 1.6], dur: 0.7 },
          { t: 'p173', mira: 'izq', pose: 'ofrecer', expresion: 'risa' },
        ],
      },
    },
    efectos: [
      { tipo: 'boletos', en: [0.2, 1.0, 0.5], t: 'p169', n: 10, semilla: 3 },
      { tipo: 'brillos', en: [0.15, 1.2, 0.7], t: 'p175', n: 8, dur: 1.2 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      esconde(piezas.boletos3);
      for (let i = 0; i < 8; i++) {
        const k = rampa(t, 'p171', 'p175') * 8 - i;            // salen una a una entre «apostar» y «ocho»
        const b = boleto(plato, piezas, i);
        if (k <= 0) { esconde(b); continue; }
        const s = Math.min(1, k);
        lleva(b, [bolX(i), 1.13 + 0.05 * (1 - s), 0.62], { camara, gira: [-12, 0, 0], escala: 0.4 + 0.6 * (s * (2 - s)) });
      }
    },
  },

  // ============ 21 · p176–p184 · «Es como cuando todo el salón entrega el mismo error» ============
  {
    plato: 'aula', de: 'p176', luz: 'dia', transicion: 'fundido',
    camara: [
      { pos: [-1.85, 1.55, 3.3], mira: [-1.85, 1.3, 0], focal: 20, empuje: 0.04 },
      { t: 'p184', pos: [0.15, 1.7, 2.4], mira: [0.15, 1.65, -3.8], focal: 24, empuje: 0.03, dur: 0.35 },
    ],
    actores: {
      maestro: { en: [-0.3, 0, -1.2], mira: 'izq', pose: 'jarras', expresion: 'neutro' },
      alumno: {
        en: [-2.75, 0, 1.4], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p177', pose: 'arriba', objeto: 'pergamino', bote: true }],
      },
      alumna: {
        en: [-1.85, 0, 1.3], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p179', pose: 'arriba', objeto: 'pergamino', bote: true }],
      },
      alumno3: {
        en: [-0.95, 0, 1.35], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p181', pose: 'arriba', objeto: 'pergamino', bote: true }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'maestro', t: 'p185' },
    ],
    alFotograma(_, { t, piezas }) {
      esconde(piezas.chip); esconde(piezas.bola);
      const P = piezas.tabla.userData.partes;
      for (let k = 0; k < 5; k++) P['halo' + k].visible = t >= T('p184') + 0.12 * k;     // los mismos huecos, en rojo
    },
  },

  // ============ 22 · p185–p189 · «el maestro lo nota» ============
  {
    plato: 'aula', de: 'p185f', luz: 'dia',
    camara: [
      { a: 'maestro', plano: 'americano', lado: -14, focal: 40, empuje: 0.05 },
      { t: 'p187', a: 'maestro', plano: 'primer', lado: -8, focal: 45, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      maestro: {
        en: [-0.3, 0, -1.2], mira: 'der', pose: 'pensar', expresion: 'sospecha', objeto: 'lupa', mano: 'der',
        acciones: [
          { t: 'p186', pose: 'senalar' },
          { t: 'p187', expresion: 'sorpresa', bote: true },
          { t: 'p189', pose: 'arriba', expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'maestro', t: 'p187' },
      { tipo: 'bombilla', sobre: 'maestro', t: 'p189', dur: 1 },
    ],
    alFotograma(_, { t, piezas }) {
      esconde(piezas.chip); esconde(piezas.bola);
      const P = piezas.tabla.userData.partes;
      for (let k = 0; k < 5; k++) P['halo' + k].visible = true;
    },
  },

  // ============ 23 · p190–p202 · «Los corredores de apuestas vieron tantos boletos de cuatros y seises, que sospecharon» ============
  {
    plato: 'tienda', de: 'p190', luz: 'noche', transicion: 'fundido',
    camara: [
      { pos: [0, 1.75, 4.2], mira: [0, 1.85, -2.4], focal: 35, empuje: 0.03 },
      { t: 'p201', a: ['corredor', 'corredor2'], plano: 'medio', lado: 0, focal: 40, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      corredor: {
        en: [-0.85, 0, 0.6], mira: 'der', pose: 'senalar', expresion: 'sospecha',
        acciones: [{ t: 'p196', bote: true, pose: 'senalar' }, { t: 'p201', expresion: 'enfado', pose: 'cruzados' }],
      },
      corredor2: {
        en: [0.85, 0, 0.6], mira: 'izq', pose: 'pensar', expresion: 'sorpresa',
        acciones: [{ t: 'p198', expresion: 'sospecha', bote: true }],
      },
    },
    efectos: [
      { tipo: 'humo', junto: 'corredor', t: 'p190', dur: 6, n: 3, escala: 0.35 },
      { tipo: 'exclamacion', sobre: 'corredor', t: 'p196' },
      { tipo: 'sudor', sobre: 'corredor2', t: 'p201', hasta: 'p202f' },
    ],
    sacudidas: [{ t: 'p197', fuerza: 0.8 }],
    alFotograma(_, { t, piezas }) {
      esconde(piezas.boletos2); esconde(piezas.boletos3);
      const P = piezas.tablero.userData.partes;
      // las barras del 4 y el 6 crecen con «cuatros» y «seises»
      P.b4.scale.y = 0.2 + 0.8 * suave(t, 'p197', 'p198+0.4');
      P.b6.scale.y = 0.2 + 0.8 * suave(t, 'p199+0.1', 'p200+0.4');
    },
  },

  // ============ 24 · p203–p212 · «El presentador terminó condenado, y negó todo hasta su muerte» ============
  {
    plato: 'tribunal', de: 'p203', transicion: 'fundido',
    camara: [
      { a: 'presentador', plano: 'medio', lado: 8, focal: 40, empuje: 0.05 },
      { t: 'p205', a: 'juez', plano: 'medio', lado: 0, focal: 40, mov: 'corte', empuje: 0.05 },
      { t: 'p207', a: 'presentador', plano: 'medio', lado: 8, focal: 40, dur: 0.3, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p206', fuerza: 1.5 }],
    actores: {
      juez: {
        en: 'juez', mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'martillo', mano: 'der',
        acciones: [
          { t: 'p205+0.1', pose: 'arriba' },
          { t: 'p206', pose: 'sostener', bote: true },
        ],
      },
      presentador: {
        en: 'presentador', mira: 'izq', pose: 'cruzados', expresion: 'serio',
        acciones: [
          { t: 'p206', expresion: 'triste', bote: true },
          { t: 'p208', expresion: 'enfado', cara: [-1, 0] },
          { t: 'p208+0.2', cara: [1, 0] }, { t: 'p208+0.4', cara: [-1, 0] }, { t: 'p208+0.6', cara: [1, 0] },
          { t: 'p209+0.2', cara: [-1, 0] }, { t: 'p209+0.4', cara: [1, 0] }, { t: 'p210', cara: [-1, 0] },
          { t: 'p210+0.2', cara: [1, 0] }, { t: 'p211', cara: [-1, 0] }, { t: 'p211+0.2', cara: [1, 0] },
          { t: 'p212', cara: [-1, 0], expresion: 'triste' }, { t: 'p212+0.25', cara: [1, 0] },
        ],
      },
    },
    efectos: [
      { tipo: 'chispas', actor: 'juez', ancla: 'manoDer', t: 'p206', n: 8 },
      { tipo: 'estrellas', sobre: 'presentador', t: 'p206+0.1', dur: 1.4 },
      { tipo: 'sudor', sobre: 'presentador', t: 'p209', hasta: 'p211' },
    ],
  },

  // ============ 25 · p213–p223 · «Había dejado de ser azar, y esa era justo la pista» ============
  {
    plato: 'estudio', de: 'p213', transicion: 'fundido',
    luz: { base: 'amanecer', sol: { az: 70, el: 9, color: [1.0, 0.66, 0.4], fuerza: 2.0 }, ambiente: { cielo: [1.0, 0.82, 0.74], suelo: [0.95, 0.72, 0.66] }, grado: { saturacion: 1.12, exposicion: 0.92, vineta: 0.3 } },
    camara: [
      { a: [0, 2.2, -3.0], alto: 6.5, apunta: 0, lado: 0, altura: 6, focal: 35, empuje: 0.03 },
      { t: 'p217', a: [0, 2.5, -3.0], alto: 3.4, apunta: 0, lado: 0, altura: 4, focal: 40, mov: 'suave', dur: 2.9, empuje: 0.03 },
      { t: 'p221', a: [0, 3.0, -3.0], alto: 1.7, apunta: 0, lado: 0, altura: 3, focal: 45, foco: [0, 2.98, -3.0], dur: 0.45, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [0, 2.98, -2.8], t: 'p222', n: 5, dur: 2, escala: 0.6 },
      { tipo: 'onda', en: [0, 2.98, -2.7], t: 'p223', escala: 0.45, color: '#ffd9a0' },
    ],
    alFotograma(_, { piezas }) { maquinaVacia(piezas); },
  },
];
