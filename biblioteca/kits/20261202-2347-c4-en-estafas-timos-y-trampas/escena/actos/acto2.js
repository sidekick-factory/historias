// acto2 · la burla y el primer engaño (planos 5-9, p44-p88): el banco presta, el empleado duda, el jefe se ríe, el obrero «mide».
import { rampa, suave, pulso } from '../ayudas.js';

// ── plano 5 · el jefe empuja el saco hacia prota ─────────────────────────────────────────────
const p5 = {
  plato: 'banco', de: 'p44', transicion: { tipo: 'barrido', sentido: 'izq' },
  camara: [
    { pos: [1.05, 1.45, 2.5], mira: [1.05, 1.0, -1.1], focal: 35, empuje: 0.05 },
    { t: 'p50', pos: [1.1, 1.4, 1.9], mira: [1.1, 1.1, -1.1], focal: 35, dur: 0.9, mov: 'suave', empuje: 0.05 },
  ],
  actores: {
    jefe: { en: 'jefe', mira: 'der', pose: 'ofrecer', expresion: 'contento',
      acciones: [{ t: 'p46', bote: true }, { t: 'p50', expresion: 'risa' }] },
    prota: { en: [1.5, 0, -0.35], mira: 'izq', pose: 'jarras', expresion: 'codicia',
      acciones: [{ t: 'p47', bote: true, pose: 'frotar' }, { t: 'p50', salta: 0.12, dur: 0.3 }] },
  },
  efectos: [
    { tipo: 'billetes', en: [1.2, 1.5, -0.9], t: 'p47', dur: 1.2 },
    { tipo: 'brillos', sobre: 'prota', t: 'p50', dur: 0.8 },
  ],
  alFotograma(_, { t, piezas }) {
    const k = suave(t, 'p45', 'p47+0.3');
    if (piezas.saco) { piezas.saco.position.x += 0.3 * k; piezas.saco.position.z += 0.5 * k; }
  },
};

// ── plano 6 · el empleado levanta la mano ────────────────────────────────────────────────────
const p6 = {
  plato: 'banco', de: 'p51',
  camara: [
    { a: 'empleado', plano: 'medio', lado: -12, focal: 35, apunta: 0.7, desplaza: [-0.1, 0], empuje: 0.05 },
    { t: 'p54', a: 'empleado', plano: 'medio', lado: -20, focal: 35, apunta: 0.7, desplaza: [-0.1, 0], dur: 0.6, mov: 'suave', empuje: 0.06 },
  ],
  actores: {
    empleado: { en: 'empleado', mira: 'der', pose: 'sostener', objeto: 'pergamino', expresion: 'nervioso', habla: ['p54', 'p57f'],
      acciones: [{ t: 'p53', cara: [0.5, 0.3] }, { t: 'p54', pose: 'alto', bote: true }, { t: 'p57', expresion: 'pensativo' }] },
    jefe: { en: [-1.75, 0, -3.0], mira: 'der', pose: 'jarras', expresion: 'contento',
      acciones: [{ t: 'p56', expresion: 'sospecha' }] },
  },
  efectos: [
    { tipo: 'sudor', sobre: 'empleado', t: 'p52', hasta: 'p58' },
    { tipo: 'interrogacion', sobre: 'empleado', t: 'p55' },
  ],
};

// ── plano 7 · el jefe se parte de risa ──────────────────────────────────────────────────────
const p7 = {
  plato: 'banco', de: 'p58',
  camara: [
    { a: 'jefe', alto: 1.9, lado: 4, focal: 45, apunta: 0.8, empuje: 0.06 },
    { t: 'p64', a: ['jefe', 'empleado'], plano: 'americano', lado: 6, focal: 35, dur: 0.35, empuje: 0.04 },
  ],
  actores: {
    jefe: { en: 'jefe', mira: 'izq', pose: 'jarras', expresion: 'risa', habla: ['p61', 'p67f'],
      acciones: [{ t: 'p58', bote: true }, { t: 'p60', bote: true }, { t: 'p64', mira: 'der', bote: true }, { t: 'p66', bote: true }] },
    empleado: { en: [1.85, 0, -2.5], mira: 'der', pose: 'encoger', expresion: 'triste' },
  },
  efectos: [
    { tipo: 'sudor', sobre: 'empleado', t: 'p64', hasta: 'p68' },
    { tipo: 'notas', sobre: 'jefe', t: 'p59', hasta: 'p62', color: '#ffe08a' },
  ],
  sacudidas: [{ t: 'p58', fuerza: 0.7 }, { t: 'p66', fuerza: 0.7 }],
};

