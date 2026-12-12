// Aperos de playa: ancla vieja, aro salvavidas y caracolas/estrellas de mar. Todo pequeño, pegado al suelo.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('costahuelva_ancla', { mundo: 'comun', desc: 'Ancla de hierro de 0,9 m tumbada en la arena con su cadena (mira a +Z).', op: { color: '#3b3f4d' } }, (o) => {
  const p = new Pieza('costahuelva_ancla');
  p.cilindro({ radio: 0.05, alto: 0.95, gira: [0, 0, 90], centro: true, en: [0, 0.07, 0], lados: 8, color: o.color });
  p.cilindro({ radio: 0.04, alto: 0.6, gira: [90, 0, 0], centro: true, en: [-0.35, 0.07, 0], lados: 8, color: '#6a4a2c' });
  p.tubo({ puntos: [[0.45, 0.07, -0.34], [0.5, 0.07, -0.18], [0.55, 0.07, 0], [0.5, 0.07, 0.18], [0.45, 0.07, 0.34]], radio: 0.05, color: o.color });
  p.tubo({ puntos: [[-0.5, 0.07, 0], [-0.9, 0.03, 0.2], [-1.3, 0.03, 0.1], [-1.7, 0.03, 0.35]], radio: 0.03, color: '#555a6a', tinta: false });
  return p.fin();
});

registrar('costahuelva_aro', { mundo: 'comun', desc: 'Aro salvavidas rojo y blanco (0,75 m de diámetro) tumbado en el suelo.', op: { color: '#d63a2b' } }, (o) => {
  const p = new Pieza('costahuelva_aro');
  p.torno({ perfil: [[0.2, 0.0], [0.36, 0.0], [0.38, 0.06], [0.36, 0.12], [0.2, 0.12], [0.18, 0.06]], lados: 18, color: o.color });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; p.caja({ tam: [0.14, 0.02, 0.1], en: [Math.cos(a) * 0.28, 0.125, Math.sin(a) * 0.28], gira: [0, -a * 57.3, 0], color: '#f6f1e4', tinta: false }); }
  return p.fin();
});

registrar('costahuelva_conchas', { mundo: 'naturaleza', desc: 'Puñado de conchas, caracolas y una estrella de mar sobre la arena (≈1 m de ancho).', op: { semilla: 1 } }, (o) => {
  const p = new Pieza('costahuelva_conchas');
  const r = util.azar(o.semilla);
  for (let i = 0; i < 6; i++) p.esfera({ radio: r.entre(0.05, 0.1), lados: 7, en: [r.entre(-0.5, 0.5), 0.04, r.entre(-0.3, 0.3)], escala: [1, 0.55, 0.8], gira: [0, r() * 180, 0], color: ['#f4ead2', '#f2b8a0', '#fff6e0'][i % 3] });
  for (let k = 0; k < 5; k++) p.caja({ tam: [0.22, 0.03, 0.06], en: [0.4, 0.03, -0.35], gira: [0, k * 36, 0], color: '#e8742b', tinta: false });
  return p.fin();
});
