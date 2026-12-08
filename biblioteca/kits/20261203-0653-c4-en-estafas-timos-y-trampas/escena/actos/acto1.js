// ACTO 1 · gancho y situación (p0–p46, 0,0–13,4 s). Aula + campus.
import { lleva, anclaDe, T } from '../ayudas.js';

// El billete de 20 «gigante» del chiste: la pieza `billete` del kit (ancho 0,9 m), creada la primera vez que hace falta,
// oculta en reposo, y puesta en la mano derecha del prof en cada fotograma (función pura del tiempo).
function billeteEnMano(plato, camara, { dx = 0.1, dy = 0.18, dz = 0.12, escala = 1, gira = [0, 0, -8] } = {}) {
  if (!plato._billeteGrande) {
    const b = plato.pon(['billete', { ancho: 0.9, valor: '20' }]);
    plato.reposo(b, { visible: false });
    plato._billeteGrande = b;
  }
  const m = anclaDe('prof', 'manoDer');
  lleva(plato._billeteGrande, [m[0] + dx, m[1] + dy, m[2] + dz], { camara, gira, escala });
}

const alBill = (opc) => (_, { plato, camara }) => billeteEnMano(plato, camara, opc);

export default [
  // 1 · p0–p10 · «He sold a twenty-dollar bill for two hundred and four dollars»
  { plato: 'aula', de: 0,
    camara: [
      { a: 'prof', alto: 3.9, apunta: 0.6, empuje: 0.05 },
      { t: 'p5', pos: [1.15, 2.25, 0.4], mira: [1.15, 2.25, -2.6], focal: 35, empuje: 0.06, dur: 0.3 },
    ],
    actores: {
      prof: { en: 'prof', mira: 'der', pose: 'arriba', expresion: 'orgulloso',
        habla: ['p0', 'p10f'],
        acciones: [{ t: 'p6', expresion: 'pillo', bote: true }] },
    },
    alFotograma(_, { plato, camara, piezas }) {
      piezas.cartel204.position.x = 0.9;   // un poco a la izquierda, para que el billete no tape el «$204»
      billeteEnMano(plato, camara, { dx: 0.12, dy: 0.28 });
    },
    efectos: [{ tipo: 'brillos', actor: 'prof', ancla: 'manoDer', t: 'p3', dur: 1.4, desplaza: [0.1, 0.2, 0.2] }] },

  // 2 · p11–p17 · «to business students. You see, every year,»
  { plato: 'campus', de: 'p11', transicion: 'destello',
    camara: [
      { pos: [0, 2.0, 6.8], mira: [0, 3.0, -4], focal: 24, empuje: 0.04 },
      { t: 'p14', pos: [0, 1.5, 4.4], mira: [0, 1.4, 1.5], focal: 30, dur: 1.5, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', objeto: 'maletin', expresion: 'contento', cara: [0.2, 0] },
      tito: { en: 'tito', mira: 'izq', objeto: 'maletin', expresion: 'contento',
        acciones: [{ t: 'p16', expresion: 'sorpresa', bote: true }] },
    } },

  // 3 · p18–p27 · «this business professor walks into class holding up one twenty.»
  { plato: 'aula', de: 'p18',
    camara: [
      { a: 'prof', plano: 'americano', lado: -12, altura: 4, apunta: 0.55, sigue: true, empuje: 0.03 },
      { t: 'p24', a: 'prof', plano: 'americano', lado: -8, altura: 3, apunta: 0.62, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      prof: { en: 'entrada', mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p18', anda: 'prof', dur: 1.7 },
          { t: 'p23', mira: 'der' },
          { t: 'p24', pose: 'arriba', expresion: 'orgulloso', bote: true },
        ] },
    },
    alFotograma(_, { t, plato, camara }) {
      if (t >= T('p24')) billeteEnMano(plato, camara);
    },
    efectos: [{ tipo: 'brillos', actor: 'prof', ancla: 'manoDer', t: 'p26', dur: 0.8, desplaza: [0.1, 0.2, 0.2] }] },

  // 4 · p28–p35 · «"I'm auctioning this. Bids start at one dollar."»
  { plato: 'aula', de: 'p28',
    camara: [
      { a: 'prof', plano: 'primer', lado: -12, apunta: 0.88, empuje: 0.06 },
    ],
    actores: {
      prof: { en: 'prof', mira: 'der', pose: 'arriba', expresion: 'pillo',
        habla: ['p28', 'p35f'],
        acciones: [
          { t: 'p31', expresion: 'guino' },
          { t: 'p34', expresion: 'pillo', bote: true },
        ] },
    },
    alFotograma: alBill({ dx: -0.2, dy: 0.1, dz: 0.2, escala: 0.8 }) },

  // 5 · p36–p46 · «One tiny rule: the second-highest bidder pays too, and gets nothing.»
  { plato: 'aula', de: 'p36',
    camara: [
      { a: 'prof', plano: 'americano', lado: 16, apunta: 0.6, empuje: 0.05 },
      { t: 'p39', a: 'pizarra', alto: 4.4, apunta: 0.5, empuje: 0.04, dur: 0.3 },
      { t: 'p44', a: 'prof', plano: 'medio', lado: 8, apunta: 0.75, empuje: 0.06, dur: 0.35 },
    ],
    actores: {
      prof: { en: 'prof', mira: 'izq', pose: 'senalar', expresion: 'serio',
        habla: ['p36', 'p46f'],
        acciones: [
          { t: 'p40', expresion: 'neutro' },
          { t: 'p44', pose: 'jarras', expresion: 'pillo', bote: true },
        ] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'prof', t: 'p44' }] },
];
