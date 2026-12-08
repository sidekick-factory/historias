// Acto 2 · la burla y la primera escalada (planos 7–11, p51–p88).
// P7 y P9 en el FBI (agente), P8, P10 y P11 en el lab (Cliff).
import { T, rampa, suave, pulso, anclaDe } from '../ayudas.js';
import { THREE } from '../motor/src/motor.js';

// Mueve el auricular del teléfono del FBI (pieza del plató, en coordenadas locales del teléfono).
function auricularA(piezas, mundo, giraZ) {
  const tel = piezas.telefono_fbi, aur = tel && tel.userData.partes.auricular;
  if (!aur) return;
  const v = new THREE.Vector3(mundo[0], mundo[1], mundo[2]);
  tel.worldToLocal(v);
  aur.position.copy(v);
  aur.rotation.z = giraZ;
}

export default [
  // ───────── 7 · «So he calls the FBI. How much did you lose?» (FBI, cálida) ─────────
  {
    plato: 'fbi', de: 'p51', transicion: { tipo: 'barrido', sentido: 'der' },
    camara: [
      { a: ['agente', 'telefono'], plano: 'medio', lado: 12, empuje: 0.05, desplaza: [0, -0.04] },
      { t: 'p56', a: 'agente', plano: 'primer', lado: 8, empuje: 0.05, dur: 0.5 },
    ],
    actores: {
      agente: {
        en: 'agente', mira: 'izq', pose: 'abajo', expresion: 'serio', habla: ['p56', 'p60f'],
        acciones: [
          { t: 'p52', pose: 'llamar' },
          { t: 'p56', expresion: 'aburrido' },
        ],
      },
    },
    efectos: [
      { tipo: 'onda', en: 'telefono', t: 'p52', desplaza: [0, 0.35, 0] },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p51+0.45', 'p52+0.2');
      const cuna = [-0.5, 1.05, -2.05];
      const mano = anclaDe('agente', 'manoDer');
      const p = cuna.map((c, i) => c + (mano[i] - c) * k);
      auricularA(piezas, p, k * Math.PI / 2 * 0.6);
    },
  },

  // ───────── 8 · «Seventy-five cents.» (lab, Cliff avergonzado) ─────────
  {
    plato: 'lab', de: 'p61',
    camara: [{ a: 'cliff', alto: 1.75, lado: -8, balanceo: 4, empuje: 0.05, desplaza: [-0.06, 0] }],
    actores: {
      cliff: {
        en: 'astro_mesa', mira: 'der', pose: 'llamar', objeto: 'telefono', expresion: 'nervioso', habla: ['p61', 'p62f'],
        cara: [0.1, -0.5],
        acciones: [{ t: 'p62', expresion: 'triste' }],
      },
    },
    efectos: [{ tipo: 'sudor', sobre: 'cliff', t: 'p61', hasta: 'p63' }],
  },

  // ───────── 9 · «Pal, call us when it's real money.» (FBI, risa) ─────────
  {
    plato: 'fbi', de: 'p63',
    camara: [
      { a: 'agente', alto: 2.6, lado: 14, empuje: 0.04, desplaza: [0.2, 0.06] },
    ],
    sacudidas: [{ t: 'p65', fuerza: 0.8 }, { t: 'p67', fuerza: 1.6 }],
    actores: {
      agente: {
        en: 'agente', mira: 'izq', pose: 'jarras', expresion: 'risa', habla: ['p63', 'p69f'],
        acciones: [
          { t: 'p65', pose: 'celebrar', bote: true },
          { t: 'p67', pose: 'abajo', bote: true },
          { t: 'p68', pose: 'jarras' },
        ],
      },
    },
    alFotograma(_, { t, piezas }) {
      const tel = piezas.telefono_fbi;
      if (tel) tel.position.y += 0.07 * Math.max(pulso(t, 'p67', 'p67+0.25'), 0.5 * pulso(t, 'p65', 'p65+0.25'));
    },
  },

  // ───────── 10 · «But it gets weirder. He hooks fifty printers to the phone lines…» ─────────
  {
    plato: 'lab', de: 'p70', transicion: 'destello',
    camara: [
      { pos: [3.9, 0.7, 4.45], mira: [4.2, 1.3, 1.6], focal: 20, balanceo: -5, empuje: 0.02 },
      { t: 'p75', a: 'cliff', plano: 'americano', lado: -30, sigue: true, desplaza: [-0.12, -0.04], dur: 0.4, empuje: 0.03 },
    ],
    actores: {
      cliff: {
        en: [4.5, 0, 3.1], mira: 'izq', pose: 'abrir', expresion: 'pillo',
        acciones: [
          { t: 'p72', anda: [3.3, 0, 2.7], dur: 2.0 },
          { t: 'p76', pose: 'frotar' },
        ],
      },
    },
    efectos: [{ tipo: 'chispas', actor: 'cliff', ancla: 'manoDer', t: 'p77', dur: 0.8 }],
  },

  // ───────── 11 · «…to record every key the stranger types.» ─────────
  {
    plato: 'lab', de: 'p82',
    camara: [
      { pos: [1.4, 1.35, 3.3], mira: [4.5, 1.3, 1.6], focal: 34, empuje: 0, balanceo: 3 },
      { t: 'p83', pos: [3.2, 1.1, 3.4], mira: [4.3, 0.75, 1.9], focal: 34, mov: 'suave', dur: 2.4 },
    ],
    actores: {
      cliff: { en: [5.4, 0, 0.7], mira: 'izq', pose: 'cruzados', expresion: 'orgulloso',
               acciones: [{ t: 'p87', expresion: 'pillo' }] },
    },
    efectos: [{ tipo: 'brillos', sobre: 'cliff', t: 'p85' }],
  },
];
