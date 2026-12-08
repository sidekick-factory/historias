// Plató «costa»: la isla de Tiro vista de lejos (desde la playa, a ~120 m). Peñón de roca rodeado de agua, anillo de
// murallas de arenisca con torres, la ciudad apiñada detrás subiendo hacia el centro (casas de azotea, un templo y una
// torre mayor) y banderas púrpura grandes (para que se lean desde lejos). El origen es el centro, a la altura del agua.
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';

const { azar, tono } = util;

registrar('costa_isla', { mundo: 'medieval', desc: 'La isla de Tiro de lejos: peñón, anillo de murallas de arenisca con torres, ciudad y banderas púrpura (radio ~17 m, ~30 m de alto). Origen en el centro, al nivel del agua.', op: { radio: 17, color: '#e3c48d', bandera: '#8e3fb0', roca: '#a3917f', lados: 10, semilla: 3 } }, (o) => {
  const p = new Pieza('costa_isla', { tinta: 'edificio' });
  const r = azar(o.semilla), R = o.radio, n = o.lados, piedra = o.color;
  const Y0 = 4.6;                 // la cota de la roca donde arrancan las murallas
  const esc = 1.35;               // escala de las murallas y torres del kit
  // peñón: un tronco de cono facetado y rocas grandes medio hundidas alrededor
  p.cilindro({ radio: R + 4.5, radio2: R + 0.8, alto: Y0 + 1.5, lados: 13, en: [0, -1.5, 0], textura: tex.roca({ color: o.roca, metros: 6 }), plana: true });
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + r.entre(-0.1, 0.1), d = R + r.entre(3.2, 5.6), tam = r.entre(3.5, 6.5);
    p.pon(hacer('roca', { tam, color: tono(o.roca, r.entre(0.82, 1.08)), semilla: r.entero(1, 99) }), { en: [Math.sin(a) * d, -tam * 0.45, Math.cos(a) * d], gira: r() * 360 });
  }
  // espuma blanca al pie
  p.cilindro({ radio: R + 7.4, radio2: R + 6.6, alto: 0.12, lados: 28, en: [0, 0.02, 0], color: '#f4fbff', tinta: false, sombra: false });
  // la ciudad (antes que las murallas, para que asome por detrás): bloques de azotea que suben hacia el centro
  const casas = [];
  for (let i = 0; i < 34; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * (R - 3.5);
    const alto = 7 + (1 - d / R) * 10 + r.entre(0, 4), w = r.entre(3, 5.5), f = r.entre(3, 5);
    casas.push([Math.sin(a) * d, Math.cos(a) * d, alto, w, f]);
  }
  const tonos = [piedra, '#f1e2c2', '#d9b77d', '#ecd3a6', '#f6ecd8'];
  for (const [x, z, alto, w, f] of casas) {
    const col = tonos[r.entero(0, tonos.length - 1)];
    p.caja({ tam: [w, alto, f], en: [x, Y0, z], gira: r.entre(-8, 8), textura: tex.enlucido({ color: col, metros: 4, semilla: r.entero(1, 9) }) });
    p.caja({ tam: [w + 0.3, 0.4, f + 0.3], en: [x, Y0 + alto, z], color: tono(col, 0.8) });
    // ventanucos oscuros hacia +Z
    for (let k = 0; k < 2; k++) p.caja({ tam: [0.9, 1.2, 0.1], en: [x - w * 0.22 + k * w * 0.44, Y0 + alto * 0.62, z + f / 2 + 0.02], color: '#3a2a30', tinta: false });
  }
  // el templo arriba, un poco atrás, y la torre mayor
  p.pon(hacer('templo', { ancho: 9, fondo: 12, alto: 5, columnas: 6, color: '#f3e6c9', tejado: '#c0703a' }), { en: [-4, Y0 + 12, -5], escala: 1.15 });
  p.caja({ tam: [12, 12, 15], en: [-4, Y0, -5], textura: tex.sillares({ color: tono(piedra, 0.95), metros: 3 }) });
  const torreMayor = [6, -3];
  p.pon(hacer('torre', { cuadrada: true, radio: 3.2, alto: 13, color: tono(piedra, 1.04), conTejado: false, ventanas: 3 }), { en: [torreMayor[0], Y0 + 4, torreMayor[1]], escala: 1.6 });
  p.caja({ tam: [10, 4, 10], en: [torreMayor[0], Y0, torreMayor[1]], textura: tex.sillares({ color: piedra, metros: 3 }) });
  // anillo de murallas y torres (kit, a escala)
  const ap = Math.PI / n, largo = (2 * R * Math.sin(ap)) / esc - 0.6;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    p.pon(hacer('muralla', { largo, alto: 6, grosor: 1.6, color: piedra, escudo: o.bandera }), { en: [Math.sin(a) * R * Math.cos(ap), Y0, Math.cos(a) * R * Math.cos(ap)], gira: (a * 180) / Math.PI, escala: esc });
    const b = a + ap;
    p.pon(hacer('torre', { radio: 2.2, alto: 10, color: tono(piedra, 1.03), conTejado: false, ventanas: 2, cuadrada: i % 2 === 0 }), { en: [Math.sin(b) * R, Y0 - 0.2, Math.cos(b) * R], gira: (b * 180) / Math.PI, escala: esc });
  }
  // banderas púrpura grandes: en las torres que dan a la playa (+Z) y en la torre mayor
  const bandera = (x, y, z, w, h, ondea) => {
    p.cilindro({ radio: 0.22, alto: h + 3.4, en: [x, y, z], color: '#5b3a29', lados: 6 });
    const tela = [];
    for (let k = 0; k <= 8; k++) tela.push([(k / 8) * w, h * 0.5 + Math.sin(k * 0.9 + ondea) * 0.35 - h * 0.5]);
    for (let k = 8; k >= 0; k--) tela.push([(k / 8) * w, h * 0.5 + Math.sin(k * 0.9 + ondea) * 0.35 + h * 0.5 - (k === 8 ? h * 0.25 : 0)]);
    p.extrusion({ forma: tela, fondo: 0.12, en: [x + 0.2, y + 3.4, z], color: o.bandera });
  };
  const yTorre = Y0 - 0.2 + 10 * esc;
  for (let i = 0; i < n; i++) {
    const b = (i / n) * Math.PI * 2 + ap;
    if (Math.cos(b) < -0.2) continue;                     // solo las de delante y los lados
    bandera(Math.sin(b) * R, yTorre - 0.6, Math.cos(b) * R, 4.6, 2.8, i);
  }
  bandera(torreMayor[0], Y0 + 4 + 13 * esc + 0.3, torreMayor[1], 6.5, 3.8, 2);
  bandera(-4, Y0 + 12 + 5 * 1.15 + 3.2, -5, 4.2, 2.6, 4);
  return p.fin();
});
