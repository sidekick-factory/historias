// Pila de cajas, un terminal viejo y portátiles de 1,35 m. Origen: centro de la base. Mira a +Z.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('lab_pila', { mundo: 'comun', desc: 'Pila de 1,35 m: cajas de cartón, un terminal viejo con pantalla y portátiles apilados.', op: {} }, () => {
  const p = new Pieza('lab_pila');
  p.caja({ tam: [0.95, 0.45, 0.62], color: '#c8a165' });
  p.caja({ tam: [0.35, 0.02, 0.62], en: [0, 0.45, 0], color: '#e8d6a8', funde: true });
  p.caja({ tam: [0.72, 0.4, 0.5], en: [0.04, 0.45, 0], gira: [0, 9, 0], color: '#b98a55' });
  p.caja({ tam: [0.52, 0.4, 0.46], en: [-0.04, 0.85, 0.01], gira: [0, -7, 0], color: '#e8dcc0' });
  p.pantalla({ tam: [0.34, 0.24], en: [-0.04, 1.06, 0.245], gira: [0, -7, 0], tipo: 'terminal', acento: '#5cf2c2', fondo: '#06241a', semilla: 11 });
  for (let i = 0; i < 3; i++) p.caja({ tam: [0.42, 0.035, 0.3], en: [-0.02 + i * 0.015, 1.25 + i * 0.04, 0], gira: [0, -4 + i * 9, 0], color: i % 2 ? '#c5cad4' : '#8fb4e6' });
  p.pon(hacer('portatil', { abierto: 100, pantalla: 'codigo', semilla: 5, escala: 1 }), { en: [0.52, 0, 0.18], gira: [0, -30, 0], escala: 0.7 });
  p.tubo({ puntos: [[0.45, 0.3, 0.3], [0.7, 0.05, 0.5], [0.95, 0.02, 0.4]], radio: 0.015, color: '#2f3340', tapas: false });
  return p.fin();
});
