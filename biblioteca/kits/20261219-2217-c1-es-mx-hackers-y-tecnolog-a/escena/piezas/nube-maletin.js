// Maletín de cuero naranja tumbado sobre una mesa (0,62 × 0,42 m). Cerrado de salida; partes.tapa gira en X para abrirlo
// (rotation.x = -1.9 abierto) y partes.fajos (visible) son los fajos de dentro. `abierto` en grados lo monta ya abierto.
import { Pieza, registrar } from '../motor/src/motor.js';

const VERDE = '#5fd06a', VERDE2 = '#3fae55', FAJA = '#f4e9c8', ORO = '#ffd23f';

registrar('nube_maletin', { mundo: 'actual', desc: 'Maletín tumbado con tapa (partes.tapa) y fajos (partes.fajos).', op: { color: '#d9601c', abierto: 0, lleno: true, ancho: 0.62, fondo: 0.42 } }, (o) => {
  const p = new Pieza('nube_maletin');
  const W = o.ancho, D = o.fondo, h = 0.1, t = 0.03;
  // fondo y paredes (hueco por arriba)
  p.caja({ tam: [W, h, D], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [W - 2 * t, 0.02, D - 2 * t], en: [0, h - 0.004, 0], color: '#2b1410', tinta: false });
  // esquinas metálicas y cierres delanteros
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.05, h + 0.01, 0.05], en: [sx * (W / 2 - 0.02), 0, D / 2 - 0.02], color: '#cfd5e6' });
    p.caja({ tam: [0.05, h + 0.01, 0.05], en: [sx * (W / 2 - 0.02), 0, -D / 2 + 0.02], color: '#cfd5e6' });
    p.caja({ tam: [0.07, 0.035, 0.02], en: [sx * 0.19, h - 0.03, D / 2 + 0.008], color: ORO, emite: ORO, fuerza: 0.3 });
  }
  // asa
  p.tubo({ puntos: [[-0.1, h * 0.55, D / 2], [-0.09, h * 0.55, D / 2 + 0.06], [0.09, h * 0.55, D / 2 + 0.06], [0.1, h * 0.55, D / 2]], radio: 0.014, lados: 6, color: '#2a1410' });
  // fajos
  const fajos = p.parte('fajos', { en: [0, h, 0] });
  const nx = 4, nz = 2, fw = (W - 0.12) / nx, fd = (D - 0.1) / nz;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const alto = 0.07 + ((i * 3 + j * 5) % 3) * 0.006;
    const cx = (i - (nx - 1) / 2) * fw, cz = (j - (nz - 1) / 2) * fd;
    fajos.caja({ tam: [fw - 0.012, alto, fd - 0.012], en: [cx, -0.02, cz], color: (i + j) % 2 ? VERDE : VERDE2 });
    fajos.caja({ tam: [0.05, alto + 0.004, fd - 0.008], en: [cx, -0.02, cz], color: FAJA, funde: true });
  }
  fajos.visible = o.lleno;
  // tapa con bisagra en el borde trasero
  const ang = o.abierto ? -o.abierto : 0;
  const tapa = p.parte('tapa', { en: [0, h, -D / 2], gira: [ang * 1, 0, 0] });
  tapa.caja({ tam: [W, 0.07, D], en: [0, 0.035, D / 2], color: o.color });
  tapa.caja({ tam: [W - 2 * t, 0.012, D - 2 * t], en: [0, 0.002, D / 2], color: '#2b1410', tinta: false });
  for (const sx of [-1, 1]) tapa.caja({ tam: [0.07, 0.03, 0.02], en: [sx * 0.19, 0.03, D + 0.008], color: ORO, emite: ORO, fuerza: 0.3 });
  // pegatina de franja plateada
  tapa.caja({ tam: [W - 0.08, 0.004, 0.035], en: [0, 0.073, D * 0.5], color: '#e9edf8', tinta: false });
  return p.fin();
});
