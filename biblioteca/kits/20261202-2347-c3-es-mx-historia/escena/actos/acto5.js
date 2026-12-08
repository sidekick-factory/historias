// acto5 · planos 22–25 · la consecuencia y el remate (p169–p204).
//   22 campamento · día        los defensores dejan las almenas (p169–p181)
//   23 campamento · atardecer  el portón revienta, el ejército vitorea (p182–p186)
//   24 cadena · amanecer       la cadena intacta, el guardia la palmea (p187–p192)
//   25 cadena · amanecer       la cámara sube y descubre la flota dentro del puerto; el sultán guiña (p193–p204)
import { rampa, suave } from '../ayudas.js';
import { Multitud } from '../motor/src/multitud.js';

// ── El ejército que vitorea (plano 23) ──────────────────────────────────────────────────────────────────────────────
// La multitud `ejercito` del plató está fijada a `quieto`: su acción va pintada en el atlas. Para que vitoree solo en este
// plano se crea una segunda (misma definición, `accion: 'vitorea'`), se registra en el motor con el nombre `ejercito_vit`
// y el plano la pide en `multitudes`. En los demás planos del plató el propio motor la oculta.
function ejercitoVitorea(plato) {
  const corto = window.__corto;
  const clave = 'campamento/ejercito_vit';
  if (corto.multitudes[clave]) return corto.multitudes[clave];
  const md = plato.def.multitudes.ejercito;
  const m = new Multitud('ejercito_vit', { ...md, en: plato._punto(md.en), accion: 'vitorea', mueve: null });
  corto.multitudes[clave] = m;
  plato.escena.add(m.grupo);
  return m;
}

const PORTON_ABIERTO = 1.3;   // rotation.y de las hojas con el portón abierto (planos.md, campamento)

