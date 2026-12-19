// Pieza del plató «taller»: tarro con pinceles y una paleta (0,3 m), para sobre la mesa. Origen en la base del tarro.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('taller_pinceles', { mundo: 'comun', desc: 'Tarro de pinceles de colores (0,32 m) para sobre una mesa.', op: { color: '#f4eee0', semilla: 2 } }, (o) => {
  const p = new Pieza('taller_pinceles');
  const r = azar(o.semilla), C = ['#e23b3b', '#f6c32c', '#2f6fd0', '#2fa866', '#d6279b', '#ff8a1f'];
  p.cilindro({ radio: 0.07, radio2: 0.08, alto: 0.17, lados: 12, en: [0, 0, 0], color: '#2f6fd0' });
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * 6.283, ti = r.entre(8, 20), gz = -Math.cos(a) * ti, gx = Math.sin(a) * ti, L = r.entre(0.26, 0.34);
    p.cilindro({ radio: 0.009, alto: L, lados: 5, en: [Math.sin(a) * 0.025, 0.1, Math.cos(a) * 0.025], gira: [gx, 0, gz], color: '#f2c36b', tinta: false });
    p.cilindro({ radio: 0.014, radio2: 0.004, alto: 0.06, lados: 6, en: [Math.sin(a) * 0.025 - Math.sin(gz * Math.PI / 180) * L, 0.1 + Math.cos(gz * Math.PI / 180) * L * Math.cos(gx * Math.PI / 180), Math.cos(a) * 0.025 + Math.sin(gx * Math.PI / 180) * L], gira: [gx, 0, gz], color: C[i % C.length], tinta: false });
  }
  return p.fin();
});
export default 'taller_pinceles';
