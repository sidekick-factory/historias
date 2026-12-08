// Prolongación de la sala hacia la cámara: suelo, paredes laterales y techo de z = z0 a z = z1, con el mismo aspecto que
// `sala` (los planos del cable arrancan con la cámara a z = 5, fuera de los 6,8 m de la sala).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('guarida_extension', {
  mundo: 'actual',
  desc: 'Prolongación de la sala (suelo, paredes laterales, techo) de z0 a z1 para cámaras que arrancan fuera de ella.',
  op: { z0: 3.4, z1: 8, ancho: 7, alto: 3, pared: '#4b3d9c', suelo: '#8a6a9a', techo: '#2a2f6c', zocalo: '#8d5fd1', grosor: 0.25 },
}, (o) => {
  const p = new Pieza('guarida_extension', { tinta: 'suelo' });
  const L = o.z1 - o.z0, zc = (o.z0 + o.z1) / 2, W = o.ancho, G = o.grosor;
  p.plano({ suelo: true, tam: [W + G * 2, L], en: [0, 0, zc], textura: tex.tablones({ color: o.suelo }), sombra: false });
  p.plano({ suelo: true, tam: [W + G * 2, L], en: [0, o.alto, zc], gira: [180, 0, 0], color: o.techo, sombra: false });
  for (const s of [-1, 1]) {
    p.caja({ tam: [G, o.alto, L], en: [s * (W / 2 + G / 2), 0, zc], color: o.pared, sombra: false });
    p.caja({ tam: [0.05, 0.16, L], en: [s * (W / 2 - 0.02), 0, zc], color: o.zocalo, sombra: false });
  }
  return p.fin();
});

registrar('guarida_led', {
  mundo: 'actual',
  desc: 'Tira de LED que emite a lo largo de X (para romper la pared con una línea de color).',
  op: { largo: 6, color: '#ff4fd8', fuerza: 2.6 },
}, (o) => {
  const p = new Pieza('guarida_led');
  p.caja({ tam: [o.largo, 0.05, 0.03], en: [0, 0, 0], emite: o.color, fuerza: o.fuerza, funde: true, sombra: false });
  return p.fin();
});
