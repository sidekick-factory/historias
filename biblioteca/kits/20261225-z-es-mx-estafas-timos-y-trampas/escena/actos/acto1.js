// acto1 · planos 1-6 (palabras 0-44): el gancho y la caída del pagaré.
//  P1 calle: Cassie deja caer el papel · P2 banco: el millón de dólares · P3 calle: sale de la mansión
//  P4 el papel se le cae frente al conocido · P5 detalle del pagaré · P6 «Ay, no lo leas»
import { T, rampa, suave, lleva, anclaDe, limita } from '../ayudas.js';

const R = 1.065;                       // encimera del banco
const SUELO = [0.2, 0.02, -0.2];       // donde reposa el pagaré (marca `papel`)
const RAD = Math.PI / 180;

// Caída del pagaré desde un punto (la mano) hasta SUELO: planea, se tumba y rebota. Función pura de t.
function cae(pagare, t, t0, dur, ini, fin = SUELO) {
  const k = rampa(t, t0, T(t0) + dur);
  const kk = k * k;                                   // gravedad
  const sway = Math.sin(k * Math.PI * 3) * 0.14 * (1 - k);
  const tb = Math.max(0, t - (T(t0) + dur));         // tiempo tras tocar el suelo
  const bote = 0.11 * Math.exp(-7 * tb) * Math.abs(Math.sin(tb * 13));
  pagare.visible = true;
  pagare.position.set(ini[0] + (fin[0] - ini[0]) * k + sway, ini[1] + (fin[1] - ini[1]) * kk + bote, ini[2] + (fin[2] - ini[2]) * k);
  const tilt = (75 * (1 - k) + Math.sin(k * 11) * 22 * (1 - k)) * RAD;
  pagare.rotation.set(tilt, (12 + 50 * (1 - k)) * RAD, Math.sin(k * 8) * 0.25 * (1 - k), 'YXZ');
  pagare.scale.setScalar(0.65 + 0.35 * k);
}

// El papel sujeto en la mano (antes de caer): de cara a la cámara, inclinado.
function enMano(pagare, camara, mano) {
  lleva(pagare, mano, { camara, gira: [78, 0, 8], escala: 0.62 });
}

