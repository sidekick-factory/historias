// Plató cocina: ensaladera de madera con lechuga y tomates, y la tostadora cromada.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina-ensaladera', { mundo: 'cocina', desc: 'Ensaladera de madera (0,4 m de diámetro) llena de lechuga, con tomates y unas rodajas. `en` sobre la encimera.', op: { radio: 0.2, color: '#b9783f' } }, (o) => {
  const p = new Pieza('cocina-ensaladera');
  const r = o.radio;
  p.torno({ perfil: [[0.001, 0], [r * 0.45, 0], [r * 0.5, 0.03], [r * 0.85, 0.07], [r, 0.16], [r * 0.93, 0.165], [0.001, 0.08]], lados: 22, color: o.color });
  for (let i = 0; i < 9; i++) { const a = i * 2.2, d = (i % 3) * r * 0.28; p.esfera({ radio: r * 0.32, lados: 9, achata: 0.6, en: [Math.cos(a) * d, 0.16 + (i % 2) * 0.02, Math.sin(a) * d], color: i % 2 ? '#6fcf3a' : '#4fae2c', plana: true }); }
  for (let i = 0; i < 4; i++) { const a = i * 1.6 + 0.5; p.esfera({ radio: 0.04, lados: 10, en: [Math.cos(a) * r * 0.5, 0.22, Math.sin(a) * r * 0.5], color: '#e8322b' }); }
  return p.fin();
});

registrar('cocina-tostadora', { mundo: 'cocina', desc: 'Tostadora cromada de los sesenta (0,3 m) con dos tostadas asomando. Frente a +Z.', op: { color: '#dfe4ec' } }, (o) => {
  const p = new Pieza('cocina-tostadora');
  p.torno({ perfil: [[0.001, 0], [0.15, 0], [0.16, 0.12], [0.13, 0.2], [0.001, 0.205]], lados: 4, gira: 45, escala: [1, 1, 0.6], color: o.color, plana: true });
  for (const x of [-0.04, 0.04]) p.caja({ tam: [0.012, 0.1, 0.1], en: [x, 0.16, 0], color: '#e0a352' });
  p.caja({ tam: [0.03, 0.02, 0.04], en: [0.16, 0.12, 0], color: '#2b2f3c' });
  return p.fin();
});
