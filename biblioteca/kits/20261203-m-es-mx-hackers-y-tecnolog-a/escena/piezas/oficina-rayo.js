// Rayo de sol dorado que entra por la ventana del fondo (pared z = ZF, ventana en x = 1,95, de y = 1,0 a 2,5) y cae sobre
// el suelo hacia -X / +Z. Origen = la pared del fondo a x de la ventana, y = 0. Oculto en reposo; el plano lo enseña
// con `piezas.rayo_sol.visible = true` (o con `lleva`). Trae su charco de luz cálida y un óvalo de sol en el suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_rayo', { mundo: 'actual', desc: 'Rayo de sol dorado desde la ventana del fondo hasta el suelo (oculto: lo enciende el plano).', op: { fuerza: 0.5, deriva: 0.6, caida: 0.9, y0: 1.0, y1: 2.5, ancho: 1.3 } }, (o) => {
  const p = new Pieza('oficina_rayo', { tinta: 'suelo' });
  const hw = o.ancho / 2, zA = o.y0 / o.caida, zB = o.y1 / o.caida;      // donde las aristas tocan el suelo
  const xs = (z) => -o.deriva * z;
  // silueta del haz vista de frente: dos cuñas translúcidas a distinta profundidad (da volumen)
  const sh = [[-hw, o.y1], [hw, o.y1], [hw, o.y0], [hw + xs(zA), 0.03], [-hw + xs(zB), 0.03]];
  p.extrusion({ forma: sh, fondo: 0.02, en: [0, 0, 0.4], cristal: 0.26, color: '#ffe2a0', emite: '#ffcf6a', fuerza: 0.8, tinta: false, sombra: false });
  p.extrusion({ forma: sh.map(([x, y]) => [x * 0.8 + xs(0.5) * (1 - y / o.y1), y]), fondo: 0.02, en: [0, 0, 1.3], cristal: 0.2, color: '#ffe2a0', emite: '#ffcf6a', fuerza: 0.8, tinta: false, sombra: false });
  // charco de sol en el suelo (paralelogramo entre z de zA y zB)
  const pool = [[-hw + xs(zA), -zA], [hw + xs(zA), -zA], [hw + xs(zB), -zB], [-hw + xs(zB), -zB]];
  p.extrusion({ forma: pool, fondo: 0.012, gira: [-90, 0, 0], en: [0, 0.025, 0], cristal: 0.8, color: '#ffe27a', emite: '#ffc040', fuerza: 1.3, tinta: false, sombra: false });
  p.luz({ en: [xs((zA + zB) / 2), 0.9, (zA + zB) / 2], color: '#ffc870', fuerza: 1.6, alcance: 4.5 });
  return p.fin();
});
