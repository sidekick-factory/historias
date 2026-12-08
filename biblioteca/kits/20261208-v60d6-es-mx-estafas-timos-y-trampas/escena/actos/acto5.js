// Acto 5 · el remate (planos 20–22, p188–p211): amanecer en la granja. Drenan el tanque t1, sale el agua, los
// prestamistas se quedan con el cubo. Todo en `granja` con luz `amanecer`.
import { rampa, limita, T } from '../ayudas.js';

// la válvula de t1 gira desde «drain» hasta que revienta el chorro (p195); el ángulo se queda donde acaba
const valvula = (t, piezas) => {
  piezas.t1.userData.partes.valvula.rotation.z = -4.2 * limita(t - T('p187'), 0, T('p189') - T('p187'));
};
// el chorro sale en p195 (ceba en 0,35 s) y sigue manando
const chorro = (t, piezas, { desde = 'p189', fuerza = 1 } = {}) => {
  const c = piezas.chorro, k = limita((t - T(desde)) / 0.35) * fuerza;
  c.visible = k > 0;
  c.userData.partes.arco.scale.set(1, 1, Math.max(0.01, k));
  c.userData.partes.charco.visible = k >= 1;
};

export default [
  // 20 · p188–p197 · se abre la válvula y sale un chorro enorme que empapa a los prestamistas
  {
    plato: 'granja', luz: 'amanecer', de: 'p187', transicion: 'fundido',
    multitudes: ['prestamistas'],
    camara: [
      { pos: [6.0, 1.7, 10.0], mira: [0.5, 1.3, 6.4], focal: 30, empuje: 0.04 },
      { t: 'p189', pos: [4.6, 1.6, 9.4], mira: [0.8, 1.3, 6.5], focal: 30, dur: 0.9, mov: 'suave', empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p189', fuerza: 1.8 }, { t: 'p190', fuerza: 1.0 }],
    actores: {
      jefe: { en: [1.2, 0, 7.4], mira: 'der', pose: 'empujar', expresion: 'serio',
        acciones: [
          { t: 'p189', pose: 'atras', expresion: 'sorpresa', tiembla: true, dur: 0.6 },
        ] },
      empleado: { en: [0.9, 0, 5.7], mira: 'der', pose: 'empujar', expresion: 'serio',
        acciones: [
          { t: 'p189', pose: 'atras', expresion: 'sorpresa', tiembla: true, dur: 0.6 },
        ] },
    },
    efectos: [
      { tipo: 'salpicadura', en: [0, 0.9, 4.5], t: 'p189', escala: 1.8 },
      { tipo: 'salpicadura', en: [0, 0.2, 9.3], t: 'p189+0.3', escala: 2.4 },
      { tipo: 'exclamacion', sobre: 'jefe', t: 'p189' },
      { tipo: 'exclamacion', sobre: 'empleado', t: 'p189+0.1' },
    ],
    alFotograma(tl, { t, piezas }) { valvula(t, piezas); chorro(t, piezas); },
  },

  // 21 · p198–p203 · el jefe empapado y chorreando; en p202 corte a prota con su guiño junto al coche de policía
  {
    plato: 'granja', luz: 'amanecer', de: 'p191',
    multitudes: ['prestamistas'],
    camara: [
      { a: 'jefe', alto: 2.3, apunta: 0.78, lado: 8, altura: 3, focal: 40, empuje: 0.05 },
      { t: 'p195', pos: [8.3, 1.3, 15.8], mira: [10, 1.1, 12.9], focal: 40, mov: 'corte', empuje: 0.05 },
    ],
    actores: {
      jefe: { en: [1.2, 0, 7.4], mira: 'der', pose: 'abajo', expresion: 'triste' },
      empleado: { en: [0.9, 0, 5.7], mira: 'der', pose: 'abajo', expresion: 'triste' },
      prota: { en: [9.7, 0, 12.9], mira: 'izq', pose: 'jarras', expresion: 'pillo', visible: false,
        acciones: [
          { t: 'p195', visible: true, pose: 'saludar', expresion: 'guino' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'jefe', t: 'p191', hasta: 'p195' },
      { tipo: 'salpicadura', junto: 'jefe', t: 'p192', escala: 0.5, dir: -1 },
      { tipo: 'salpicadura', junto: 'jefe', t: 'p193+0.3', escala: 0.5, dir: 1 },
      { tipo: 'brillos', sobre: 'prota', t: 'p195' },
    ],
    alFotograma(tl, { t, piezas }) { valvula(t, piezas); chorro(t, piezas); },
  },

  // 22 · p204–p211 · todos los prestamistas en fila con su cubo de agua; la cámara se aleja hasta ver los tanques
  {
    plato: 'granja', luz: 'amanecer', de: 'p198',
    multitudes: ['prestamistas_cubo'],
    camara: [
      { a: 'jefe', plano: 'medio', lado: -8, altura: 4, focal: 35, empuje: 0.05 },
      { t: 'p200', a: [-3.6, 1.2, 7.0], alto: 15, lado: -6, altura: 8, focal: 28, dur: 1.9, mov: 'suave', empuje: 0.02 },
    ],
    actores: {
      jefe: { en: [-2.0, 0, 8.2], mira: 'izq', pose: 'sostener', objeto: 'cubo', expresion: 'llorando' },
      empleado: { en: [-3.5, 0, 8.3], mira: 'der', pose: 'sostener', objeto: 'cubo', expresion: 'triste' },
    },
    efectos: [
      { tipo: 'salpicadura', actor: 'jefe', ancla: 'manoDer', t: 'p204', escala: 0.45 },
    ],
    alFotograma(tl, { t, piezas }) { valvula(t, piezas); chorro(t, piezas, { desde: 'p189' }); },
  },
];