export default [
  // ── 22 · «Ahora la ciudad debe sacar soldados de las murallas para cuidar el puerto,» ────────────────────────────────
  {
    plato: 'campamento', de: 'p169', transicion: 'barrido',
    camara: [
      { pos: [2.4, 0.5, 3.4], mira: [0.2, 7.4, -13], focal: 24, empuje: 0.02 },
      // p172: ráfaga arriba, a las almenas, cuando los defensores echan a correr
      { t: 'p173', pos: [0.5, 4.5, 0.5], mira: [-1.4, 12.2, -13.3], focal: 60, dur: 0.45, empuje: 0.02 },
      // p175: acompaña a los defensores hacia la torre de la derecha
      { t: 'p175', pos: [1.5, 4.5, 0.5], mira: [3.4, 12.2, -13.3], focal: 60, mov: 'suave', dur: 1.6, empuje: 0.02 },
    ],
    actores: {
      sultan: { en: [1.7, 0, 0.7], mira: 'izq', pose: 'jarras', expresion: 'codicia',
        acciones: [{ t: 'p171', pose: 'cruzados', expresion: 'pillo' }, { t: 'p178', expresion: 'codicia', pose: 'jarras' }] },
      defensor1: { en: 'almena1', mira: 'der', pose: 'senalar', expresion: 'nervioso',
        acciones: [
          { t: 'p173', pose: 'abajo', expresion: 'miedo' },
          { t: 'p174', anda: 'almena_salida', dur: 2.3 },
        ] },
      defensor2: { en: 'almena2', mira: 'izq', pose: 'abajo', expresion: 'nervioso',
        acciones: [
          { t: 'p174', pose: 'encoger', expresion: 'miedo' },
          { t: 'p175', anda: 'almena_salida', dur: 1.9 },
        ] },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'sultan', t: 'p171' },
      { tipo: 'sudor', sobre: 'defensor1', t: 'p174', dur: 1.4 },
      { tipo: 'exclamacion', sobre: 'defensor2', t: 'p173' },
      { tipo: 'sudor', sobre: 'defensor2', t: 'p176', dur: 1.2 },
    ],
  },

  // ── 23 · «y cinco semanas después, cae.» ───────────────────────────────────────────────────────────────────────────
  {
    plato: 'campamento', de: 'p182', luz: 'atardecer', multitudes: ['ejercito_vit'],
    camara: [
      { pos: [2.6, 1.6, 8.2], mira: [0.3, 3.2, -12], focal: 28, empuje: 0.04 },
      { t: 'p185', a: 'porton', alto: 18, apunta: 0.45, lado: 6, altura: 8, focal: 30, dur: 0.5 },
    ],
    actores: {
      sultan: { en: [1.3, 0, 1.8], mira: 'der', pose: 'cruzados', expresion: 'pillo',
        acciones: [{ t: 'p184', pose: 'celebrar', expresion: 'risa', salta: 0.25 }, { t: 'p186', pose: 'arriba', expresion: 'risa', salta: 0.35 }] },
    },
    sacudidas: [{ t: 'p186', fuerza: 2.2 }, { t: 'p186+0.12', fuerza: 1.2 }],
    efectos: [
      { tipo: 'explosion', en: 'porton_frente', t: 'p186', escala: 1.8 },
      { tipo: 'polvo', en: 'porton_frente', t: 'p186+0.05', escala: 2.4, dur: 1.2 },
      { tipo: 'destello', en: 'porton_frente', t: 'p186', escala: 2.2 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      const m = ejercitoVitorea(plato);
      m.grupo.visible = true;
      m.actualizar(t, camara, plato);
      // el portón revienta de golpe en p186
      const k = suave(t, 'p186', 'p186+0.14');
      const a = PORTON_ABIERTO * k;
      const p = piezas.porton;
      if (p && p.userData.partes) { p.userData.partes.hoja_izq.rotation.y = a; p.userData.partes.hoja_der.rotation.y = -a; }
    },
  },

  // ── 24 · «La cadena aguantó todo el asedio:» ───────────────────────────────────────────────────────────────────────
  {
    plato: 'cadena', de: 'p187', transicion: 'fundido', luz: 'amanecer',
    camara: [
      { pos: [-16.4, 2.4, 3.8], mira: [-12.0, 1.0, -1.5], focal: 30, empuje: 0.03 },
      { t: 'p190', pos: [-15.8, 2.5, 4.0], mira: [-10.6, 0.9, -1.5], focal: 30, mov: 'suave', dur: 2.0, empuje: 0.03 },
    ],
    actores: {
      guardia: { en: 'guardia', mira: 'der', pose: 'jarras', expresion: 'orgulloso',
        acciones: [
          { t: 'p189', pose: 'senalar', expresion: 'contento', bote: true },
          { t: 'p191', pose: 'jarras', expresion: 'orgulloso' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [-11.6, 0.55, -1.9], t: 'p189', dur: 1.4, escala: 1.4 },
      { tipo: 'brillos', en: [-9.0, 0.55, -1.9], t: 'p190', dur: 1.2 },
    ],
    alFotograma(_, { piezas }) { if (piezas.galera_ataque) piezas.galera_ataque.visible = false; },
  },

  // ── 25 · «los otomanos la dejaron cuidando la puerta, y entraron por la ventana.» ─────────────────────────────────────
  {
    plato: 'cadena', de: 'p193', luz: 'amanecer',
    camara: [
      { pos: [-15.8, 2.5, 4.0], mira: [-10.6, 0.9, -1.5], focal: 30, empuje: 0.04 },
      // p196: la cámara sube y se aleja y descubre el puerto detrás de la cadena
      { t: 'p196', pos: [-16.6, 4.4, 9.8], mira: [0.5, 0.8, -12], focal: 22, dur: 0.7, empuje: 0.02 },
      // p201: ráfaga al sultán, en la cubierta de la galera más cercana
      { t: 'p201', a: 'sultan', plano: 'medio', lado: 20, altura: 4, focal: 50, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      guardia: { en: 'guardia', mira: 'der', pose: 'jarras', expresion: 'orgulloso',
        acciones: [
          { t: 'p199', mira: 'der', pose: 'arriba', expresion: 'sorpresa', bote: true },
        ] },
      sultan: { en: 'sultan_cubierta', mira: 'izq', pose: 'jarras', expresion: 'pillo', visible: false,
        acciones: [
          { t: 'p196', visible: true },
          { t: 'p201', expresion: 'guino', pose: 'saludar' },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'guardia', t: 'p199', escala: 2.4 },
      { tipo: 'brillos', sobre: 'sultan', t: 'p202', dur: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      if (piezas.galera_ataque) piezas.galera_ataque.visible = false;
      // la flota aparece con el golpe de cámara de p196
      const vis = t >= (window.__corto.tiempo('p196'));
      for (let i = 1; i <= 6; i++) { const g = piezas['galera_d' + i]; if (g) g.visible = vis; }
    },
  },
];
