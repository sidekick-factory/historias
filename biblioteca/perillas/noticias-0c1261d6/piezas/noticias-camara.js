// Cámara de televisión de estudio sobre trípode con ruedas (1,6 m): cuerpo, objetivo, visor y luz roja de «en el aire».
// Se ve el visor por detrás; el objetivo mira a −Z (hacia la presentadora) cuando la pieza no se gira. Con `gira: 180` mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('noticias_camara', { mundo: 'comun', desc: 'Cámara de estudio de TV sobre trípode: el objetivo apunta a −Z (se ve su visor); piloto rojo que brilla.', op: { color: '#2c3045', acento: '#ff2f4f', alto: 1.5 } }, (o) => {
  const p = new Pieza('noticias_camara');
  const H = o.alto;
  // trípode con ruedas
  for (const a of [0, 120, 240]) {
    const r = a * Math.PI / 180, x = Math.sin(r) * 0.32, z = Math.cos(r) * 0.32;
    p.tubo({ puntos: [[0, H * 0.62, 0], [x, 0.08, z]], radio: 0.018, curva: false, color: '#16181f' });
    p.cilindro({ radio: 0.05, alto: 0.05, lados: 8, en: [x, 0, z], color: '#0e0f15' });
  }
  p.cilindro({ radio: 0.05, alto: H * 0.62 - 0.05, lados: 8, en: [0, 0.2, 0], color: '#3a3d52' });
  p.cilindro({ radio: 0.1, alto: 0.06, lados: 12, en: [0, H * 0.62, 0], color: '#16181f' });
  // cuerpo
  const c = H * 0.62 + 0.06;
  p.caja({ tam: [0.28, 0.3, 0.55], en: [0, c, 0], color: o.color });
  p.caja({ tam: [0.2, 0.2, 0.3], en: [0, c + 0.3, 0.05], color: '#3d4260' });
  p.cilindro({ radio: 0.11, radio2: 0.08, alto: 0.28, lados: 14, en: [0, c + 0.15, -0.55], gira: [-90, 0, 0], centro: true, color: '#14161f' });
  p.cilindro({ radio: 0.085, alto: 0.02, lados: 14, centro: true, en: [0, c + 0.15, -0.7], gira: [90, 0, 0], color: '#6fdcff', emite: '#6fdcff', fuerza: 1.5, sombra: false, tinta: false });
  p.caja({ tam: [0.3, 0.02, 0.36], en: [0, c + 0.42, -0.1], color: '#14161f' });  // parasol
  // visor (se ve por detrás)
  p.caja({ tam: [0.3, 0.23, 0.04], en: [0.0, c + 0.22, 0.34], color: '#14161f' });
  p.pantalla({ tam: [0.25, 0.18], en: [0, c + 0.335, 0.362], tipo: 'texto', texto: 'EN VIVO', acento: '#9dffcf', fondo: '#0a1a30' });
  p.esfera({ radio: 0.025, en: [0.14, c + 0.35, -0.2], lados: 8, color: o.acento, emite: o.acento, fuerza: 3.0, sombra: false, tinta: false });
  // asas de mando
  p.tubo({ puntos: [[-0.12, c + 0.05, 0.28], [-0.2, c - 0.05, 0.65], [-0.25, c - 0.2, 0.95]], radio: 0.015, color: '#16181f' });
  return p.fin();
});
