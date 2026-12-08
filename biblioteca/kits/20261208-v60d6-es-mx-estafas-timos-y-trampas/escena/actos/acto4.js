// acto4 (el mecanismo): planos 16-19 · p146-p187. La cocina con el aliño que se separa, el tanque cortado de noche que se
// llena de agua y se cubre de aceite, la escotilla vista desde arriba y la cinta que no distingue el aceite del agua.
import { T, rampa, suave, pulso } from '../ayudas.js';

const rad = (g) => (g * Math.PI) / 180;

export default [
  // 16 · p146-p160 · cocina · «ever leave salad dressing on the counter? The oil floats to the top.»
  {
    plato: 'cocina', de: 'p151', transicion: 'fundido',
    camara: [
      { a: [-0.25, 1.25, -1.8], apunta: 0, alto: 3.3, altura: 6, focal: 35, empuje: 0.04 },
      { t: 'p157', a: 'botella', alto: 1.5, apunta: 0.5, lado: -8, altura: 4, focal: 50, desplaza: [0, 0.1], empuje: 0.03 },
    ],
    actores: {
      empleado: {
        en: 'empleado', mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p153', pose: 'senalar', expresion: 'sospecha' },
          { t: 'p157', pose: 'abrir', expresion: 'sorpresa', bote: true },
          { t: 'p159', pose: 'sostener', expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [0.35, 0.95, -2.0], t: 'p159', dur: 1.2 },
      { tipo: 'interrogacion', sobre: 'empleado', t: 'p152', hasta: 'p155' },
    ],
    alFotograma: (tl, { t, piezas }) => {
      const b = piezas.botella;
      if (b) b.userData.separa(b, suave(t, T('p157'), T('p157') + 1.4));
    },
  },

  // 17 · p161-p171 · corte de noche · «Fill a tank with water, add a thin slick of oil,»
  {
    plato: 'corte', de: 'p162', luz: 'noche', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { a: 'corte', alto: 12.5, lado: 0, altura: 4, apunta: 0.5, focal: 35, empuje: 0.03 },
      { t: 'p164', a: [0, 5.9, 0.05], apunta: 0, alto: 5.5, lado: 0, altura: 3, focal: 35, dur: 0.5, empuje: 0.04 },
    ],
    actores: {
      prota: {
        en: 'prota', mira: 'izq', pose: 'frotar', expresion: 'pillo',
        acciones: [
          { t: 'p164', expresion: 'codicia' },
          { t: 'p166', pose: 'jarras', expresion: 'guino', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'salpicadura', en: [0, 3.0, 0.4], t: 'p163', escala: 1.4 },
      { tipo: 'salpicadura', en: [0, 5.0, 0.4], t: 'p163+0.3', escala: 1.2 },
      { tipo: 'brillos', en: [0, 6.3, 0.3], t: 'p166', dur: 1.3 },
    ],
    alFotograma: (tl, { t, piezas }) => {
      const P = piezas.corte.userData.partes;
      piezas.cinta.visible = false;
      const k = suave(t, T('p162'), T('p164f'));
      P.agua.scale.y = Math.max(0.001, k);
      const y0 = 0.24, yAceite = P.aceite.position.y;
      P.aceite.position.y = y0 + (yAceite - y0) * k;
      const a = suave(t, T('p164'), T('p164') + 0.35);
      P.aceite.visible = a > 0.01;
      P.aceite.scale.y = Math.max(0.001, a);
    },
  },

  // 18 · p172-p180 · techo de noche · «and from the hatch, it's all oil. And a»
  {
    plato: 'techo', de: 'p167', luz: 'noche',
    camara: [
      { a: [0.3, 10.4, 2.0], apunta: 0, alto: 3.8, altura: 35, lado: -6, focal: 35, empuje: 0.045 },
      { t: 'p169', a: [0.3, 10.7, 2.0], apunta: 0, alto: 3.5, altura: 45, lado: 4, focal: 35, dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      inspector: {
        en: 'asomado', mira: 'izq', pose: 'sostener', objeto: 'lupa', expresion: 'contento', inclinacion: 18,
        acciones: [
          { t: 'p169', pose: 'senalar', expresion: 'sospecha' },
          { t: 'p169', expresion: 'sorpresa', bote: true },
          { t: 'p170', expresion: 'contento', pose: 'sostener' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 10.2, 1.8], t: 'p169', dur: 1.3, escala: 1.4 },
      { tipo: 'exclamacion', sobre: 'inspector', t: 'p170' },
    ],
    alFotograma: (tl, { t, piezas }) => {
      const tapa = piezas.t.userData.partes.tapa;
      tapa.rotation.x = -rad(70) * suave(t, T('p167'), T('p169+0.2'));
    },
  },

  // 19 · p181-p187 · corte de noche · «tape measure can't tell oil from water.»
  {
    plato: 'corte', de: 'p174', luz: 'noche',
    camara: [
      { a: [0, 6.6, 0.05], apunta: 0, alto: 3.8, lado: -30, altura: 4, focal: 35, empuje: 0.03 },
      { t: 'p178', a: [0, 1.7, 0.05], apunta: 0, alto: 3.8, lado: -30, altura: 4, focal: 35, mov: 'suave', dur: 1.4, empuje: 0.03 },
    ],
    efectos: [
      { tipo: 'brillos', en: [0, 6.3, 0.3], t: 'p178', dur: 1.0 },
      { tipo: 'salpicadura', en: [0, 0.5, 0.25], t: 'p185', escala: 1.3 },
    ],
    alFotograma: (tl, { t, piezas }) => {
      const P = piezas.cinta.userData.partes;
      const k = 0.12 + 0.88 * suave(t, T('p174'), T('p178+0.3'));
      P.cinta.scale.y = k;
      P.carrete.rotation.z = -k * 9;
    },
  },
];
