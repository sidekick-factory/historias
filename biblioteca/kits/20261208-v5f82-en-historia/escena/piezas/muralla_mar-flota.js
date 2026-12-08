// Pieza del plató muralla_mar: la flota otomana dentro del puerto. Doce galeras (la pieza compartida `galera`) repartidas
// en tres filas, unos 65 × 23 m alrededor de `en` (que es el centro de la flota a la altura del agua). Todas con la proa hacia ±X y
// el costado de los remos hacia +Z (hacia la muralla). Los remos baten solos (`rema`).
//   ['muralla_mar-flota', { en: [0, -14, -32], id: 'flota' }]   partes: g0…g11 (cada galera, por si hay que moverla)
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import './galera.js';

// [x, z, gira, vela, color2 (banderín y franjas), casco]
const SITIOS = [
  // primera fila (la más cercana a la muralla, z ≈ en + 11)
  [-21, 11, 8, '#f6eedb', '#c0392b', '#9a6535'],
  [-7, 11.5, -6, '#ffe2a6', '#1f8a4c', '#8a5a33'],
  [7, 10.5, 10, '#f6eedb', '#c0392b', '#a9703c'],
  [21, 11, -8, '#ffe2a6', '#c0392b', '#7f5030'],
  // fila del medio
  [-28, 0, -10, '#f6eedb', '#1f8a4c', '#9a6535'],
  [-14, -0.5, 6, '#f6eedb', '#c0392b', '#8a5a33'],
  [0, 0.5, -4, '#ffe2a6', '#c0392b', '#a9703c'],
  [14, -0.5, 12, '#f6eedb', '#1f8a4c', '#7f5030'],
  [28, 0, -6, '#f6eedb', '#c0392b', '#9a6535'],
  // fila del fondo (z ≈ en − 11)
  [-17, -11, 4, '#ffe2a6', '#c0392b', '#8a5a33'],
  [0, -11.5, -8, '#f6eedb', '#1f8a4c', '#9a6535'],
  [17, -11, 6, '#f6eedb', '#c0392b', '#a9703c'],
];

registrar('muralla_mar-flota', {
  mundo: 'medieval',
  desc: 'Flota de doce galeras otomanas a flote, en tres filas, ~65 × 23 m alrededor de `en` (y = el agua). partes g0..g11.',
  op: { galera: 1.3, rema: true, n: 12 },
}, (o) => {
  const p = new Pieza('muralla_mar-flota');
  SITIOS.slice(0, o.n).forEach(([x, z, gira, vela, color2, casco], i) => {
    const g = p.parte('g' + i, { en: [x, 0, z], gira });
    g.pon(hacer('galera', { calado: 0.35, rema: o.rema, fase: i * 0.37, vela, color2, color: casco }), { escala: o.galera });
  });
  return p.fin();
});
