// mina_rieles — tramo de vía de mina (traviesas y dos raíles) pegado al suelo, a lo largo de Z (hacia la cámara). Origen en el extremo del fondo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mina_rieles', { mundo: 'comun', desc: 'Vía de mina de 0,8 m de ancho a lo largo de Z (+Z hacia la cámara), 1-2 cm sobre el suelo.', op: { largo: 6, ancho: 0.8 } }, (o) => {
  const p = new Pieza('mina_rieles');
  for (let z = 0.2; z < o.largo; z += 0.5) p.caja({ tam: [o.ancho + 0.4, 0.04, 0.12], en: [0, 0.01, z], color: '#7a4a24', tinta: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.06, 0.05, o.largo], en: [s * o.ancho / 2, 0.04, 0], color: '#8d92aa', tinta: false });
  return p.fin();
});
