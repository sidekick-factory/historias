// Letrero luminoso de hospital con cruz (verde o roja) para colgar de la pared.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('hospital_cruz', {
  mundo: 'actual',
  desc: 'Letrero de pared con cruz de hospital que emite (`color` verde o rojo) sobre tablero blanco; `texto` añade una tira de rótulo debajo. Trasera en z=0, origen en el centro de la cruz.',
  op: { tam: 0.9, color: '#1fb86a', texto: '', fondo: '#f6f9fb' },
}, (o) => {
  const p = new Pieza('hospital_cruz');
  const t = o.tam, b = t * 0.3;
  p.caja({ tam: [t * 1.14, t * 1.14, 0.07], en: [0, 0, 0.035], centro: true, color: tono(o.fondo, 0.7) });
  p.caja({ tam: [t * 1.04, t * 1.04, 0.03], en: [0, 0, 0.08], centro: true, color: o.fondo, funde: true });
  p.caja({ tam: [t, b, 0.03], en: [0, 0, 0.11], centro: true, emite: o.color, fuerza: 1.9, sombra: false, funde: true });
  p.caja({ tam: [b, t, 0.03], en: [0, 0, 0.11], centro: true, emite: o.color, fuerza: 1.9, sombra: false, funde: true });
  if (o.texto) p.cartel({ texto: o.texto, tam: [t * 1.9, t * 0.36], en: [0, -t * 0.88, 0.045], fondo: o.color, colorTexto: '#ffffff', borde: tono(o.color, 0.55) });
  return p.fin();
});
