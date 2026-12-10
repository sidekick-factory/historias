import { Pieza, registrar } from '../motor/src/motor.js';
registrar('maquina_escribir', { mundo: 'comun', desc: 'Máquina de escribir antigua (0,4 m) con hoja.', op: { color: '#1f2a2a' } }, (o) => {
  const p = new Pieza('maquina_escribir');
  p.caja({ tam: [0.4, 0.14, 0.34], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.34, 0.1, 0.12], en: [0, 0.14, -0.08], color: '#2d3a3a' });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++)
    p.cilindro({ radio: 0.016, alto: 0.02, en: [-0.14 + j * 0.04, 0.14 + i * 0.01, 0.1 - i * 0.04], color: '#f2ead0', lados: 8 });
  p.cilindro({ radio: 0.04, alto: 0.44, gira: [0, 0, 90], centro: true, en: [0, 0.3, -0.12], color: '#111' });
  p.caja({ tam: [0.28, 0.22, 0.01], centro: true, en: [0, 0.4, -0.16], color: '#fff8e0' });
  return p.fin();
});
