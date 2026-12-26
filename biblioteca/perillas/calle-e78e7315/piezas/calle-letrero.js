// Letrero rotulado con marco: tablilla con borde dorado y texto (en una cara que no recibe luz: siempre se lee).
// Trasera en z = 0, `en` = su centro. Para pegarlo sobre una tablilla o una fachada.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('calle_letrero', {
  mundo: 'dinero',
  desc: 'Letrero con marco dorado (ancho × alto m) y texto; trasera en z = 0, `en` = su centro.',
  op: { texto: 'BANCO', ancho: 4.8, alto: 1.0, fondo: '#1f5a46', colorTexto: '#ffd45a', marco: '#e0a83a' },
}, (o) => {
  const p = new Pieza('calle_letrero');
  const A = o.ancho, H = o.alto;
  p.caja({ tam: [A, H, 0.1], en: [0, -H / 2, 0.05], color: util.tono(o.marco, 0.75) });
  p.caja({ tam: [A - 0.1, 0.07, 0.04], en: [0, H / 2 - 0.12, 0.11], color: o.marco, funde: true });
  p.caja({ tam: [A - 0.1, 0.07, 0.04], en: [0, -H / 2 + 0.05, 0.11], color: o.marco, funde: true });
  p.cartel({ texto: o.texto, tam: [A - 0.3, H - 0.3], en: [0, 0, 0.115], fondo: o.fondo, colorTexto: o.colorTexto, borde: o.marco });
  return p.fin();
});
