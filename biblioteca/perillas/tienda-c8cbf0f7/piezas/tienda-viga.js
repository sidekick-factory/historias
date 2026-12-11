import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('tienda_viga', { mundo: 'comun', desc: 'Viga de techo de madera oscura a lo largo de Z (6 m), centrada en `en`.', op: { largo: 6, color: '#4a2c1e' } }, (o) => {
  const p = new Pieza('tienda_viga');
  p.caja({ tam: [0.2, 0.2, o.largo], centro: true, en: [0, 0, 0], textura: tex.madera({ color: o.color }) });
  return p.fin();
});
