// Catre de presos: armazón de tablas, jergón de paja y una manta raída. A lo largo de X, cabecera en -X.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('carcel_catre', { mundo: 'comun', desc: 'Catre de celda con jergón de paja y manta (1,9 x 0,8 m, 0,45 de alto).', op: { largo: 1.9, ancho: 0.8, madera: '#8a5a33', paja: '#e0b95a', manta: '#a8493c' } }, (o) => {
  const p = new Pieza('carcel_catre');
  const L = o.largo, W = o.ancho;
  for (const x of [-L / 2 + 0.06, L / 2 - 0.06]) for (const z of [-W / 2 + 0.05, W / 2 - 0.05]) p.caja({ tam: [0.09, 0.34, 0.09], en: [x, 0, z], color: o.madera });
  p.caja({ tam: [L, 0.08, W], en: [0, 0.3, 0], color: o.madera });
  p.caja({ tam: [L - 0.1, 0.12, W - 0.1], en: [0, 0.38, 0], color: o.paja, plana: true });
  p.caja({ tam: [L * 0.55, 0.05, W - 0.04], en: [L * 0.2, 0.49, 0], color: o.manta, plana: true });
  p.caja({ tam: [0.1, 0.05, W - 0.04], en: [L * 0.2 + L * 0.275 + 0.03, 0.4, 0], color: o.manta });
  p.esfera({ radio: 0.17, achata: 0.5, en: [-L / 2 + 0.3, 0.55, 0], color: '#d8cdb0' });
  return p.fin();
});
