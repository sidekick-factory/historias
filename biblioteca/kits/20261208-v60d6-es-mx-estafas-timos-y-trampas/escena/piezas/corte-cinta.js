// Plató «corte»: la cinta métrica que cuelga de la escotilla del tanque cortado, por delante de la sección.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('corte_cinta', {
  mundo: 'comun',
  desc: 'Cinta métrica amarilla con su carrete sobre un caballete. El origen es el borde del techo en el plano del corte: el carrete queda encima y la cinta cuelga por delante de la sección (z = 0,05) `largo` m hasta el fondo, con una plomada. partes.carrete (rotation.z: gira), partes.cinta (pivote arriba: scale.y de 0 a 1 la desenrolla).',
  op: { largo: 7.05, ancho: 0.1, color: '#ffd21a', carcasa: '#e0362c' },
}, (o) => {
  const p = new Pieza('corte_cinta');
  const rc = 0.3, yc = 0.62, zc = 0.08;
  // caballete: dos patas en A sobre el medio techo (z < 0) y un travesaño
  for (const sx of [-1, 1]) {
    p.tubo({ puntos: [[sx * 0.5, 0, -0.42], [sx * 0.08, yc, zc - 0.06]], radio: 0.028, lados: 6, curva: false, color: '#3f4254' });
    p.tubo({ puntos: [[sx * 0.5, 0, 0.0], [sx * 0.08, yc, zc - 0.06]], radio: 0.028, lados: 6, curva: false, color: '#3f4254' });
  }
  p.cilindro({ radio: 0.03, alto: 0.24, lados: 8, en: [0, yc, zc - 0.06], gira: [90, 0, 0], centro: true, color: '#2b2d38' });
  const car = p.parte('carrete', { en: [0, yc, zc] });
  car.cilindro({ radio: rc, alto: 0.14, lados: 24, gira: [90, 0, 0], centro: true, color: o.carcasa });
  car.cilindro({ radio: rc * 0.78, alto: 0.02, lados: 24, en: [0, 0, 0.075], gira: [90, 0, 0], centro: true, color: o.color, funde: true });
  car.cilindro({ radio: rc * 0.3, alto: 0.04, lados: 16, en: [0, 0, 0.09], gira: [90, 0, 0], centro: true, color: '#2b2d38' });
  car.caja({ tam: [0.05, rc * 0.75, 0.04], en: [0, 0, 0.11], centro: true, color: '#2b2d38', funde: true });   // manivela
  car.cilindro({ radio: 0.035, alto: 0.12, lados: 8, en: [0, rc * 0.72, 0.17], gira: [90, 0, 0], centro: true, color: '#f6f3ea' });
  // la cinta: cuelga del borde de abajo del carrete hasta el fondo del tanque
  const L = o.largo + yc - rc;
  const c = p.parte('cinta', { en: [0, yc - rc, 0.05] });
  c.caja({ tam: [o.ancho, L, 0.012], en: [0, -L, 0], color: o.color, emite: o.color, fuerza: 0.18 });
  for (let y = 0.25; y < L; y += 0.25) {
    const metro = Math.abs(y - Math.round(y)) < 0.01;
    c.caja({ tam: [metro ? o.ancho * 0.9 : o.ancho * 0.45, metro ? 0.05 : 0.018, 0.006], en: [metro ? 0 : -o.ancho * 0.22, -y, 0.008], color: metro ? '#d62f2f' : '#1d1b26', tinta: false, sombra: false });
  }
  c.cilindro({ radio: 0.012, radio2: 0.085, alto: 0.2, lados: 10, en: [0, -L - 0.2, 0.02], color: '#d8961a' });   // plomada
  return p.fin();
});
