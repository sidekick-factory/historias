// Teléfono fijo de oficina de los 90, ampliado (30 cm de ancho) para que se lea en un plano medio. Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('soporte_telefono_mesa', { mundo: 'actual', desc: 'Teléfono de sobremesa de oficina (0,32 m de ancho): base con teclado de botones, auricular con cable y piloto rojo. Mira a +Z; partes.auricular.', op: { color: '#f0eadb', teclas: '#3a4256', piloto: '#ff3b3b', escala: 1 } }, (o) => {
  const p = new Pieza('soporte_telefono_mesa');
  const s = o.escala;
  p.caja({ tam: [0.34 * s, 0.07 * s, 0.26 * s], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.3 * s, 0.05 * s, 0.2 * s], en: [0, 0.07 * s, 0.01 * s], gira: [-12, 0, 0], color: util.tono(o.color, 0.96), funde: true });
  const cols = ['#ff7a3d', '#3a4256'];
  for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) p.caja({ tam: [0.05 * s, 0.018 * s, 0.035 * s], en: [(-0.04 + c * 0.065) * s, 0.108 * s - f * 0.004, (0.045 + f * 0.04) * s], gira: [-12, 0, 0], color: f === 3 && c === 2 ? cols[0] : o.teclas, sombra: false });
  p.caja({ tam: [0.016 * s, 0.012 * s, 0.016 * s], en: [-0.13 * s, 0.075 * s, -0.08 * s], emite: o.piloto, fuerza: 2.2, sombra: false });
  const a = p.parte('auricular', { en: [0, 0.13 * s, -0.05 * s] });
  a.caja({ tam: [0.32 * s, 0.045 * s, 0.07 * s], en: [0, 0, 0], color: o.color });
  for (const sx of [-1, 1]) a.caja({ tam: [0.075 * s, 0.07 * s, 0.085 * s], en: [sx * 0.135 * s, -0.045 * s, 0], color: util.tono(o.color, 0.9) });
  p.tubo({ puntos: [[0.1 * s, 0.03 * s, 0.12 * s], [0.2 * s, 0.0, 0.2 * s], [0.12 * s, 0.0, 0.3 * s], [0.25 * s, 0.0, 0.38 * s], [0.14 * s, 0.0, 0.46 * s], [0.04 * s, 0.01, 0.54 * s]], radio: 0.008 * s, curva: true, lados: 5, color: '#2b2e3b' });
  return p.fin();
});
