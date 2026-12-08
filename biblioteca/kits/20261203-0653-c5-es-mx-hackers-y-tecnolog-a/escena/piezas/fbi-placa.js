import { Pieza, registrar } from '../motor/src/motor.js';

// Placa de sobremesa con texto (una cuña de latón sobre peana). Mira a +Z. Origen: centro de la base.
registrar('fbi_placa', { mundo: 'actual', desc: 'Placa de escritorio con rótulo (0,5 x 0,16 m).', op: { texto: 'FBI', ancho: 0.5, fondo: '#1c2d5e', colorTexto: '#f2c230' } }, (o) => {
  const p = new Pieza('fbi_placa');
  p.caja({ tam: [o.ancho + 0.06, 0.03, 0.12], color: '#7a4628' });
  p.caja({ tam: [o.ancho, 0.17, 0.03], en: [0, 0.03, 0.0], gira: [-12, 0, 0], color: '#2a2f45' });
  p.cartel({ texto: o.texto, tam: [o.ancho - 0.04, 0.14], en: [0, 0.1, 0.02], gira: [-12, 0, 0], fondo: o.fondo, colorTexto: o.colorTexto });
  return p.fin();
});
