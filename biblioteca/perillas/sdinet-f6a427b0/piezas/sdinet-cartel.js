// Rótulo del proyecto falso: «SDInet» grande en marco dorado y, colgada debajo, la tira roja «PROYECTO SECRETO».
// Base de la pieza en y = 0 (borde de abajo); mide `ancho` × 0,95 m (de y = 0,05 a y = 1). Lo que cuelga está en `partes.pendulo` (pivote arriba, en y = 1):
// rotation.z = ±0.1 lo deja torcido y balanceándose; position.y negativo lo baja desde fuera de cuadro.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sdinet_cartel', {
  mundo: 'comun',
  desc: 'Cartel SDInet + tira PROYECTO SECRETO colgado de dos cadenas; partes.pendulo gira en Z desde arriba.',
  op: { ancho: 1.8, texto: 'SDInet', sub: 'PROYECTO SECRETO' },
}, (o) => {
  const p = new Pieza('sdinet_cartel');
  const W = o.ancho;
  const pend = p.parte('pendulo', { en: [0, 1.0, 0] });      // pivote arriba; todo cuelga hacia -Y
  pend.caja({ tam: [W * 0.62, 0.05, 0.07], en: [0, -0.05, 0], color: '#6b3a1e' });                       // barra de la que cuelga
  for (const s of [-1, 1]) {
    pend.caja({ tam: [0.025, 0.14, 0.025], en: [s * W * 0.26, -0.19, 0.01], color: '#2b2b3a', tinta: false });   // cadenas
    pend.caja({ tam: [0.025, 0.06, 0.025], en: [s * W * 0.34, -0.75, 0.01], color: '#2b2b3a', tinta: false });
  }
  pend.caja({ tam: [W, 0.5, 0.06], en: [0, -0.69, 0], color: '#ffd23f' });                               // marco dorado
  pend.cartel({ texto: o.texto, tam: [W - 0.1, 0.4], en: [0, -0.44, 0.033], fondo: '#1148c9', colorTexto: '#ffffff', borde: '#ffd23f' });
  pend.caja({ tam: [W * 0.9, 0.2, 0.05], en: [0, -0.95, -0.005], color: '#6b3a1e' });
  pend.cartel({ texto: o.sub, tam: [W * 0.86, 0.17], en: [0, -0.85, 0.03], fondo: '#d11f1f', colorTexto: '#ffffff', borde: '#ffffff' });
  return p.fin();
});
