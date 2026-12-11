// comisaria_expediente — carpeta roja con el letrero TRAIDOR, apoyada de cara a cámara sobre un par de libros (0,36 × 0,5 m).
// En reposo sobre y = 0 (ponla sobre el escritorio: en y = 0,75). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('comisaria_expediente', { mundo: 'comun', desc: 'Carpeta roja «TRAIDOR» apoyada sobre libros (para el escritorio, y = tablero). Mira a +Z.', op: { texto: 'TRAIDOR', color: '#d4202a' } }, (o) => {
  const p = new Pieza('comisaria_expediente');
  p.caja({ tam: [0.34, 0.05, 0.3], en: [0, 0, -0.1], color: '#2f5fb5' });
  p.caja({ tam: [0.3, 0.04, 0.27], en: [0, 0.05, -0.1], color: '#f2f0e8' });
  const h = p.parte('hoja', { en: [0, 0.01, 0.04], gira: [-32, 0, 0] });
  h.caja({ tam: [0.4, 0.52, 0.025], en: [0, 0, 0], color: o.color });
  h.caja({ tam: [0.15, 0.04, 0.02], en: [-0.1, 0.52, 0], color: o.color, funde: true });
  h.cartel({ texto: o.texto, tam: [0.34, 0.13], en: [0, 0.3, 0.015], fondo: '#f6f1df', colorTexto: '#c9161f', borde: '#7a0d12' });
  h.cartel({ texto: 'EXP. 1945', tam: [0.2, 0.06], en: [0, 0.14, 0.015], fondo: o.color, colorTexto: '#fff1c8', borde: '#7a0d12' });
  return p.fin();
});