export default [
  // ───────── P1 · «Dejó caer un papel “sin querer”» · calle, medio bajo; el primer fotograma ya la enseña soltando el papel
  {
    plato: 'calle', de: 0, a: 'p6',
    camara: [{ a: 'cassie', alto: 2.9, altura: -8, lado: 10, focal: 45, apunta: 0.5, empuje: 0.05 }],
    actores: {
      cassie: { en: 'cassie', mira: 'der', pose: 'abajo', expresion: 'neutro', objeto: null, habla: false,
        acciones: [
          { t: 'p3', expresion: 'sorpresa' },
          { t: 'p4', expresion: 'pillo', pose: 'encoger' },
          { t: 'p5', bote: true },
        ] },
      conocido: { en: 'conocido', mira: 'izq', pose: 'abajo', expresion: 'neutro', espaldas: true,
        acciones: [{ t: 'p3', mira: 'der' }, { t: 'p5', espaldas: false, expresion: 'neutro', mira: 'izq' }] },
    },
    efectos: [{ tipo: 'brillos', sobre: 'cassie', t: 'p5', dur: 0.6, escala: 0.8 }],
    alFotograma(_, { t, piezas, camara }) {
      const p = piezas.pagare;
      const mano = anclaDe('cassie', 'manoDer');
      // sale de la mano y cae mientras dice «caer»; antes de eso (t = 0) ya está soltándose
      cae(p, t, 0, 0.62, [mano[0], mano[1] + 0.05, mano[2] + 0.1], [-0.45, 0.02, -0.85]);
    },
  },

  // ───────── P2 · «y los bancos le prestaron más de un millón de dólares» · banco, destello al entrar
  {
    plato: 'banco-cleveland', de: 'p6', a: 'p17', transicion: 'destello',
    luz: 'interior_calido',
    camara: [
      { a: ['cajero', 'cliente'], plano: 'americano', lado: -8, altura: 2, focal: 35, empuje: 0.05 },
      { t: 'p12', a: ['cliente', 'calc'], plano: 'americano', lado: -10, altura: 3, focal: 35, dur: 0.5, empuje: 0.05 },
    ],
    actores: {
      gordo: { en: 'cajero', mira: 'izq', pose: 'empujar', expresion: 'codicia',
        acciones: [{ t: 'p10', bote: true }, { t: 'p14', expresion: 'contento', pose: 'celebrar' }] },
      cassie: { en: 'cliente', mira: 'der', pose: 'sostener', objeto: 'saco', expresion: 'contento',
        acciones: [{ t: 'p10', bote: true }, { t: 'p14', expresion: 'risa', salta: 0.15 }] },
    },
    efectos: [
      { tipo: 'billetes', en: [1.55, 1.6, 0.55], t: 'p14', n: 14 },
      { tipo: 'monedas', actor: 'gordo', ancla: 'manoDer', t: 'p16', n: 12 },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.calc1.visible = t >= T('p12');
      // los sacos van llegando uno tras otro por la ventanilla
      const llega = (s, x, desde, hasta) => {
        const k = rampa(t, desde, hasta);
        s.visible = k > 0;
        s.position.set(x, R, -0.25 + 0.55 * suave(t, desde, hasta));
      };
      llega(piezas.saco1, -0.2, 'p7', 'p8');
      llega(piezas.saco2, 0.25, 'p9', 'p10');
      llega(piezas.saco3, -0.6, 'p11', 'p12');
      piezas.saco3.scale.setScalar(0.76);
    },
  },

  // ───────── P3 · «Verás, Cassie salió de la mansión de Carnegie» · calle, fundido; general de la mansión, barrido hasta Cassie
  {
    plato: 'calle', de: 'p17', a: 'p25', transicion: 'fundido',
    camara: [
      { a: 'hotel', alto: 24, apunta: 0.4, focal: 28, empuje: 0.02 },
      { t: 'p20', a: 'cassie', plano: 'americano', altura: -4, focal: 32, sigue: true, dur: 0.9, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      cassie: { en: 'puerta_mansion', mira: 'der', pose: 'abajo', expresion: 'neutro', objeto: 'bolsa',
        acciones: [
          { t: 'p19', anda: [-0.8, 0, -1.2], dur: 1.8 },
          { t: 'p22', expresion: 'pillo' },
        ] },
    },
    efectos: [{ tipo: 'polvo', en: [-0.8, 0, -1.2], t: 'p22+0.2' }],
    alFotograma(_, { piezas }) { piezas.pagare.visible = false; },
  },

  // ───────── P4 · «y frente a un conocido se le cayó» · americano de los dos; el pagaré se escurre en «cayó»
  {
    plato: 'calle', de: 'p25', a: 'p33',
    camara: [{ a: ['cassie', 'conocido'], alto: 3.0, lado: 20, focal: 40, apunta: 0.5, empuje: 0.04 }],
    actores: {
      cassie: { en: 'cassie', mira: 'der', pose: 'abajo', expresion: 'pillo', objeto: 'bolsa',
        acciones: [{ t: 'p25', anda: [0.45, 0, -0.9], dur: 1.0 }, { t: 'p31', mira: 'der', expresion: 'pillo' }] },
      conocido: { en: 'conocido', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p31', expresion: 'sorpresa', pose: 'senalar' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'conocido', t: 'p31' }],
    alFotograma(_, { t, piezas, camara }) {
      const p = piezas.pagare;
      if (t < T('p32')) {
        // lo lleva en la mano, medio colgando
        enMano(p, camara, anclaDe('cassie', 'manoDer'));
      } else {
        const mano = anclaDe('cassie', 'manoDer');
        cae(p, t, 'p32', 0.5, [mano[0], mano[1], mano[2] + 0.1]);
      }
    },
  },

  // ───────── P5 · «un pagaré con su firma, falsa» · detalle del papel en el suelo
  {
    plato: 'calle', de: 'p33', a: 'p39',
    camara: [{ a: 'pagare', plano: 'detalle', altura: 70, lado: 12, focal: 50, empuje: 0.05 }],
    actores: {
      cassie: { en: [0.7, 0, -1.4], mira: 'izq', pose: 'abajo', expresion: 'pillo', visible: true,
        acciones: [{ t: 'p38', expresion: 'nervioso' }] },
    },
    efectos: [{ tipo: 'brillos', en: [0.05, 0.08, 0.03], t: 'p37', dur: 0.8, escala: 0.7 }],
    alFotograma(_, { t, piezas, camara }) {
      const p = piezas.pagare;
      // en «falsa» una mano lo recoge: se alza y se va hacia arriba
      const k = suave(t, 'p38+0.35', 'p38+0.8');
      if (k > 0) {
        p.position.set(SUELO[0] + 0.2 * k, SUELO[1] + 0.9 * k, SUELO[2] + 0.2 * k);
        p.rotation.set(0.9 * k, 0.21, 0, 'YXZ');
      }
    },
  },

  // ───────── P6 · «“Ay, no lo leas”, dijo ella» · primer de Cassie con el papel al pecho
  {
    plato: 'calle', de: 'p39', a: 'p45',
    camara: [{ a: 'cassie', alto: 1.9, lado: -15, focal: 50, apunta: 0.74, empuje: 0.05 }],
    actores: {
      cassie: { en: 'cassie', mira: 'der', pose: 'sostener', expresion: 'nervioso', habla: ['p39', 'p44f'],
        acciones: [{ t: 'p41', expresion: 'pillo' }, { t: 'p43', cara: [0.6, 0] }] },
      conocido: { en: [2.3, 0, -1.6], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p42', expresion: 'sospecha' }] },
    },
    efectos: [{ tipo: 'sudor', junto: 'cassie', t: 'p39', hasta: 'p41', dir: -1 }],
    alFotograma(_, { piezas, camara }) {
      lleva(piezas.pagare, anclaDe('cassie', 'pecho'), { camara, acerca: 0.1, gira: [80, 0, 6], escala: 0.5 });
    },
  },
];
