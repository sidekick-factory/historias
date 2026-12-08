// Pieza común (calle y oficina): el sobre de la carta que pide más papeles del proyecto falso.
// Se pone desde el acto: ['carta', { id: 'carta', en: [...] }] y se lleva a la mano con `lleva`. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('carta', { mundo: 'comun', desc: 'Sobre de carta grande (0,56 × 0,36 m), de pie, con el destinatario escrito y sello rojo. Mira a +Z.',
  op: { ancho: 0.56, texto: 'PARA: LA SECRETARIA\nSDInet' } }, (o) => {
  const p = new Pieza('carta');
  const W = o.ancho, H = W * 0.64, G = 0.012;
  p.caja({ tam: [W, H, G], en: [0, 0, 0], color: '#f6efdc' });
  // solapa del sobre (triángulo) por delante
  p.extrusion({ forma: [[-W / 2, H], [W / 2, H], [0, H * 0.55]], fondo: 0.004, en: [0, 0, G / 2], color: '#e9dcbc', funde: true });
  p.cartel({ texto: o.texto, tam: [W * 0.74, H * 0.36], en: [-W * 0.04, H * 0.3, G / 2 + 0.006], fondo: '#f6efdc', colorTexto: '#1d2550', borde: '#f6efdc' });
  p.caja({ tam: [W * 0.14, W * 0.16, 0.006], en: [W * 0.36, H * 0.72, G / 2 + 0.004], color: '#d4342c', funde: true });
  return p.fin();
});
