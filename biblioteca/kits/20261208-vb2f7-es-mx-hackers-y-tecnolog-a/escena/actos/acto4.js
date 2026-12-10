// acto4 · planos 17–24 (mecanismo, comparación y remate; palabras 149–219, 43,0 s hasta el final).
// 17 centralita (racks en verde, CALL ENDED, teléfono ON) · 18–19 tienda (gerente y niño en el mismo micro) ·
// 20 centralita (dos cables) · 21–24 oficina al amanecer (los ingenieros, la revista, el trofeo, la cheat sheet).
import { T, rampa, lleva } from '../ayudas.js';
import { cadenaVerde } from '../piezas/centralita-rack.js';

// --- piezas que crea el acto (id con prefijo a4-): se hacen la primera vez que un plano las pide y quedan ocultas en reposo.
function asegura(plato, id, entrada) {
  if (plato.piezas[id]) return plato.piezas[id];
  const g = plato.pon([entrada[0], { ...entrada[1], id }]);
  plato.reposo(g, { visible: false });
  return g;
}

const MESA_REVISTA = [0.8, 0.8, -1.0];   // sobre la revista abierta de la oficina

export default [
  // ───────────────────────── 17 · «So the machine thinks the call ended, but you're still on, and it obeys every beep.»
  {
    plato: 'centralita', de: 'p160', luz: 'noche',
    camara: [
      { pos: [3.4, 2.9, 3.6], mira: [4.6, 1.9, -6], focal: 28, empuje: 0.05 },                                    // CALL ENDED y los racks
      { t: 'p167', pos: [0.2, 1.5, 4.8], mira: [-1.3, 1.1, 1.6], focal: 35, empuje: 0.05, mov: 'rafaga' },      // el teléfono sigue ON
      { t: 'p171', pos: [0.8, 2.4, 8.2], mira: [0.4, 2.0, -3], focal: 22, empuje: 0.04, dur: 0.6 },             // todo verde: obedece cada pitido
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [5.3, 3.3, -5.8], t: 'p164', dur: 1.3, escala: 1.6 },
      { tipo: 'exclamacion', en: [-1.4, 1.5, 1.6], t: 'p168', escala: 1.4 },
      { tipo: 'brillos', en: [-1.4, 1.2, 1.9], t: 'p169', dur: 1.2 },
      { tipo: 'brillos', en: [0.0, 2.5, -5.6], t: 'p172', dur: 1.6, escala: 2.2 },
    ],
    sacudidas: [{ t: 'p172', fuerza: 0.7 }],
    alFotograma(_, { t, piezas }) { cadenaVerde(piezas, t, T('p160'), 0.06); },
  },

  // ───────────────────────── 18 · «It's like a store where the manager's orders»
  {
    plato: 'tienda', de: 'p175', multitudes: ['compradores'],
    camara: [
      { pos: [-0.9, 5.0, 5.0], mira: [-1.0, 1.6, -1.2], focal: 45, empuje: 0.05 },
      { t: 'p180', pos: [-1.1, 4.4, 3.4], mira: [-1.3, 1.6, -1.4], focal: 50, empuje: 0.05, dur: 0.5 },
    ],
    actores: {
      gerente: { en: [-1.9, 0, -1.8], mira: 'der', pose: 'senalar', expresion: 'serio', habla: ['p175', 'p184f'],
        acciones: [{ t: 'p182', pose: 'abajo', expresion: 'orgulloso' }] },
    },
    efectos: [
      { tipo: 'notas', en: [0.4, 3.0, -1.2], t: 'p180', dur: 1.8, escala: 1.4 },
      { tipo: 'onda', en: [-1.9, 1.55, -1.45], t: 'p177', dur: 0.5 },
      { tipo: 'onda', en: [0.4, 3.1, -1.2], t: 'p181', dur: 0.6, escala: 1.4 },
    ],
    alFotograma(_, { piezas }) {
      piezas.micro.position.set(-1.9, 0, -0.75);                                   // el micro, junto a la ventanilla del gerente
      piezas.altavoz.userData.partes.ondas.visible = true;                         // sale por el altavoz del techo
    },
  },

  // ───────────────────────── 19 · «come over the speaker the customers talk into»
  {
    plato: 'tienda', de: 'p185', multitudes: ['compradores_marcha'],
    camara: [
      { pos: [2.6, 1.5, 3.1], mira: [0.0, 1.0, -0.5], focal: 34, empuje: 0.05 },
      { t: 'p190', pos: [1.9, 1.3, 1.7], mira: [0.6, 1.0, -0.8], focal: 40, empuje: 0.06, dur: 0.5 },
    ],
    actores: {
      cliente: { en: [1.05, 0, -0.7], mira: 'izq', pose: 'sostener', expresion: 'contento', habla: ['p190', 'p194f'],
        acciones: [{ t: 'p190', pose: 'senalar', expresion: 'grito' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'cliente', t: 'p190' },
      { tipo: 'onda', en: [0.4, 3.1, -1.2], t: 'p192', dur: 0.6, escala: 1.4 },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.altavoz.userData.partes.ondas.visible = true;
      piezas.micro.position.set(0.55, 0, -0.7);
      piezas.micro.userData.partes.cabeza.rotation.z = 0.06 * Math.sin(t * 38) * rampa(t, 'p190', 'p192');   // el acople
    },
  },

  // ───────────────────────── 20 · «Today the orders travel on a separate line.»
  {
    plato: 'centralita', de: 'p196', luz: 'interior_calido',
    camara: [
      { a: [-5.3, 2.0, -1.0], apunta: 0, alto: 4.3, lado: 6, focal: 35, empuje: 0.05 },
      { t: 'p203', a: [-5.3, 2.0, -1.0], apunta: 0, alto: 4.0, lado: -6, focal: 35, empuje: 0.05, mov: 'suave', dur: 1.0 },
    ],
    actores: {},
    efectos: [
      { tipo: 'chispas', en: [-4.9, 1.2, -0.7], t: 'p201', n: 8, escala: 1.4 },
      { tipo: 'brillos', en: [-5.7, 2.3, -0.7], t: 'p204', dur: 1.0 },
      { tipo: 'chispas', en: [-4.9, 2.2, -0.7], t: 'p208', n: 8, escala: 1.4 },
    ],
    alFotograma(_, { piezas }) { piezas.cable.visible = false; },            // el cable grueso cruza por detrás de los dos cables
  },

  // ───────────────────────── 21 · «And the engineers who laughed?»
  {
    plato: 'oficina', de: 'p210', luz: 'amanecer',
    camara: [
      { a: ['ingeniero', 'colega'], plano: 'americano', lado: 4, altura: 4, focal: 32, empuje: 0.09 },
    ],
    actores: {
      ingeniero: { en: 'ingeniero', mira: 'izq', pose: 'abajo', expresion: 'risa',
        acciones: [{ t: 'p210', expresion: 'sorpresa', pose: 'taparse', bote: true }, { t: 'p214', expresion: 'miedo' }] },
      colega: { en: [-0.5, 0, -0.8], mira: 'der', pose: 'abajo', expresion: 'dormido',
        acciones: [{ t: 'p211', expresion: 'sorpresa', pose: 'arriba', salta: 0.12, dur: 0.3 }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'ingeniero', t: 'p210+0.1' },
      { tipo: 'exclamacion', sobre: 'colega', t: 'p211+0.2' },
      { tipo: 'sudor', sobre: 'ingeniero', t: 'p214', hasta: 'p216' },
    ],
    alFotograma(_, { piezas }) { piezas.rayo_sol.visible = true; },
  },

  // ───────────────────────── 22 · «Their own journal had already printed the secret notes.»
  {
    plato: 'oficina', de: 'p219', luz: 'amanecer',
    camara: [
      { a: [0.8, 0.8, -1.0], apunta: 0, alto: 1.5, altura: 62, focal: 50, desplaza: [0, -0.13], empuje: 0.05 },
      { t: 'p223', a: [0.95, 0.8, -1.05], apunta: 0, alto: 1.0, altura: 62, focal: 50, desplaza: [0, -0.13], empuje: 0.06, dur: 0.5 },
    ],
    actores: {
      ingeniero: { en: [1.9, 0, 0.1], mira: 'izq', pose: 'abajo', expresion: 'serio' },
    },
    efectos: [
      { tipo: 'brillos', en: [1.0, 0.85, -1.08], t: 'p222', dur: 1.5, escala: 1.4 },
      { tipo: 'notas', en: [0.65, 0.85, -1.0], t: 'p224', dur: 1.8, escala: 1.4 },
    ],
    alFotograma(_, { piezas }) { piezas.rayo_sol.visible = true; piezas.peana.visible = false; },
  },

  // ───────────────────────── 23 · «So America's biggest phone network lost to a free cereal toy»
  {
    plato: 'oficina', de: 'p229', luz: 'amanecer',
    camara: [
      { a: [1.35, 0.7, -0.2], apunta: 0, alto: 4.9, lado: -24, altura: 8, focal: 35, empuje: 0.03 },
      { t: 'p237', a: [1.35, 0.7, -0.2], apunta: 0, alto: 4.5, lado: 24, altura: 6, focal: 35, mov: 'suave', dur: 2.2, empuje: 0.03 },
    ],
    actores: {
      ingeniero: { en: [0.5, 0, -0.2], mira: 'der', pose: 'taparse', expresion: 'llorando', bote: true,
        acciones: [{ t: 'p237', pose: 'abajo', expresion: 'llorando' }] },
      colega: { en: [2.2, 0, -0.2], mira: 'izq', pose: 'abajo', expresion: 'llorando',
        acciones: [{ t: 'p237', pose: 'taparse', expresion: 'llorando', bote: true }] },
    },
    efectos: [
      { tipo: 'destello', en: [1.2, 1.2, -0.7], t: 'p229', escala: 1.1 },
      { tipo: 'estrellas', en: [1.2, 1.35, -0.7], t: 'p237', dur: 1.6, escala: 1.6 },
      { tipo: 'brillos', en: [1.2, 1.1, -0.7], t: 'p243', dur: 1.6, escala: 1.4 },
    ],
    alFotograma(_, { plato, piezas }) {
      piezas.rayo_sol.visible = true;
      piezas.silbatoPeana.visible = true;
      piezas.silbatoPeana.scale.setScalar(2.1);                       // más grande: es el trofeo
      const caja = asegura(plato, 'a4-caja', ['caja', { en: [1.62, 0, 0.1], gira: -14, tam: [0.46, 0.66, 0.22], tipo: 'carton', color: '#ffc531' }]);
      caja.visible = true;
      // el rótulo de la caja, pegado a su cara delantera (la caja gira -14°)
      const a = (-14 * Math.PI) / 180, d = 0.121, cx = 1.62, cz = 0.1;
      const rotulo = asegura(plato, 'a4-cereal', ['cartel', { tipo: 'pared', texto: 'CEREAL', en: [cx + Math.sin(a) * d, 0.37, cz + Math.cos(a) * d], gira: -14, ancho: 0.4, altoCartel: 0.24, fondo: '#e23b3b', colorTexto: '#fff6dc' }]);
      rotulo.visible = true;
    },
  },

  // ───────────────────────── 24 · «and wrote its own cheat sheet.»
  {
    plato: 'oficina', de: 'p248', luz: 'amanecer',
    camara: [
      { a: MESA_REVISTA, apunta: 0, alto: 1.3, altura: 60, focal: 50, desplaza: [0, -0.12], empuje: 0.08 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [0.8, 0.95, -1.0], t: 'p255', dur: 1.4, escala: 1.3 },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.rayo_sol.visible = true;
      piezas.peana.visible = false;
      piezas.revista.visible = false;
      piezas.revistaCartel.visible = true;
      // el silbato cae sobre la cheat sheet en «cheat»
      const k = rampa(t, 'p251', 'p255');
      lleva(piezas.silbatoPeana, [0.95, 0.86 + (1 - k) * 0.5, -1.13], { gira: [0, -8, 0], escala: 1.0 });
    },
  },
];
