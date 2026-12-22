// Pieza «muelle_aduana»: la aduana del puerto: edificio de enlucido ocre de 6 × 3,8 m con tejado de teja, soportal de tres arcos,
// persianas azules y el cartel «ADUANA» sobre la puerta. 6 ancho × 5 fondo; el frente mira a +Z; origen en el centro de la base.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('muelle_aduana', {
  mundo: 'comun',
  desc: 'Aduana de puerto: enlucido ocre, tejado de teja, puerta con arco, persianas azules y cartel (ADUANA).',
  op: { ancho: 6.4, fondo: 5, alto: 3.6, color: '#f0cf8e', tejado: '#c4552f', texto: 'ADUANA' },
}, (o) => {
  const p = new Pieza('muelle_aduana', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, zf = D / 2;
  const enl = tex.enlucido({ color: o.color });
  const huecos = [{ x: 0, y: 0, ancho: 1.5, alto: 2.5, arco: true }];
  for (const x of [-2.1, 2.1]) huecos.push({ x, y: 1.0, ancho: 0.95, alto: 1.5 });
  p.muro({ tam: [W, H, 0.4], huecos, en: [0, 0, zf - 0.2], textura: enl });
  p.caja({ tam: [W, H, D - 0.42], en: [0, 0, -0.21], textura: enl });
  p.caja({ tam: [W - 0.4, H - 0.4, 0.02], en: [0, 0, zf - 0.41], color: '#1c1624', sombra: false, tinta: false });
  p.caja({ tam: [W + 0.1, 0.5, D + 0.1], en: [0, 0, 0], color: '#b9885a', funde: false });                                // zócalo
  // persianas azules y alféizares
  for (const x of [-2.1, 2.1]) {
    for (const s of [-1, 1]) p.caja({ tam: [0.42, 1.5, 0.06], en: [x + s * 0.7, 1.0, zf + 0.05], color: '#2a6fb5' });
    p.caja({ tam: [1.25, 0.12, 0.28], en: [x, 0.92, zf + 0.12], color: '#e8dcc0' });
    p.cilindro({ radio: 0.025, alto: 1.5, lados: 5, en: [x, 1.0, zf - 0.12], color: '#2d303d' });
  }
  // tejado a dos aguas con cumbrera paralela a la fachada
  const hr = 1.5, alero = 0.4;
  p.extrusion({ forma: [[-D / 2 - alero, 0], [D / 2 + alero, 0], [0, hr]], fondo: W + alero * 2, en: [0, H, 0], gira: 90, textura: tex.tejas({ color: o.tejado }) });
  p.cilindro({ radio: 0.12, alto: W + alero * 2, centro: true, en: [0, H + hr + 0.02, 0], gira: [0, 0, 90], lados: 8, color: '#a64624' });
  // chimenea
  p.caja({ tam: [0.6, 1.2, 0.6], en: [W * 0.3, H + 0.5, -0.6], color: '#d9b987' });
  // cartel sobre la puerta
  p.caja({ tam: [2.7, 0.62, 0.1], en: [0, 3.0, zf + 0.05], color: '#3a2a20' });
  p.cartel({ texto: o.texto, tam: [2.55, 0.5], en: [0, 3.31, zf + 0.12], fondo: '#1d4f91', colorTexto: '#fff0c0', borde: '#f2c230' });
  // farolillo junto a la puerta
  p.caja({ tam: [0.08, 0.5, 0.08], en: [1.35, 2.2, zf + 0.1], color: '#2d303d' });
  p.esfera({ radio: 0.14, en: [1.35, 2.6, zf + 0.14], lados: 8, color: '#ffe08a', emite: '#ffc45e', fuerza: 1.8 });
  return p.fin();
});
