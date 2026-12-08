// Acto 1 (planos 1–6): gancho y situación, p0–p50. Todo en el laboratorio `lab`, de día.
import { rampa, lleva, porCamino, pulso, esconde } from '../ayudas.js';

// La moneda, más grande y detrás de los dos: sube por encima de sus cabezas y se lee «gigante».
const monedaDeFondo = (m) => { if (!m) return; m.position.set(-1.7, 0, 1.0); m.scale.setScalar(1.5); };

export default [
  // 1 · He caught a KGB spy because… (Cliff orgulloso con el espía y la moneda gigante, desde el primer fotograma)
  {
    plato: 'lab', de: 0,
    camara: [
      { a: ['cliff', 'espia'], alto: 4.4, lado: -8, apunta: 0.5, empuje: 0.05 },
    ],
    actores: {
      cliff: { en: [-0.2, 0, 2.3], mira: 'izq', pose: 'senalar', expresion: 'orgulloso',
        acciones: [{ t: 'p5', expresion: 'contento', bote: true }] },
      espia: { en: [-1.5, 0, 2.45], mira: 'der', pose: 'alto', expresion: 'miedo',
        acciones: [{ t: 'p3', tiembla: true, dur: 0.7 }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'espia', t: 'p3' },
      { tipo: 'brillos', sobre: 'cliff', t: 'p4' },
    ],
    alFotograma(_, { piezas }) {
      esconde(piezas.factura);   // la factura aún no ha salido: se ve la moneda limpia
      monedaDeFondo(piezas.moneda);
    },
  },

  // 2 · …a computer bill was off by seventy-five cents. (la moneda con la factura «$0.75»; Cliff entra y la señala)
  {
    plato: 'lab', de: 'p8', transicion: 'destello',
    camara: [
      { a: [-1.7, 0.9, 1.0], apunta: 0, alto: 3.2, lado: 20, empuje: 0.07 },
      { t: 'p11', a: ['cliff', 'espia'], alto: 3.7, lado: -8, apunta: 0.5, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      cliff: { en: [0.6, 0, 2.3], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p8', anda: [-0.2, 0, 2.3], dur: 0.75 },
          { t: 'p11', pose: 'senalar', mira: 'izq', expresion: 'contento', bote: true },
        ] },
      espia: { en: [-1.5, 0, 2.45], mira: 'der', pose: 'alto', expresion: 'miedo',
        acciones: [{ t: 'p12', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.6, 0.9, 2.1], t: 'p12' },
    ],
    alFotograma(_, { t, piezas, camara }) {   // la factura «$0.75» salta a su sitio en «bill»
      const k = rampa(t, 'p8', 'p9');
      monedaDeFondo(piezas.moneda);
      lleva(piezas.factura, [-1.7, 0, 2.1], { camara, escala: Math.max(0.01, k * (1 + 0.15 * Math.sin(k * Math.PI))) });
    },
  },

  // 3 · You see, he's an astronomer running the computers at a Berkeley lab. (Cliff teclea en su escritorio)
  {
    plato: 'lab', de: 'p14', transicion: 'corte',
    camara: [
      { a: [0.5, 0.9, -0.8], apunta: 0, alto: 4.2, lado: -14, empuje: 0.05 },
      { t: 'p19', a: 'cliff', plano: 'medio', lado: -14, empuje: 0.06, dur: 0.35 },
    ],
    actores: {
      cliff: { en: 'astro_mesa', mira: 'der', pose: 'teclear', expresion: 'contento',
        acciones: [{ t: 'p18', expresion: 'orgulloso', bote: true }] },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'cliff', t: 'p18' },
    ],
  },

  // 4 · Every second of computer time gets billed, (el reloj corriendo; la impresora escupe papel)
  {
    plato: 'lab', de: 'p26', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [3.2, 1.75, -2.4], mira: [3.75, 1.9, -4.49], focal: 35, empuje: 0.08 },
      { t: 'p29', pos: [3.0, 1.0, 4.4], mira: [4.3, 0.85, 1.9], focal: 24, balanceo: -5, empuje: 0.05, mov: 'corte' },
    ],
    actores: {},
    efectos: [
      { tipo: 'monedas', en: [4.2, 1.3, 1.6], t: 'p30', n: 14, escala: 1.8 },
    ],
    alFotograma(_, { t, piezas }) {
      const p = piezas.papel_imp;
      if (p) p.scale.y = 1 + 0.04 * Math.sin(t * 22);
    },
  },

  // 5 · …and the books are off by seventy-five cents. (el jefe planta la factura ante la cara de Cliff)
  {
    plato: 'lab', de: 'p33', transicion: 'corte',
    camara: [
      { a: ['jefe', 'cliff'], plano: 'medio', lado: 10, empuje: 0.04 },
      { t: 'p39', a: 'cliff', plano: 'primer', lado: 10, empuje: 0.1, dur: 0.5, mov: 'suave' },
    ],
    actores: {
      cliff: { en: 'astro_mesa', mira: 'der', pose: 'encoger', expresion: 'sorpresa',
        acciones: [{ t: 'p39', pose: 'pensar', expresion: 'pensativo' }] },
      jefe: { en: 'jefe', mira: 'izq', pose: 'senalar', expresion: 'enfado', habla: ['p33', 'p36'],
        acciones: [{ t: 'p36', expresion: 'enfado', bote: true }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'cliff', t: 'p36', hasta: 'p40' },
      { tipo: 'exclamacion', sobre: 'jefe', t: 'p38' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const k = rampa(t, 'p33', 'p34');
      const punto = porCamino([[3.2, 1.0, 0.5], [1.55, 1.05, 0.55]], k);
      lleva(piezas.factura, punto, { camara, escala: 1.0, gira: [0, 0, -4 + 4 * pulso(t, 'p35', 'p37')] });
    },
  },

  // 6 · He digs, and finds a stranger hiding inside the machine. (Cliff escarba entre cables; el espía asoma entre los racks)
  {
    plato: 'lab', de: 'p41', transicion: 'corte',
    camara: [
      { a: ['cliff', 'espia'], alto: 2.7, lado: -10, apunta: 0.5, empuje: 0.05 },
      { t: 'p46', a: ['espia', 'cliff'], alto: 2.0, lado: -10, apunta: 0.6, empuje: 0.08, dur: 0.3 },
    ],
    actores: {
      cliff: { en: 'cliff_cables', mira: 'izq', pose: 'abrir', expresion: 'pensativo', agachado: true,
        acciones: [
          { t: 'p44', expresion: 'sospecha' },
          { t: 'p46', agacha: false, miraA: 'espia', pose: 'encoger', expresion: 'sorpresa' },
        ] },
      espia: { en: 'rack_espia', mira: 'izq', pose: 'abajo', expresion: 'pillo', agachado: true,
        acciones: [{ t: 'p46', agacha: false, pose: 'saludar' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'cliff', t: 'p44' },
      { tipo: 'exclamacion', sobre: 'cliff', t: 'p47' },
    ],
  },
];
