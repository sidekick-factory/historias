// Atrezo de mesa de oficina: taza de café, montón de papeles sueltos con una carpeta y una grapadora. Para poner sobre el tablero.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('soporte_sobremesa', { mundo: 'actual', desc: 'Atrezo de mesa de oficina (0,6 m): taza, papeles sueltos, carpeta y grapadora, sobre el tablero (y = tablero).', op: { taza: '#ff7a3d', carpeta: '#2fa5e0', semilla: 1 } }, (o) => {
  const p = new Pieza('soporte_sobremesa');
  // carpeta + papeles
  p.caja({ tam: [0.3, 0.025, 0.4], en: [0, 0.002, 0], gira: [0, 8, 0], color: o.carpeta });
  p.caja({ tam: [0.26, 0.02, 0.35], en: [0.01, 0.027, 0.01], gira: [0, 3, 0], color: '#f6f3ea', funde: true });
  p.caja({ tam: [0.25, 0.006, 0.33], en: [-0.01, 0.047, 0.0], gira: [0, -12, 0], color: '#ffffff' });
  p.caja({ tam: [0.25, 0.006, 0.33], en: [0.03, 0.053, 0.02], gira: [0, 17, 0], color: '#f1efe6' });
  // taza
  p.cilindro({ radio: 0.045, alto: 0.095, lados: 12, en: [0.28, 0, 0.05], color: o.taza });
  p.cilindro({ radio: 0.037, alto: 0.004, lados: 12, en: [0.28, 0.091, 0.05], color: '#4a2c1a', funde: true });
  p.tubo({ puntos: [[0.325, 0.07, 0.05], [0.37, 0.07, 0.05], [0.37, 0.03, 0.05], [0.325, 0.03, 0.05]], radio: 0.009, lados: 5, color: o.taza });
  // grapadora
  p.caja({ tam: [0.15, 0.03, 0.045], en: [-0.3, 0, 0.1], gira: [0, 20, 0], color: '#3a4256' });
  p.caja({ tam: [0.14, 0.02, 0.04], en: [-0.3, 0.03, 0.1], gira: [0, 20, 0], color: '#d62f2f', funde: true });
  return p.fin();
});
