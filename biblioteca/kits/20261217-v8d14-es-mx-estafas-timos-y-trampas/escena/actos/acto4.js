// Acto 4 (planos 14-19): el mecanismo. La mente de la víctima (escenario con balanza gigante, noche azul violeta, planos 14-18)
// y, al final, el café de 1849 donde un amigo pregunta «You'd never tell anyone, right?» (plano 19).
//
// En la mente, los carteles y el reloj NO siguen a los platos: aquí se mueven a mano (alFotograma) con las mismas cuentas de
// la balanza (eje en y = 3,42; platos a ±1,62·cosφ en x y a 3,42 ∓ 1,62·senφ − 1,46 en y). φ > 0 baja el plato derecho.
// El cartel THIEF que cae sobre el plato es una pieza nueva (`cartel` tipo «pared»: solo el letrero) creada la primera vez
// que hace falta; el THIEF de su poste (a la izquierda del escenario) se queda donde está.
import { T, rampa, suave, lleva, anclaDe, porCamino, esconde } from '../ayudas.js';

const G = 1.62;           // semibrazo de la balanza (m)
const PIV = 3.42;         // altura del eje del brazo
const PLATO_REPOSO = 1.99; // y del reloj sobre el plato izquierdo en reposo
const PHI = 0.30;         // inclinación final con THIEF en el plato derecho (≈17°)

/** Inclinación (rad) de la balanza en el instante t. Antes de p160 respira un poco; en p160 «thief» cae y se hunde con rebote. */
function inclinacion(t, quieta = false) {
  const s = t - T('p150');
  if (s < 0) return quieta ? 0 : 0.03 * Math.sin(t * 1.9);
  return PHI * (1 - Math.exp(-7 * s) * Math.cos(15 * s)) + 0.012 * Math.sin(3.2 * s) * Math.exp(-0.9 * s);
}

/** Pone la balanza inclinada φ y el reloj sobre su plato izquierdo (que sube al hundirse el derecho). */
function balanza(piezas, phi, { reloj = true } = {}) {
  const b = piezas.balanza.userData.partes;
  b.brazo.rotation.z = -phi;
  b.platoIzq.rotation.z = phi;
  b.platoDer.rotation.z = phi;
  if (reloj) {
    piezas.reloj.position.x += G * (1 - Math.cos(phi));
    piezas.reloj.position.y += G * Math.sin(phi);
  }
}

/** El cartel THIEF que cae en el plato derecho: antes de p156 oculto; cae hasta p160 y desde ahí viaja con el plato. */
function thief(plato, piezas, t, phi, camara) {
  let s = piezas.thief_caja;
  if (!s) {
    s = plato.pon(['cartel', { tipo: 'pared', texto: 'LADRÓN', ancho: 1.25, altoCartel: 0.62, fondo: '#d92b2b', colorTexto: '#fff6dc', id: 'thief_caja', en: [0, 0, -1] }]);
    plato.reposo(s, { visible: false });
  }
  if (t < T('p146')) { esconde(s); return; }
  const k = rampa(t, 'p146', 'p150');
  const sobre = 2.36 - G * Math.sin(phi);                  // el cartel apoyado en el plato derecho
  const y = sobre + 6.2 * (1 - k * k);                     // cae desde arriba con la gravedad
  lleva(s, [G * Math.cos(phi), y, -0.98], { camara, gira: [0, 0, 24 * (1 - k)] });
}

