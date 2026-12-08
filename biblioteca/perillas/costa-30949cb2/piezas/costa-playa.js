// Plató «costa»: la playa (losa de arena con la orilla ondulada, arena mojada y espuma que va y viene).
// El agua del plató está en y = AGUA (el `mar` del kit se pone en AGUA − 0,03). La arena, en y = 0.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

export const AGUA = -0.15;
/** z de la orilla en cada x (la línea donde la arena se mete en el agua). */
export const orillaZ = (x) => -6 + 1.1 * Math.sin(0.19 * x + 0.4) + 0.6 * Math.sin(0.47 * x + 1.3);

registrar('costa_playa', { mundo: 'naturaleza', desc: 'Playa del plató costa: losa de arena con orilla ondulada (orillaZ), arena mojada y espuma animada.', op: { ancho: 600, fondo: 320, color: '#f0d58c', mojada: '#dcb66c', espuma: '#f7fcff' } }, (o) => {
  const p = new Pieza('costa_playa', { tinta: 'suelo' });
  const W = o.ancho / 2, paso = 1.2;
  const borde = (dz) => { const L = []; for (let x = W; x >= -W - 0.01; x -= paso) L.push([x, -(orillaZ(x) + dz)]); return L; };
  // forma en (x, -z): la losa va de la orilla (z = orillaZ) hacia +Z
  const losa = [[-W, -o.fondo], [W, -o.fondo], ...borde(0)];
  p.extrusion({ forma: losa, fondo: 0.8, en: [0, -0.4, 0], gira: [-90, 0, 0], textura: tex.tierra({ color: o.color, metros: 4, piedras: 26 }), sombra: false });
  // arena mojada: banda de 2 a 3 m pegada a la orilla
  const ida = borde(0.03), vuelta = []; for (let x = -W; x <= W + 0.01; x += paso) vuelta.push([x, -(orillaZ(x) + 2.2 + 0.7 * Math.sin(x * 0.33))]);
  p.extrusion({ forma: [...ida, ...vuelta], fondo: 0.02, en: [0, 0.004, 0], gira: [-90, 0, 0], textura: tex.tierra({ color: o.mojada, metros: 4, piedras: 10, semilla: 3 }), sombra: false, tinta: false });
  // espuma: una franja junto a la orilla y trazos sueltos más afuera (se mueven un poco con `anima`)
  const esp = p.parte('espuma', { en: [0, 0, 0] });
  const tira = (z0, ancho, x0, x1) => {
    const a = [], b = [];
    for (let x = x0; x <= x1 + 0.01; x += 0.8) { const w = ancho * (0.55 + 0.45 * Math.abs(Math.sin(x * 0.7 + z0))); a.push([x, -(orillaZ(x) + z0)]); b.unshift([x, -(orillaZ(x) + z0 - w)]); }
    esp.extrusion({ forma: [...a, ...b], fondo: 0.03, en: [0, AGUA + 0.035, 0], gira: [-90, 0, 0], color: o.espuma, sombra: false, tinta: false });
  };
  tira(0.15, 0.9, -W, W);
  for (let i = 0; i < 70; i++) { const x0 = -120 + i * 3.6 + (i % 3) * 0.7; tira(-1.6 - (i % 4) * 0.9, 0.3, x0, x0 + 1.6 + (i % 5) * 0.4); }
  p.anima((t, g) => { const e = g.userData.partes.espuma; e.position.z = -0.25 + 0.25 * Math.sin(t * 1.3); });
  return p.fin();
});
