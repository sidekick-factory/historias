// Pieza del plató «noche»: cámara de estudio de televisión sobre pedestal con ruedas (1,7 m de alto, 1,1 m de largo).
// La lente apunta a +Z (gira la pieza para orientarla). Piloto rojo encendido arriba. Origen: centro del pedestal en el suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('noche_camara_tv', {
  mundo: 'comun',
  desc: 'Cámara de estudio de TV de los años 80 sobre pedestal de ruedas (1,7 m). La lente mira a +Z.',
  op: { color: '#d9d3c1', acento: '#e8a02a' },
}, (o) => {
  const p = new Pieza('camara_tv');
  // pedestal de tres patas con ruedas
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4, dx = Math.sin(a), dz = Math.cos(a);
    p.tubo({ puntos: [[0, 0.22, 0], [dx * 0.3, 0.14, dz * 0.3], [dx * 0.5, 0.1, dz * 0.5]], radio: 0.035, lados: 6, curva: false, color: '#30343f' });
    p.cilindro({ radio: 0.07, alto: 0.07, en: [dx * 0.5, 0, dz * 0.5], lados: 8, color: '#15161c' });
  }
  p.cilindro({ radio: 0.09, alto: 0.7, en: [0, 0.2, 0], lados: 10, color: '#8a93a6' });
  p.cilindro({ radio: 0.12, alto: 0.4, en: [0, 0.8, 0], lados: 10, color: '#5a6275' });
  // cabeza: cuerpo, visor, lente y parasol
  p.caja({ tam: [0.42, 0.34, 0.8], en: [0, 1.15, -0.05], color: o.color });
  p.caja({ tam: [0.44, 0.06, 0.82], en: [0, 1.45, -0.05], color: o.acento });
  p.caja({ tam: [0.4, 0.3, 0.46], en: [0, 1.52, -0.25], color: '#2a2e3a' });                    // visor
  p.caja({ tam: [0.34, 0.24, 0.02], centro: true, en: [0, 1.68, 0.0], emite: '#7ee0ff', fuerza: 1.2, tinta: false, sombra: false });
  p.cilindro({ radio: 0.12, alto: 0.38, en: [0, 1.32, 0.35], gira: [90, 0, 0], lados: 14, color: '#20232d' });
  p.cilindro({ radio: 0.17, radio2: 0.22, alto: 0.2, en: [0, 1.32, 0.65], gira: [90, 0, 0], lados: 14, color: '#15161c' });
  p.cilindro({ radio: 0.11, alto: 0.02, en: [0, 1.32, 0.86], gira: [90, 0, 0], lados: 14, emite: '#7ee0ff', fuerza: 1.0, tinta: false });
  p.esfera({ radio: 0.035, en: [0.12, 1.5, 0.12], lados: 6, emite: '#ff2a2a', fuerza: 3.2, tinta: false, sombra: false });
  // asas de dirección
  p.tubo({ puntos: [[-0.2, 1.1, -0.4], [-0.5, 0.95, -0.7], [-0.5, 0.75, -0.95]], radio: 0.025, lados: 6, color: '#30343f' });
  p.tubo({ puntos: [[0.2, 1.1, -0.4], [0.5, 0.95, -0.7], [0.5, 0.75, -0.95]], radio: 0.025, lados: 6, color: '#30343f' });
  return p.fin();
});
export default 'noche_camara_tv';
