// Máquina de escribir de los ochenta con una hoja puesta. Se pone SOBRE la mesa (y = tablero); el teclado mira a +Z.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('oficina_maquina', { mundo: 'comun', desc: 'Máquina de escribir (0,46 × 0,36 m, 0,16 de alto) con rodillo, palanca y hoja puesta con `texto`. Sobre una mesa; el teclado a +Z. partes.carro (el rodillo y la hoja; se desplaza en X).',
  op: { color: '#d23b3b', teclas: '#2a2b36', texto: 'SDInet\nMEMO' } }, (o) => {
  const p = new Pieza('oficina_maquina');
  const C = o.color;
  // cuerpo escalonado
  p.caja({ tam: [0.46, 0.07, 0.36], en: [0, 0, 0], color: C });
  p.extrusion({ forma: [[-0.18, 0], [0.18, 0], [0.18, 0.09], [-0.12, 0.13], [-0.18, 0.13]], fondo: 0.46, en: [0, 0.07, -0.02], gira: [0, 90, 0], color: C, funde: true });
  p.caja({ tam: [0.36, 0.02, 0.2], en: [0, 0.065, 0.1], color: '#1d1e26' });
  // teclas: tres filas escalonadas y la barra espaciadora
  for (let f = 0; f < 3; f++) {
    for (let k = 0; k < 8; k++) {
      p.cilindro({ radio: 0.016, alto: 0.018, lados: 10, en: [-0.15 + k * 0.043 + (f % 2) * 0.02, 0.08 + f * 0.012, 0.16 - f * 0.045], color: '#f3efe2', funde: f + k > 0 });
    }
  }
  p.caja({ tam: [0.2, 0.014, 0.025], en: [0, 0.075, 0.19], color: '#f3efe2' });
  // carro con rodillo, palanca y hoja
  const carro = p.parte('carro', { en: [0, 0.19, -0.1] });
  carro.cilindro({ radio: 0.035, alto: 0.54, lados: 14, en: [-0.27, 0, 0], gira: [0, 0, -90], color: o.teclas });
  for (const s of [-1, 1]) carro.cilindro({ radio: 0.022, alto: 0.03, lados: 10, en: [s * 0.3 - (s > 0 ? 0 : 0.03), 0, 0], gira: [0, 0, -90], color: '#c9ced8' });
  carro.tubo({ puntos: [[-0.3, 0.02, 0], [-0.36, 0.06, 0.05], [-0.38, 0.06, 0.12]], radio: 0.009, lados: 6, color: '#c9ced8' });
  carro.caja({ tam: [0.3, 0.3, 0.004], en: [0, 0.01, -0.03], gira: [-14, 0, 0], color: '#fbfaf4' });
  carro.cartel({ texto: o.texto, tam: [0.22, 0.12], en: [0, 0.22, -0.006], gira: [-14, 0, 0], fondo: '#fbfaf4', colorTexto: '#2a2b36', borde: '#fbfaf4' });
  return p.fin();
});
