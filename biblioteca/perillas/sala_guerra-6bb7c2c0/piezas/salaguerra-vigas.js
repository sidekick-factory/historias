// Vigas de madera del techo de la sala (ancho de sala 9 m): n vigas a lo ancho (eje X) repartidas en Z, pegadas al techo (origen en y = alto del techo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salaguerra_vigas', {
  mundo: 'comun', desc: 'Vigas de techo de madera oscura (cuelgan 0,22 m desde y=0 hacia abajo) a lo ancho de X, repartidas desde z0 a z1.', op: { ancho: 9, n: 5, z0: -3.1, z1: 3.1, color: '#4f2f1c' },
}, (o) => {
  const p = new Pieza('salaguerra_vigas');
  for (let i = 0; i < o.n; i++) {
    const z = o.z0 + ((o.z1 - o.z0) * i) / Math.max(1, o.n - 1);
    p.caja({ tam: [o.ancho, 0.22, 0.3], en: [0, -0.22, z], color: o.color });
    p.caja({ tam: [o.ancho, 0.05, 0.36], en: [0, -0.27, z], color: '#3a2214', funde: true });
  }
  return p.fin();
});
