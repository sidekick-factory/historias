// acto1 (planos 1-5, p0-p41): el gancho. El joven compra la dirección absurda; el virus cae sobre una oficina; los hospitales se apagan.
import { ponRojo, todoRojo } from '../platos/oficina.js';
import { T, rampa } from '../ayudas.js';

// pantallas rojas: la fila k se pone roja, de tres en tres, cuando el ladrón pasa por su altura
const FILAS_ROJAS = [['p15', 4], ['p19', 3], ['p23', 2], ['p26', 1]];

export default [
  // ---------- 1 · p0–p5 · «Gastó diez dólares en una dirección» ----------
  {
    plato: 'cuarto', de: 0, luz: 'dia',
    camara: { pos: [-0.3, 1.15, 1.7], mira: [-0.25, 0.9, -1.0], focal: 32, empuje: 0.05 },
    actores: {
      joven: {
        en: 'joven', mira: 'izq', pose: 'teclear', expresion: 'codicia',
        acciones: [
          { t: 'p2', expresion: 'pillo', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'pc', t: 'p1', dur: 1.2 },
    ],
  },

  // ---------- 2 · p6–p13 · «de internet absurda y frenó un ciberataque mundial» ----------
  {
    plato: 'cuarto', de: 'p6', luz: 'dia',
    camara: [
      { pos: [-0.3, 1.1, 0.25], mira: 'pc', focal: 40, empuje: 0.05 },
      { t: 'p10', a: 'joven', plano: 'medio', apunta: 0.75, lado: 10, focal: 40, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      joven: {
        en: 'joven', mira: 'izq', pose: 'teclear', expresion: 'contento',
        acciones: [
          { t: 'p10', pose: 'jarras', expresion: 'orgulloso', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'joven', t: 'p8', dur: 0.9 },
    ],
  },

  // ---------- 2b · p12–p13 · «ciberataque mundial»: la oficina entera, roja (lo prometido por el gancho) ----------
  {
    plato: 'oficina', de: 'p12', transicion: 'destello', luz: 'dia',
    camara: [
      { pos: [0, 1.5, 7.6], mira: [0, 1.15, -4], focal: 24, empuje: 0.03 },
      { t: 'p13', pos: [0, 1.5, 6.4], mira: [0, 1.15, -4], focal: 24, dur: 0.6, mov: 'suave' },
    ],
    actores: {
      ladron: { en: [0.2, 0, 3.2], mira: 'izq', pose: 'celebrar', expresion: 'risa' },
      oficinista1: { en: [-2.0, 0, 1.6], mira: 'der', pose: 'taparse', expresion: 'miedo' },
      oficinista2: { en: [2.2, 0, -0.6], mira: 'izq', pose: 'alto', expresion: 'grito' },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'oficinista1', t: 'p12+0.2' },
      { tipo: 'exclamacion', sobre: 'oficinista2', t: 'p13' },
    ],
    sacudidas: [{ t: 'p12', fuerza: 1.2 }],
    alFotograma(_, { piezas }) {
      todoRojo(piezas);
      for (let f = 1; f <= 4; f++) for (let n = 1; n <= 6; n++) { const g = piezas[`pcr_f${f}_${n}`]; if (g) g.scale.setScalar(2.2); }
    },
  },

  // ---------- 3 · p14–p29 · «un viernes de mayo, un virus se metió en más de doscientas mil computadoras» ----------
  {
    plato: 'oficina', de: 'p14', transicion: 'corte',
    luz: { de: 'dia', a: 'atardecer', desde: 'p14', hasta: 'p27f' },
    camara: [
      { pos: [0, 1.5, 8.4], mira: [0, 1.0, -3], focal: 26, empuje: 0.02 },
      { t: 'p22', pos: [0, 2.3, 8.4], mira: [0, 0.9, -2], focal: 26, empuje: 0.02, dur: 1.8, mov: 'suave' },
    ],
    actores: {
      ladron: {
        en: [0, 0, -5.5], mira: 'izq', expresion: 'pillo',
        acciones: [
          { t: 'p14', anda: [0, 0, 4.6], dur: 4.0 },
        ],
      },
      oficinista1: {
        en: [-2.0, 0, 2.3], mira: 'der', expresion: 'neutro', pose: 'teclear',
        acciones: [
          { t: 'p16', expresion: 'sorpresa' },
          { t: 'p20', expresion: 'miedo', pose: 'taparse' },
        ],
      },
      oficinista2: {
        en: [2.2, 0, -0.6], mira: 'izq', expresion: 'neutro', pose: 'teclear',
        acciones: [
          { t: 'p19', expresion: 'sorpresa' },
          { t: 'p24', expresion: 'miedo', pose: 'alto' },
        ],
      },
    },
    efectos: [
      { tipo: 'velocidad', sobre: 'ladron', t: 'p14', hasta: 'p26' },
      { tipo: 'exclamacion', sobre: 'oficinista1', t: 'p20' },
      { tipo: 'exclamacion', sobre: 'oficinista2', t: 'p24' },
    ],
    alFotograma(_, { t, piezas }) {
      // cada pantalla roja «salta» (grande y luego asienta) para que se lea desde el plano general
      for (const [p, f] of FILAS_ROJAS) {
        [[1, 4, 0], [2, 5, 0.1], [3, 6, 0.2]].forEach(([a, b, d]) => {
          const t0 = T(p) + d, on = t >= t0;
          for (const n of [a, b]) {
            ponRojo(piezas, f, n, on);
            const g = piezas[`pcr_f${f}_${n}`];
            if (on && g) g.scale.setScalar(2.6 - 0.9 * rampa(t, t0, t0 + 0.25));
          }
        });
      }
    },
  },

  // ---------- 4+5 · p30–p41 · «Hospitales sin sistema, pantallas rojas pidiendo rescate, y médicos anotando a mano» ----------
  {
    plato: 'hospital', de: 'p28',
    camara: [
      { pos: [-0.15, 1.45, 2.7], mira: [-0.15, 1.3, -1.0], focal: 32, empuje: 0.05 },
      { t: 'p31', pos: [-0.15, 1.7, 3.6], mira: [-0.15, 1.6, -2.4], focal: 28, empuje: 0.05, dur: 0.3 },
      { t: 'p35', a: ['medico', 'medica'], plano: 'medio', lado: 12, apunta: 0.75, focal: 40, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      medica: {
        en: [-1.0, 0, -1], mira: 'der', expresion: 'miedo', pose: 'taparse',
        acciones: [
          { t: 'p31', expresion: 'grito', pose: 'abajo' },
          { t: 'p35', en: [-0.9, 0, -1.3], pose: 'cruzados', expresion: 'nervioso' },
          { t: 'p38', expresion: 'miedo' },
        ],
      },
      medico: {
        en: [0.7, 0, -1], mira: 'izq', expresion: 'sorpresa', pose: 'abajo',
        acciones: [
          { t: 'p31', expresion: 'enfado', pose: 'senalar' },
          { t: 'p35', en: [0.5, 0, -1], pose: 'sostener', expresion: 'serio', objeto: 'libro', mano: 'der' },
          { t: 'p37', expresion: 'nervioso', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'medica', t: 'p28' },
      { tipo: 'exclamacion', sobre: 'medico', t: 'p30' },
      { tipo: 'enfado', junto: 'medico', t: 'p32', dir: -1 },
      { tipo: 'sudor', sobre: 'medico', t: 'p36', hasta: 'p39f' },
    ],
    sacudidas: [{ t: 'p31', fuerza: 1.4 }],
  },
];
