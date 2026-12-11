import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Prolonga la sala hacia la cámara (+Z) para que los planos abiertos no vean el vacío: suelo, techo y las dos paredes.
registrar('despacho_prolongacion', { mundo: 'comun', desc: 'Prolongación de una sala de 8 m de ancho hacia +Z: suelo de tablones, techo y paredes laterales con su friso, `largo` m desde z = 3,45.', op: { ancho: 8, alto: 3.4, largo: 6, pared: '#1f7a4a', techo: '#efe3c6' } }, (o) => {
  const p = new Pieza('despacho_prolongacion', { tinta: 'suelo' });
  const z0 = 3.45, zc = z0 + o.largo / 2;
  p.caja({ tam: [o.ancho + 0.4, 0.1, o.largo], en: [0, -0.1, zc], textura: tex.tablones({}) });
  p.caja({ tam: [o.ancho + 0.4, 0.2, o.largo], en: [0, o.alto, zc], color: o.techo, tinta: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.2, o.alto, o.largo], en: [s * (o.ancho / 2 + 0.1), 0, zc], color: o.pared, tinta: false });
  return p.fin();
});
