// acto3 — el mecanismo (planos 15–19, p132–p174): el vacío azul de la máquina de refrescos que se traga las monedas.
import { rampa, suave, T } from '../ayudas.js';

// Cámara a mano: apunta a `t`, ve `alto` metros de arriba abajo con `focal`, `lado` grados alrededor, a la altura `y`.
const orb = (t, alto, focal, lado, y, extra = {}) => {
  const d = (alto * focal) / 36, a = (lado * Math.PI) / 180;
  return { pos: [t[0] + d * Math.sin(a), y, t[2] + d * Math.cos(a)], mira: t, focal, ...extra };
};

// El cartel es la sorpresa del plano 19: en los demás no se ve (ni sus postes).
const sinCartel = (piezas) => { for (const k of ['cartel_no', 'cartel_oculto', 'soporte']) if (piezas[k]) piezas[k].visible = false; };

const HIRAM_MAQ = [0.58, 0, 0.0];           // Hiram ante la ranura de la máquina
const TARRO_JUNTO = [-0.6, 0, 0.15];      // el tarro, traído junto a la máquina en el plano 18

export default [
  // 15 · «Espera, ¿cómo le pudo creer tanta gente?» — primer de Hiram, pensativo → sorpresa
  {
    plato: 'maquina', de: 'p132', transicion: 'destello',
    camara: orb([-1.4, 1.2, 1.0], 2.3, 50, 8, 1.3, { empuje: 0.07 }),
    actores: {
      hiram: {
        en: 'hiram', mira: 'der', pose: 'pensar', expresion: 'pensativo', cara: [0.5, 0.6],
        acciones: [
          { t: 'p135', cara: [0.2, 0.2], expresion: 'sospecha' },
          { t: 'p137', pose: 'abajo', expresion: 'sorpresa', cara: [0, 0], bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'hiram', t: 'p133', hasta: 'p137' },
      { tipo: 'exclamacion', sobre: 'hiram', t: 'p137+0.1' },
    ],
    alFotograma(tl, { piezas }) { sinCartel(piezas); },
  },

  // 16 · «Verás, es como una máquina de refrescos que se tragó tu moneda»
  {
    plato: 'maquina', de: 'p139',
    camara: [
      orb([0.5, 1.2, -0.3], 4.3, 35, -12, 1.3, { empuje: 0.03 }),
      orb([0.85, 1.3, -0.3], 2.2, 40, -8, 1.4, { t: 'p147', empuje: 0.05, dur: 0.3 }),
    ],
    actores: {
      hiram: {
        en: [-0.2, 0, 0.6], mira: 'der', pose: 'sostener', objeto: 'moneda', mano: 'der', expresion: 'contento',
        acciones: [
          { t: 'p140', anda: HIRAM_MAQ, dur: 1.5 },
          { t: 'p146+0.1', pose: 'ofrecer' },
          { t: 'p148', objeto: null, pose: 'abajo', expresion: 'sorpresa', bote: true },
          { t: 'p149', expresion: 'asco' },
          { t: 'p150', expresion: 'triste' },
        ],
      },
    },
    efectos: [
      { tipo: 'chispas', en: 'ranura', t: 'p148', dur: 0.9 },
      { tipo: 'interrogacion', sobre: 'hiram', t: 'p149+0.2', hasta: 'p151' },
    ],
    sacudidas: [{ t: 'p148', fuerza: 0.7 }],
    alFotograma(tl, { piezas }) { sinCartel(piezas); },
  },

  // 17 · «No te vas: metes otra, para recuperar la primera»
  {
    plato: 'maquina', de: 'p151',
    camara: [
      orb([0.85, 1.3, -0.2], 2.5, 40, -6, 1.4, { empuje: 0.06 }),
      orb([0.85, 1.3, -0.2], 2.3, 42, -3, 1.4, { t: 'p155', empuje: 0.06, dur: 0.2 }),
    ],
    actores: {
      hiram: {
        en: HIRAM_MAQ, mira: 'der', pose: 'sostener', objeto: 'moneda', mano: 'der', expresion: 'enfado',
        acciones: [
          { t: 'p153', pose: 'ofrecer' },
          { t: 'p154+0.1', objeto: null, pose: 'abajo', expresion: 'serio' },
          { t: 'p155', pose: 'empujar', expresion: 'enfado', bote: true },
          { t: 'p156', pose: 'abajo', expresion: 'enfado', tiembla: true, dur: 0.3 },
          { t: 'p157', pose: 'frotar', expresion: 'codicia' },
        ],
      },
    },
    efectos: [
      { tipo: 'chispas', en: 'ranura', t: 'p154+0.15', dur: 0.5, escala: 0.8 },
      { tipo: 'estrellas', en: [0.95, 1.95, -0.3], t: 'p156', dur: 0.9 },
      { tipo: 'enfado', junto: 'hiram', t: 'p155+0.1', dir: -1 },
    ],
    sacudidas: [{ t: 'p155', fuerza: 1.4 }],
    alFotograma(tl, { piezas }) { sinCartel(piezas); },
  },

  // 18 · «Cada cuota perdida hacía más caro aceptar la mentira» — el tarro sube, Hiram abraza la máquina
  {
    plato: 'maquina', de: 'p160',
    camara: [
      orb([-0.05, 0.95, 0.0], 4.5, 35, 10, 1.1, { empuje: 0.03 }),
      orb([0.05, 0.95, 0.0], 3.3, 38, 8, 1.1, { t: 'p162', empuje: 0.05, dur: 0.3 }),
    ],
    actores: {
      hiram: {
        en: HIRAM_MAQ, mira: 'der', pose: 'abajo', expresion: 'triste',
        acciones: [
          { t: 'p160', anda: [0.45, 0, -0.3], dur: 0.7, pose: 'taparse', expresion: 'triste' },
          { t: 'p165', expresion: 'llorando' },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [TARRO_JUNTO[0], 2.2, TARRO_JUNTO[2]], t: 'p162', dur: 2.2, n: 18 },
    ],
    alFotograma(tl, { t, piezas }) {
      sinCartel(piezas);
      piezas.tarro.position.set(...TARRO_JUNTO);
      piezas.tarro.userData.partes.relleno.scale.y = 0.05 + 0.95 * suave(t, 'p160', 'p168f');
    },
  },

  // 19 · «y cada desmentido sonaba a encubrimiento» — NO EXISTE → LO ESCONDEN
  {
    plato: 'maquina', de: 'p169',
    camara: [
      { pos: [-0.6, 1.5, 1.2], mira: [-2.23, 1.5, -3.53], focal: 24, empuje: 0.02 },
      { t: 'p172', pos: [-0.5, 1.6, 0.9], mira: [-2.2, 1.6, -3.3], focal: 25, empuje: 0.03, dur: 0.3 },
    ],
    actores: {
      hiram: {
        en: [-0.75, 0, -1.2], mira: 'izq', pose: 'cruzados', expresion: 'sospecha', cara: [0.4, 0.2],
        acciones: [
          { t: 'p172', pose: 'senalar', expresion: 'sospecha', bote: true },
          { t: 'p173', expresion: 'sorpresa' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'hiram', t: 'p173' },
      { tipo: 'destello', en: [-2.8, 1.6, -2.9], t: 'p172', dur: 0.4 },
    ],
    alFotograma(tl, { t, piezas }) {
      if (piezas.tarro) piezas.tarro.visible = false;   // desde esta cámara taparía el cartel
      const no = piezas.cartel_no, ocu = piezas.cartel_oculto;
      const g = T('p172');
      if (t < g) { if (ocu) ocu.visible = false; return; }
      const k = rampa(t, g, g + 0.45);
      // el viejo gira y se va (primer tercio); el nuevo entra girando con rebote
      if (no) { no.rotation.y = -Math.min(1, k * 3) * Math.PI / 2; if (k > 0.33) no.visible = false; }
      if (ocu) {
        const kk = rampa(t, g + 0.15, g + 0.5);
        const rebote = 1 + 0.18 * Math.sin(kk * Math.PI);
        ocu.rotation.y = (1 - suave(t, g + 0.15, g + 0.5)) * Math.PI / 2;
        ocu.scale.set(rebote, rebote, 1);
        ocu.visible = t >= g + 0.15;
      }
    },
  },
];