// ── plano 8 · el inspector mira desde el suelo ───────────────────────────────────────────────
const p8 = {
  plato: 'granja', de: 'p68', luz: 'dia', transicion: 'destello', multitudes: [],
  camara: [
    { a: [1.5, 0.35, 5.0], alto: 4.4, altura: -12, lado: -10, focal: 35, empuje: 0.05 },
    { t: 'p76', pos: [2.6, 0.9, 9.6], mira: [0.8, 8.0, -2.0], focal: 24, dur: 0.6, empuje: 0.02 },
  ],
  actores: {
    inspector: { en: [0.95, 0, 5.0], mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'contento', cara: [0.4, 0.9],
      acciones: [{ t: 'p71', bote: true }, { t: 'p75', cara: [0.2, 1.0], expresion: 'orgulloso' }] },
    prota: { en: [2.05, 0, 5.1], mira: 'izq', pose: 'senalar', expresion: 'pillo', cara: [0.5, 0.8],
      acciones: [{ t: 'p70', bote: true }, { t: 'p73', bote: true }, { t: 'p76', pose: 'arriba', expresion: 'contento' }] },
  },
  efectos: [
    { tipo: 'brillos', actor: 'inspector', ancla: 'manoDer', t: 'p72', dur: 0.8, escala: 0.6 },
  ],
};

// ── plano 9 · el obrero deja caer la cinta y grita ──────────────────────────────────────────
const p9 = {
  plato: 'techo', de: 'p79', luz: 'dia',
  camara: [
    { a: [-0.5, 10.5, 2.3], plano: 'entero', lado: 15, altura: 15, focal: 35, empuje: 0.05 },
    { t: 'p81', a: [-0.45, 10.4, 2.2], plano: 'entero', lado: 15, altura: 30, focal: 35, dur: 0.8, mov: 'suave', empuje: 0.04 },
    { t: 'p86', a: [-0.9, 10.6, 2.5], plano: 'medio', lado: 20, altura: 8, focal: 35, dur: 0.3, empuje: 0.06 },
  ],
  actores: {
    obrero: { en: 'obrero', mira: 'der', pose: 'sostener', expresion: 'serio', habla: ['p86', 'p88f'],
      acciones: [
        { t: 'p80', cara: [0.6, -0.2] },
        { t: 'p81', pose: 'abajo', bote: true },
        { t: 'p83+0.3', mira: 'izq', pose: 'jarras' },
        { t: 'p86', pose: 'llamar', expresion: 'grito', cara: [0.2, -0.5], bote: true },
      ] },
  },
  efectos: [
    { tipo: 'exclamacion', sobre: 'obrero', t: 'p86' },
    { tipo: 'polvo', en: [0, 9.7, 1.8], t: 'p83', dur: 0.8, escala: 0.6 },
  ],
  alFotograma(_, { t, piezas }) {
    const P = piezas.cintaT && piezas.cintaT.userData.partes;
    if (!P) return;
    const caida = rampa(t, 'p81', 'p82+0.2');
    const des = suave(t, 'p81+0.2', 'p83+0.2');
    // antes de soltar: el tramo une la mano con la boca; al soltar, el carrete cae y la cinta se desenrolla
    P.tramo.visible = caida <= 0;
    P.cinta.visible = caida > 0;
    P.cinta.scale.y = Math.max(0.02, des);
    P.carrete.position.y -= 0.6 * caida;
    P.carrete.position.x += 0.55 * caida;
    P.carrete.position.z -= 0.3 * caida;
    P.carrete.rotation.z = -8 * caida;
    P.carrete.visible = rampa(t, 'p82+0.2', 'p82+0.4') < 1;
  },
};

export default [p5, p6, p7, p8, p9];
