// Pieza compartida: la caseta de peaje de tablas que arman los compradores. Mira a +Z. Partes sueltas para mostrarla a
// medio armar: partes.techo, partes.cartel, partes.pared_izq, partes.pared_der, partes.pared_fondo, partes.barrera
// (la barrera es el palo que sube y baja: rotation.z), partes.telarana.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('caseta_peaje', {
  mundo: 'comun',
  desc: 'Caseta de peaje de tablas (1,9 × 1,5 m, 2,5 m de alto) con ventanilla, cartel PEAJE y barrera. `armada: false` la deja sin techo ni cartel (a medio armar). Mira a +Z.',
  op: { color: '#c98a4b', techo: '#8e3a2f', texto: 'PEAJE', armada: true, telarana: false },
}, (o) => {
  const p = new Pieza('caseta_peaje');
  const madera = tex.tablones({ color: o.color, tablas: 6, metros: 1.2 });
  const W = 1.9, F = 1.5, H = 2.1;
  p.caja({ tam: [W + 0.2, 0.12, F + 0.2], en: [0, 0, 0], color: '#6e4a2c' });                      // base
  // frente con ventanilla (tres tablas: a izquierda, a derecha y bajo la ventana)
  const zf = F / 2;
  p.caja({ tam: [0.45, H, 0.1], en: [-W / 2 + 0.225, 0.12, zf], textura: madera });
  p.caja({ tam: [0.45, H, 0.1], en: [W / 2 - 0.225, 0.12, zf], textura: madera });
  p.caja({ tam: [W - 0.9, 0.85, 0.1], en: [0, 0.12, zf], textura: madera });
  p.caja({ tam: [W - 0.9, 0.35, 0.1], en: [0, H - 0.23, zf], textura: madera });
  p.caja({ tam: [W, 0.07, 0.4], en: [0, 0.97, zf + 0.2], color: '#7a5230' });                       // repisa
  const izq = p.parte('pared_izq', { en: [-W / 2, 0, 0] }); izq.caja({ tam: [0.1, H, F], en: [0, 0.12, 0], textura: madera });
  const der = p.parte('pared_der', { en: [W / 2, 0, 0] }); der.caja({ tam: [0.1, H, F], en: [0, 0.12, 0], textura: madera });
  const fon = p.parte('pared_fondo', { en: [0, 0, -zf] }); fon.caja({ tam: [W, H, 0.1], en: [0, 0.12, 0], textura: madera });
  const tec = p.parte('techo', { en: [0, H + 0.12, 0] });
  tec.caja({ tam: [W + 0.5, 0.14, F + 0.6], en: [0, 0, 0], color: o.techo });
  tec.tejado({ tam: [W + 0.5, 0.5, F + 0.6], en: [0, 0.14, 0], color: o.techo });
  const car = p.parte('cartel', { en: [0, H - 0.1, zf + 0.09] });
  car.cartel({ texto: o.texto, tam: [1.5, 0.42], en: [0, 0, 0], fondo: '#fff3cf', colorTexto: '#b32a1f', borde: '#4a2a14' });
  const bar = p.parte('barrera', { en: [W / 2 + 0.25, 0.12, zf + 0.3] });
  bar.cilindro({ radio: 0.07, alto: 1.0, lados: 8, color: '#6e4a2c' });
  const brazo = bar.parte('brazo', { en: [0, 0.95, 0] });
  brazo.caja({ tam: [2.6, 0.12, 0.12], en: [-1.3, 0, 0], centro: true, color: '#f6f3ea' });
  for (let i = 0; i < 4; i++) brazo.caja({ tam: [0.3, 0.13, 0.13], en: [-0.35 - i * 0.65, 0, 0], centro: true, color: '#d62f2f', funde: true });
  if (!o.armada) { tec.visible = false; car.visible = false; }
  const tela = p.parte('telarana', { en: [0, H - 0.4, zf + 0.12] });
  tela.plano({ tam: [0.9, 0.9], en: [0, 0, 0], color: '#ffffff', alfa: 0.4, tinta: false, sombra: false });
  if (!o.telarana) tela.visible = false;
  return p.fin();
});
