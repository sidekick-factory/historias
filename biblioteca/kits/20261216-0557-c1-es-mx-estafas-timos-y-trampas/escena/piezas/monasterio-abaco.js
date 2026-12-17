// Pieza del plató «monasterio»: ábaco de madera para una mesa. Origen = centro de la BASE; el frente mira a +Z y el marco se inclina hacia atrás.
// Opciones: ancho 0.9, alto 0.62, filas 5, porFila 6, inclina 16 (grados hacia atrás), contadas [n por fila] (cuentas ya corridas a la derecha),
//           colores [uno por fila], marco, varilla.
// partes: cuenta0..cuenta(filas*porFila-1), por filas de arriba abajo y de izquierda a derecha; el pivote de cada una está en su centro
//         (para que caigan: parte.position.y -= 0.5 * 9.8 * t², parte.rotation.z / x girando).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('monasterio_abaco', {
  mundo: 'comun',
  desc: 'Ábaco de madera de mesa (0,9 × 0,62 m) con varillas y cuentas de colores; cada cuenta es una parte suelta (cuenta0..N).',
  op: { ancho: 0.9, alto: 0.62, filas: 5, porFila: 6, inclina: 16, contadas: [2, 4, 1, 3, 5], colores: ['#e0382c', '#f6c32c', '#2f86e0', '#35b36a', '#e0382c'], marco: '#6b3a1c', varilla: '#e8cf86' },
}, (o) => {
  const p = new Pieza('monasterio_abaco');
  const a = -o.inclina * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  const W = o.ancho, H = o.alto, E = 0.055, F = 0.07;      // E = grosor visible del marco, F = fondo
  const lift = 0.07;                                         // el marco se apoya en un zócalo
  // (x, y, z) locales del marco → posición real tras la inclinación (gira alrededor del eje X en la base del marco)
  const R = (x, y, z = 0) => [x, lift + y * ca - z * sa, y * sa + z * ca];
  const gi = [-o.inclina, 0, 0];
  // zócalo y pata trasera
  p.caja({ tam: [W + 0.1, lift, 0.3], en: [0, 0, 0.0], color: '#4a2812' });
  p.caja({ tam: [W * 0.9, 0.012, 0.012], en: [0, lift + 0.003, -0.12], color: '#4a2812', sombra: false });
  // marco: arriba, abajo, lados
  p.caja({ tam: [W, E, F], en: R(0, 0, 0), gira: gi, color: o.marco });
  p.caja({ tam: [W, E, F], en: R(0, H - E, 0), gira: gi, color: o.marco, funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [E, H, F], en: R(s * (W / 2 - E / 2), 0, 0), gira: gi, color: o.marco, funde: true });
  // tablero de fondo oscuro tras las cuentas
  p.caja({ tam: [W - E * 2, H - E * 2, 0.012], en: R(0, E, -F * 0.28), gira: gi, color: '#3b2210', funde: true });
  const ys = [];
  for (let r = 0; r < o.filas; r++) ys.push(E + (H - E * 2) * ((r + 0.5) / o.filas));
  // varillas
  for (const y of ys) {
    const c = R(0, y, 0);
    p.cilindro({ radio: 0.0075, alto: W - E, centro: true, gira: [-o.inclina, 0, 90], en: c, lados: 6, color: o.varilla, tinta: false });
  }
  // cuentas
  const rc = 0.036, ancho = rc * 1.55, x0 = -(W / 2 - E - ancho / 2 - 0.004), x1 = W / 2 - E - ancho / 2 - 0.004;
  for (let r = 0; r < o.filas; r++) {
    const k = Math.max(0, Math.min(o.porFila, o.contadas[r] ?? 0));
    for (let j = 0; j < o.porFila; j++) {
      const idx = r * o.porFila + j;
      const x = j < o.porFila - k ? x0 + j * ancho : x1 - (o.porFila - 1 - j) * ancho;
      const parte = p.parte('cuenta' + idx, { en: R(x, ys[r], 0), gira: gi });
      parte.esfera({ radio: rc, escala: [0.78, 1, 1], lados: 12, color: o.colores[r % o.colores.length] });
    }
  }
  return p.fin();
});
