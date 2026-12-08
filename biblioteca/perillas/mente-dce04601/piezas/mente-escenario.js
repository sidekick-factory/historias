// Atrezo del escenario abstracto de la mente: rejilla de suelo, monolitos, charcos de luz, pensamientos flotando y chispas.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

// rejilla brillante sobre el suelo + anillos de escena alrededor de cada zona
registrar('mente_suelo', {
  mundo: 'comun',
  desc: 'Rejilla de neón sobre el suelo (x de -26 a 26, z de -26 a 9) y dos anillos de escenario.',
  op: { color: '#b04cff', color2: '#ff5fd0', paso: 2.5, anillos: [[-1, -0.5, 3.6], [8, -0.5, 3.4]] },
}, (o) => {
  const p = new Pieza('mente_suelo', { tinta: 'suelo' });
  const y = 0.014;
  for (let z = -26; z <= 9.01; z += o.paso) p.caja({ tam: [52, 0.01, 0.05], en: [0, y, z], color: o.color, emite: o.color, fuerza: 0.55, tinta: false, sombra: false });
  for (let x = -26; x <= 26.01; x += o.paso) p.caja({ tam: [0.05, 0.01, 35], en: [x, y, -8.5], color: o.color, emite: o.color, fuerza: 0.55, tinta: false, sombra: false });
  for (const [cx, cz, r] of o.anillos) {
    p.torno({ perfil: [[r, 0.0], [r, 0.014], [r + 0.16, 0.014], [r + 0.16, 0.0]], lados: 56, en: [cx, 0.02, cz], color: o.color2, emite: o.color2, fuerza: 1.1, tinta: false, sombra: false });
    p.torno({ perfil: [[r - 0.5, 0.0], [r - 0.5, 0.012], [r - 0.42, 0.012], [r - 0.42, 0.0]], lados: 56, en: [cx, 0.02, cz], color: o.color, emite: o.color, fuerza: 0.7, tinta: false, sombra: false });
  }
  return p.fin();
});

// losa alta con franjas y ventanitas que emiten
registrar('mente_monolito', {
  mundo: 'comun',
  desc: 'Monolito alto de color con franjas y ventanitas de neón en la cara que mira a +Z.',
  op: { alto: 8, ancho: 2, fondo: 1, color: '#4a2a9c', luz: '#ff5fd0', franjas: 3, semilla: 1 },
}, (o) => {
  const p = new Pieza('mente_monolito', { tinta: 'edificio' });
  const r = azar(o.semilla);
  p.caja({ tam: [o.ancho, o.alto, o.fondo], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [o.ancho * 1.06, 0.3, o.fondo * 1.06], en: [0, o.alto, 0], color: tono(o.color, 1.25) });
  const zf = o.fondo / 2 + 0.012;
  for (let i = 0; i < o.franjas; i++) p.caja({ tam: [o.ancho * 0.84, 0.09, 0.02], en: [0, o.alto * (0.12 + 0.8 * r()), zf], color: o.luz, emite: o.luz, fuerza: 1.5, tinta: false, sombra: false });
  const cols = Math.max(2, Math.round(o.ancho / 0.55));
  for (let k = 0; k < Math.round(o.alto * 1.4); k++) {
    const c = Math.floor(r() * cols), yy = 0.5 + r() * (o.alto - 1);
    p.caja({ tam: [0.2, 0.2, 0.02], en: [(c - (cols - 1) / 2) * 0.5, yy, zf], color: '#ffe9a8', emite: '#ffe9a8', fuerza: 1.2, tinta: false, sombra: false });
  }
  p.caja({ tam: [0.05, o.alto, 0.02], en: [o.ancho / 2 - 0.09, 0, zf], color: o.luz, emite: o.luz, fuerza: 1.3, tinta: false, sombra: false });
  return p.fin();
});

// charco de luz: disco en el suelo + luz puntual
registrar('mente_charco', {
  mundo: 'comun',
  desc: 'Charco de luz de color en el suelo con luz puntual encima (alto) que tiñe a los personajes.',
  op: { radio: 2.2, color: '#ffb05a', luz: '#ffc983', fuerza: 3, alto: 5, alcance: 11, brillo: 0.22, nivel: 0 },
}, (o) => {
  const p = new Pieza('mente_charco', { tinta: 'suelo' });
  const y = 0.018 + o.nivel;
  p.cilindro({ radio: o.radio, alto: 0.008, lados: 44, en: [0, y, 0], color: o.color, emite: o.color, fuerza: o.brillo, tinta: false, sombra: false });
  p.cilindro({ radio: o.radio * 0.62, alto: 0.008, lados: 36, en: [0, y + 0.006, 0], color: tono(o.color, 1.2), emite: o.color, fuerza: o.brillo * 1.4, tinta: false, sombra: false });
  p.luz({ en: [0, o.alto, 0.4], color: o.luz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});

// pensamiento: ficha redonda con símbolo, flotando y meciéndose
registrar('mente_flota', {
  mundo: 'comun',
  desc: 'Ficha redonda con un símbolo ($, %, ?, !) que flota a `y` metros y se mece sola.',
  op: { y: 3.5, simbolo: '$', radio: 0.55, color: '#ffd23f', fondo: '#d98f10', fase: 0 },
}, (o) => {
  const p = new Pieza('mente_flota');
  const f = p.parte('f', { en: [0, o.y, 0] });
  f.cilindro({ radio: o.radio, alto: 0.12, lados: 22, en: [0, 0, -0.06], gira: [90, 0, 0], color: o.fondo, emite: o.fondo, fuerza: 0.5 });
  f.cilindro({ radio: o.radio * 0.86, alto: 0.02, lados: 22, en: [0, 0, 0.06], gira: [90, 0, 0], color: o.color, emite: o.color, fuerza: 0.7, funde: true });
  f.cartel({ texto: o.simbolo, tam: [o.radio * 1.1, o.radio * 1.1], fondo: o.color, colorTexto: '#3a1a6a', en: [0, 0, 0.075] });
  p.anima((t, g) => {
    const h = g.userData.partes.f;
    h.position.y = o.y + Math.sin(t * 1.25 + o.fase) * 0.16;
    h.rotation.y = Math.sin(t * 0.7 + o.fase) * 0.35;
  });
  return p.fin();
});

// chispas: esferitas que brillan repartidas en una zona (estrellas cercanas)
registrar('mente_chispas', {
  mundo: 'comun',
  desc: 'Nube de esferitas luminosas repartidas por una zona [x0,z0,x1,z1] entre alto min y max; se mecen despacio.',
  op: { n: 40, zona: [-14, -9, 14, 3], alto: [0.6, 9], colores: ['#ffe9a8', '#ff8be0', '#8be4ff', '#c7a0ff'], semilla: 1, tam: 0.07 },
}, (o) => {
  const p = new Pieza('mente_chispas');
  const r = azar(o.semilla);
  const g = p.parte('g');
  for (let i = 0; i < o.n; i++) {
    const c = o.colores[i % o.colores.length], s = o.tam * r.entre(0.6, 1.6);
    g.esfera({ radio: s, en: [r.entre(o.zona[0], o.zona[2]), r.entre(o.alto[0], o.alto[1]), r.entre(o.zona[1], o.zona[3])], color: c, emite: c, fuerza: 1.6, lados: 6, tinta: false, sombra: false });
  }
  p.anima((t, gr) => { gr.userData.partes.g.position.y = Math.sin(t * 0.5 + o.semilla) * 0.12; });
  return p.fin();
});