export default [
  // 14 · «But why would anyone trust a total stranger?» — el señor, pequeño bajo la balanza, no entiende
  {
    plato: 'mente', de: 'p122', transicion: 'destello',
    camara: [
      { a: [0, 2.5, 0.5], alto: 8.6, focal: 35, empuje: 0.04 },
      { t: 'p124', a: [-1.5, 2.05, 1.5], alto: 4.3, focal: 40, empuje: 0.05 },
    ],
    actores: {
      senor: { en: 'senor', mira: 'der', pose: 'pensar', expresion: 'pensativo', cara: [0.4, 0.6],
        acciones: [
          { t: 'p124', cara: [0.2, 0.9] },
          { t: 'p126', pose: 'rascar', expresion: 'sospecha' },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'senor', t: 'p122' },
      { tipo: 'interrogacion', sobre: 'senor', t: 'p126' },
    ],
    alFotograma(_, { t, piezas }) { balanza(piezas, inclinacion(t)); },
  },

  // 15 · «You see, he never asked for the watch. He asked for trust.» — el «no» sobre el reloj; en p142, ráfaga al cartel TRUST
  {
    plato: 'mente', de: 'p129',
    camara: [
      { a: [-0.9, 2.1, 1.0], alto: 4.6, focal: 40, empuje: 0.05 },
      { t: 'p134', a: [3.7, 2.35, -0.3], alto: 3.3, focal: 40, lado: -8, empuje: 0.06 },
    ],
    actores: {
      timador: { en: [-0.3, 0, 1.5], mira: 'izq', pose: 'alto', expresion: 'serio', cara: [0.9, 0.2],
        acciones: [
          { t: 'p131', cara: [-0.9, 0.2] }, { t: 'p131+0.2', cara: [0.9, 0.2] }, { t: 'p131+0.1', cara: [-0.9, 0.2] },
          { t: 'p132+0.1', cara: [0.9, 0.2] }, { t: 'p133', cara: [-0.9, 0.2] },
          { t: 'p133+0.2', pose: 'senalar', mira: 'der', expresion: 'pillo', cara: [0.5, 0.2] },
        ] },
      senor: { en: [-1.75, 0, 1.5], mira: 'der', pose: 'abajo', expresion: 'pensativo',
        acciones: [{ t: 'p133', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.55, 2.4, -0.7], t: 'p133', dur: 1.2, n: 4 },
      { tipo: 'brillos', en: [3.7, 2.3, -0.2], t: 'p135', dur: 1.4, n: 7, escala: 1.4 },
    ],
    alFotograma(_, { t, piezas }) { balanza(piezas, inclinacion(t)); },
  },

  // 16 · «If you say no, you're telling him to his face:» — el señor sacude la cabeza, el timador se hace el dolido
  {
    plato: 'mente', de: 'p137',
    camara: [
      { a: ['senor', 'timador'], plano: 'americano', focal: 35, balanceo: 3, empuje: 0.05 },
      { t: 'p140', a: ['senor', 'timador'], plano: 'americano', focal: 38, balanceo: -3, lado: 6, empuje: 0.06, mov: 'suave', dur: 1.2 },
    ],
    actores: {
      senor: { en: [-1.0, 0, 1.5], mira: 'der', pose: 'cruzados', expresion: 'serio',
        acciones: [
          { t: 'p139', mira: 'izq' }, { t: 'p139+0.16', mira: 'der' }, { t: 'p139+0.32', mira: 'izq' }, { t: 'p139+0.48', mira: 'der' },
          { t: 'p142', expresion: 'enfado' },
        ] },
      timador: { en: [0.95, 0, 1.5], mira: 'izq', pose: 'encoger', expresion: 'neutro',
        acciones: [
          { t: 'p139+0.1', expresion: 'sorpresa' },
          { t: 'p140', expresion: 'triste', pose: 'taparse' },
        ] },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'timador', t: 'p140', dur: 0.9, n: 3 },
    ],
    sacudidas: [{ t: 'p139', fuerza: 0.5 }],
    alFotograma(_, { t, piezas }) { balanza(piezas, inclinacion(t)); },
  },

  // 17 · «I think you're a thief. That feels ruder» — cae THIEF en el plato derecho, se hunde, el señor se espanta
  {
    plato: 'mente', de: 'p146',
    camara: [
      { a: [0, 1.95, 1.0], alto: 6.4, focal: 38, altura: -3, empuje: 0.04 },
      { t: 'p150', a: [0.1, 1.9, 1.0], alto: 5.9, focal: 38, altura: -3, empuje: 0.06, mov: 'rafaga', dur: 0.4 },
    ],
    actores: {
      senor: { en: [-1.45, 0, 1.5], mira: 'der', pose: 'encoger', expresion: 'serio',
        acciones: [
          { t: 'p146', expresion: 'miedo', pose: 'taparse', cara: [0.5, 0.8] },
          { t: 'p150', expresion: 'grito', tiembla: true, dur: 0.6 },
          { t: 'p152', expresion: 'miedo' },
        ] },
      timador: { en: [1.35, 0, 1.5], mira: 'izq', pose: 'abajo', expresion: 'serio',
        acciones: [
          { t: 'p147', expresion: 'llorando', pose: 'taparse' },
          { t: 'p151', pose: 'senalar', expresion: 'llorando' },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'senor', t: 'p146' },
      { tipo: 'onda', en: [1.55, 2.15, -0.6], t: 'p150', escala: 1.6 },
      { tipo: 'polvo', en: [1.55, 2.05, -0.5], t: 'p150', n: 8 },
    ],
    sacudidas: [{ t: 'p150', fuerza: 1.8 }],
    alFotograma(_, { t, plato, piezas, camara }) {
      const phi = inclinacion(t, true);
      balanza(piezas, phi);
      thief(plato, piezas, t, phi, camara);
    },
  },

  // 18 · «than losing a watch, so your brain says yes before you think.» — THIEF pesa más; el señor asiente y el reloj vuela al timador
  {
    plato: 'mente', de: 'p154',
    camara: [
      { a: [0, 2.0, 1.0], alto: 6.8, focal: 36, altura: -2, empuje: 0.04 },
      { t: 'p162', a: [0.55, 1.75, 1.4], alto: 4.4, focal: 40, empuje: 0.06 },
    ],
    actores: {
      senor: { en: [-1.45, 0, 1.5], mira: 'der', pose: 'abajo', expresion: 'miedo',
        acciones: [
          { t: 'p156', expresion: 'nervioso' },
          { t: 'p158', expresion: 'contento', pose: 'ofrecer', inclinacion: 8 },
          { t: 'p158+0.22', inclinacion: 0 }, { t: 'p159+0.1', inclinacion: 8 }, { t: 'p159+0.35', inclinacion: 0 },
          { t: 'p162', expresion: 'risa', inclinacion: 8, bote: true }, { t: 'p162+0.25', inclinacion: 0 },
        ] },
      timador: { en: [1.35, 0, 1.5], mira: 'izq', pose: 'taparse', expresion: 'llorando',
        acciones: [
          { t: 'p158', expresion: 'pillo', pose: 'cruzados' },
          { t: 'p161+0.1', pose: 'ofrecer', expresion: 'codicia' },
          { t: 'p164f', expresion: 'risa' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.2, 2.7, -0.7], t: 'p162', dur: 1.0, n: 4 },
      { tipo: 'brillos', actor: 'timador', ancla: 'manoDer', t: 'p164', dur: 1.2, n: 5 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      const phi = inclinacion(t, true);
      balanza(piezas, phi, { reloj: false });
      thief(plato, piezas, t, phi, camara);
      // el reloj sale del plato izquierdo (que sube con el hundimiento) y vuela, con su cadena, a la mano del timador
      const inicio = [-G * Math.cos(phi), PLATO_REPOSO + G * Math.sin(phi), -0.9];
      const k = suave(t, 'p162', 'p164f');
      const fin = anclaDe('timador', 'manoDer');
      const manoPos = [fin[0], fin[1], fin[2] + 0.05];
      if (k <= 0) { piezas.reloj.position.set(...inicio); return; }
      const medio = [(inicio[0] + manoPos[0]) / 2, Math.max(inicio[1], manoPos[1]) + 1.6, 0.6];
      lleva(piezas.reloj, porCamino([inicio, medio, manoPos], k), { camara, gira: [-35 * (1 - k), 0, 0], escala: 1.4 });
    },
  },

  // 19 · «It's like when a friend asks, "You'd never tell anyone, right?"» — el café: el amigo pregunta bajito y el señor suda
  {
    plato: 'cafe', de: 'p166', a: 'p180', transicion: 'fundido',
    camara: [
      { a: ['amigo', 'senor'], plano: 'americano', focal: 35, empuje: 0.05 },
      { t: 'p173', a: 'senor', plano: 'primer', focal: 40, lado: -14, desplaza: [0.1, 0], empuje: 0.06 },
    ],
    actores: {
      amigo: { en: 'amigo', mira: 'der', pose: 'abrir', expresion: 'contento',
        habla: ['p173', 'p178f'],
        acciones: [
          { t: 'p171', pose: 'llamar', expresion: 'pillo' },
          { t: 'p172+0.3', inclinacion: 10 },
          { t: 'p173', pose: 'sostener', expresion: 'pillo', inclinacion: 14 },
        ] },
      senor: { en: 'senor', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p169', expresion: 'sospecha' },
          { t: 'p173', expresion: 'nervioso', pose: 'encoger' },
          { t: 'p177', expresion: 'miedo' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'senor', t: 'p176', hasta: 'p180' },
    ],
  },
];
