// Pieza de plató «morgue»: lámpara fluorescente de techo (carcasa y dos tubos) con luz fría propia.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_fluorescente', { mundo: 'comun', desc: 'Fluorescente de techo de 1,3 m (a lo largo de X): `en` es el techo, cuelga hacia abajo. Tubo que emite y luz verdosa opcional.', op: { largo: 1.3, luz: true, fuerza: 1.5, alcance: 6.5, colorLuz: '#e4fff0' } }, (o) => {
  const p = new Pieza('morgue_fluorescente');
  p.caja({ tam: [o.largo + 0.1, 0.07, 0.34], en: [0, -0.07, 0], color: '#cfd8d4' });
  for (const z of [-0.09, 0.09]) p.cilindro({ radio: 0.025, alto: o.largo, lados: 8, gira: [0, 0, 90], centro: true, en: [0, -0.1, z], emite: '#f6fff2', fuerza: 2.2, color: '#ffffff', tinta: false, sombra: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.04, 0.012, 0.32], en: [s * (o.largo / 2 + 0.01), -0.11, 0], color: '#9aa6a2', sombra: false });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.008, alto: 0.2, lados: 4, en: [s * (o.largo / 2 - 0.1), -0.0, 0], color: '#6a7480', tinta: false });
  if (o.luz) p.luz({ en: [0, -0.4, 0], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
