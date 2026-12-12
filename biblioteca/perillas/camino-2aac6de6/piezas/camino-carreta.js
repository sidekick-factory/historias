// camino_carreta — carreta de dos ruedas con un cañón y fajinas de heno atadas (Dorchester, Massachusetts, 1776).
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('camino_carreta', {
  mundo: 'comun',
  desc: 'Carro de 2,4 × 1,3 m (ruedas de 0,55 m de radio) con un cañón encima y pacas, avanza hacia +X. partes.rueda_izq / rueda_der: rotation.z = −distancia / 0,55.',
  op: { color: '#a9703c' },
}, (o) => {
  const p = new Pieza('camino_carreta');
  const carro = hacer('carro', { carga: null, color: o.color });
  p.pon(carro);
  p.pon(hacer('canon', { balas: false }), { en: [-0.15, 0.75, 0], escala: 0.92 });
  // dos pacas y un saco de avena en la cola de la caja
  p.caja({ tam: [0.6, 0.38, 0.9], en: [-0.85, 0.75, 0], textura: tex.paja({ color: '#e2b84a', metros: 0.9 }) });
  p.caja({ tam: [0.6, 0.06, 0.9], en: [-0.85, 1.13, 0], color: '#f4f8ff' });
  const g = p.fin();
  g.userData.partes = { rueda_izq: carro.userData.partes.rueda_izq, rueda_der: carro.userData.partes.rueda_der };
  return g;
});
