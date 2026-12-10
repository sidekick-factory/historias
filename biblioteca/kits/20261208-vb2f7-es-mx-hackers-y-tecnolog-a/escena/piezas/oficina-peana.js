// Peana tipo trofeo (~1 m): zócalo de madera, columna, platillo dorado y cojín rojo arriba. Mira a +Z (placa al frente).
// El cojín remata en y = `alto` - 0,01: ahí se apoya el silbato.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_peana', { mundo: 'comun', desc: 'Peana de trofeo con placa y cojín rojo arriba (remate en y = alto - 0,01).',
  op: { alto: 0.93, texto: 'WINNER', madera: '#7a4a2a', oro: '#f2c230' } }, (o) => {
  const p = new Pieza('oficina_peana');
  const h = o.alto;
  p.caja({ tam: [0.44, 0.08, 0.44], en: [0, 0, 0], color: o.madera });
  p.caja({ tam: [0.36, 0.03, 0.36], en: [0, 0.08, 0], color: o.oro });
  p.caja({ tam: [0.28, h - 0.3, 0.28], en: [0, 0.11, 0], color: '#233a7a' });                             // columna de mármol
  p.caja({ tam: [0.34, 0.04, 0.34], en: [0, h - 0.19, 0], color: o.oro });
  p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.07, lados: 20, en: [0, h - 0.15, 0], color: o.madera });  // platillo
  p.cilindro({ radio: 0.17, alto: 0.03, lados: 20, en: [0, h - 0.08, 0], color: o.madera });
  p.cilindro({ radio: 0.15, alto: 0.04, lados: 20, en: [0, h - 0.05, 0], color: '#c2252d' });             // cojín rojo
  p.cartel({ texto: o.texto, tam: [0.22, 0.09], en: [0, 0.4, 0.145], fondo: '#2a1f12', colorTexto: o.oro });
  return p.fin();
});
