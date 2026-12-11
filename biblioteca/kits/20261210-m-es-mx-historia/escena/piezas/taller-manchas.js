// taller_manchas — salpicaduras de pintura de colores en el suelo (discos finos, 1 cm sobre el suelo), esparcidas en un rectángulo
// de `ancho` × `fondo` centrado en `en`. Determinista (semilla).
import { Pieza, registrar } from '../motor/src/motor.js';

const COL = ['#d62f3a', '#2a55d6', '#f4efe0', '#2fa866', '#8a3fc0', '#ff7a1c', '#17b3b0', '#e8428f'];
registrar('taller_manchas', { mundo: 'comun', desc: 'Salpicaduras de pintura en el suelo (n discos de colores).', op: { n: 16, ancho: 3, fondo: 2, semilla: 3 } }, (o) => {
  const p = new Pieza('taller_manchas');
  let s = o.semilla * 9301 + 49297; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < o.n; i++) {
    const rad = 0.05 + r() * 0.16;
    p.cilindro({ radio: rad, alto: 0.004, en: [(r() - 0.5) * o.ancho, 0.012 + (i % 5) * 0.0008, (r() - 0.5) * o.fondo], color: COL[Math.floor(r() * COL.length)], lados: 12, escala: [1 + r() * 0.8, 1, 1], gira: r() * 180, tinta: false, sombra: false });
  }
  return p.fin();
});
