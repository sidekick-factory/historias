// El bote: un saco de dinero lleno hasta el tope sobre una repisa clavada a la pizarra, con el rótulo de tiza «$5,000,000»
// a su izquierda y un embudo a su derecha (el hueco por el que cae la cascada). Origen: centro de la repisa, en su cara
// de arriba (y = 0), z = 0 = la cara de la pizarra (pónlo en z = cara + 0,01); mira a +Z.
// partes: saco (pivote en la esquina inferior DERECHA del saco, [0,32, 0, 0,15]: `rotation.z` negativo lo tumba hacia la
//               derecha, hacia el embudo: -1,2 inclinado, -1,7 volcado, -2,0 vaciándose),
//         rotulo (el cartel de tiza «$5,000,000», a 2,4 m a la izquierda de la repisa; escálalo para resaltar), embudo (la boca de la tubería, en x = +1,7),
//         monedas (las monedas sueltas de la repisa).
import { Pieza, registrar, tex, hacer, texturaPropia } from '../motor/src/motor.js';
import { TIZA, trazo, marco, texto, tizaTex } from './pizarra-tiza.js';

registrar('pizarra_bote', {
  mundo: 'dinero',
  desc: 'Saco de dinero en una repisa de la pizarra con rótulo «$5,000,000» y embudo; partes.saco (volcable con rotation.z), rotulo, embudo, monedas. Origen: centro de la repisa, cara de arriba.',
  op: { texto: '$5,000,000', alto: 1.0 },
}, (o) => {
  const p = new Pieza('pizarra_bote');
  const mad = tex.madera({ color: '#a9672f' });
  // repisa y escuadras
  p.caja({ tam: [2.0, 0.07, 0.34], en: [0.05, -0.07, 0.17], textura: mad });
  for (const x of [-0.6, 0.7]) p.extrusion({ forma: [[0, 0], [0.3, 0], [0, -0.3]], fondo: 0.05, en: [x, -0.07, 0], gira: [0, -90, 0], color: '#8a5326' });

  // saco (pivote en su esquina de abajo a la derecha)
  const PV = 0.32;
  const saco = p.parte('saco', { en: [PV, 0, 0.17] });
  saco.pon(hacer('saco_dinero', { alto: o.alto, abierto: true, color: '#d2ad66', colorSimbolo: '#2f8f44' }), { en: [-PV, 0, 0] });

  // monedas sueltas en la repisa
  const mo = p.parte('monedas', { en: [-0.62, 0, 0.17] });
  mo.pon(hacer('monedas', { tipo: 'monton', n: 16, radio: 0.05, semilla: 4 }), { en: [0, 0, 0] });
  const mo2 = p.parte('monedas2', { en: [0.0, 0, 0.3] });
  mo2.pon(hacer('monedas', { tipo: 'pilas', n: 7, radio: 0.05, semilla: 2 }), { en: [0, 0, 0] });

  // embudo: la boca de la tubería
  const em = p.parte('embudo', { en: [1.7, -0.14, 0.09] });
  em.torno({ perfil: [[0.13, -0.5], [0.15, -0.34], [0.17, -0.3], [0.44, 0.0], [0.47, 0.05]], lados: 20, color: '#dfe8ef' });
  em.torno({ perfil: [[0.14, -0.31], [0.4, -0.0], [0.0, -0.0]], lados: 20, color: '#0d1a2a', tinta: false });
  em.cilindro({ radio: 0.2, radio2: 0.2, alto: 0.04, lados: 18, en: [0, -0.43, 0], color: '#a8bccb' });

  // rótulo de tiza «$5,000,000»
  const ro = p.parte('rotulo', { en: [-2.4, 0.5, 0.005] });
  const RW = 2.6, RH = 0.68, PX = 300;
  const t = tizaTex(`bote:${o.texto}`, [RW * PX, RH * PX], (g, w, h, r) => {
    marco(g, 12, 12, w - 24, h - 24, 40, TIZA.amarilla, 9, r);
    marco(g, 28, 28, w - 56, h - 56, 30, TIZA.rosa, 4, r);
    texto(g, o.texto, w / 2, h / 2 + 6, h * 0.56, TIZA.amarilla, { contorno: 0.04 });
  }, 21);
  ro.plano({ tam: [RW, RH], textura: t, alfa: 0.15, emite: true, fuerza: 1.0, tinta: false, sombra: false });
  return p.fin();
});
