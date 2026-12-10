// Vigas, tuberías y cables del interior de la sala de acero: cuadernas en techo y paredes, tubos de colores con bridas,
// bandeja de cables hacia el rack. `ancho × fondo × alto` iguales a los de la sala (7 × 5,5 × 2,8). Origen en el centro del suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('buque_estructura', { mundo: 'comun', desc: 'Cuadernas, tuberías con bridas y bandeja de cables para una sala de acero de ancho×fondo×alto (7×5,5×2,8).', op: { ancho: 7, fondo: 5.5, alto: 2.8 } }, (o) => {
  const p = new Pieza('buque_estructura', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, zf = -D / 2;
  const viga = '#3a4a70', claro = '#5d6f98';
  // cuadernas del techo (bajo el plano del techo) y longitudinales
  for (let k = 0; k < 5; k++) {
    const z = zf + 0.5 + k * 1.2;
    p.caja({ tam: [W, 0.13, 0.08], en: [0, H - 0.13, z], color: viga });
    p.caja({ tam: [W, 0.04, 0.22], en: [0, H - 0.17, z], color: claro });
  }
  
  // columnas de ángulo en la pared del fondo y las laterales
  for (let k = 0; k < 6; k++) {
    const x = -W / 2 + 0.05 + k * ((W - 0.1) / 5);
    p.caja({ tam: [0.12, H, 0.1], en: [x, 0, zf + 0.05], color: viga });
    p.caja({ tam: [0.28, H, 0.04], en: [x, 0, zf + 0.1], color: claro });
  }
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
    const z = zf + 0.45 + k * 1.5;
    p.caja({ tam: [0.1, H, 0.12], en: [s * (W / 2 - 0.05), 0, z], color: viga });
    p.caja({ tam: [0.04, H, 0.28], en: [s * (W / 2 - 0.1), 0, z], color: claro });
  }
  // tuberías horizontales en el fondo: roja (incendios), verde y gris, con bridas
  const tubos = [['#d6342a', 2.5, 0.075], ['#28a86a', 2.28, 0.05], ['#9fb0cc', 0.28, 0.06]];
  for (const [c, y, r] of tubos) {
    p.cilindro({ radio: r, alto: W - 0.1, en: [0, y, zf + 0.22], gira: [0, 0, 90], centro: true, lados: 10, color: c });
    for (let k = 0; k < 7; k++) p.cilindro({ radio: r * 1.45, alto: 0.04, en: [-W / 2 + 0.4 + k * 1.0, y, zf + 0.22], gira: [0, 0, 90], centro: true, lados: 10, color: '#2a2d3a' });
  }
  // tubo vertical amarillo con válvula en el rincón izquierdo y cables que bajan al rack
  p.cilindro({ radio: 0.05, alto: H - 0.1, en: [-W / 2 + 0.28, 0.05, zf + 0.3], lados: 8, color: '#f0b429' });
  p.cilindro({ radio: 0.12, alto: 0.04, en: [-W / 2 + 0.28, 1.1, zf + 0.3], lados: 8, color: '#c9372c' });
  p.caja({ tam: [0.04, 0.3, 0.04], en: [-W / 2 + 0.28, 1.0, zf + 0.3], color: '#c9372c' });
  // bandeja de cables del techo al rack (x = 2,0)
  p.caja({ tam: [2.3, 0.04, 0.3], en: [1.65, 2.08, zf + 0.3], color: '#6b7a98' });
  p.caja({ tam: [2.3, 0.1, 0.02], en: [1.65, 2.08, zf + 0.46], color: '#6b7a98' });
  for (const [c, dz] of [['#e5232f', 0.2], ['#f2c230', 0.3], ['#2f7de8', 0.4]]) p.tubo({ puntos: [[0.5, 2.14, zf + dz], [1.9, 2.15, zf + dz], [2.5, 2.12, zf + dz]], radio: 0.018, color: c });
  for (let k = 0; k < 3; k++) p.tubo({ puntos: [[1.5 + k * 0.5, 2.1, zf + 0.35], [1.55 + k * 0.5, 2.05, zf + 0.5], [1.6 + k * 0.5, 2.02, zf + 0.6]], radio: 0.02, color: ['#e5232f', '#2f7de8', '#f2c230'][k] });
  // cables sueltos en el suelo
  p.tubo({ puntos: [[1.2, 0.03, zf + 0.8], [0.4, 0.03, zf + 1.4], [-0.1, 0.03, zf + 1.3], [-0.6, 0.03, zf + 1.5]], radio: 0.025, color: '#14151b' });
  // franja de peligro delante de la escotilla izquierda
  for (let k = 0; k < 6; k++) p.caja({ tam: [0.26, 0.012, 0.9], en: [-W / 2 + 0.55 + k * 0.1, 0.0, -0.9], gira: 0, color: k % 2 ? '#f0b429' : '#14151b', sombra: false });
  return p.fin();
});
