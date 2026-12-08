// Plató «juzgado»: techo artesonado de la sala (crema con vigas de roble y cornisa dorada). No arroja sombra, para que
// el sol siga entrando en la sala. `en` = centro, a la altura del techo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('juzgado-techo', {
  mundo: 'comun',
  desc: 'Techo artesonado: plano crema, vigas de roble y cornisa dorada; sin sombra arrojada.',
  op: { ancho: 12, fondo: 11, color: '#efe2c4', viga: '#7a4a24', oro: '#d9a93a', vigas: 4 },
}, (o) => {
  const p = new Pieza('juzgado-techo', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo;
  p.caja({ tam: [W + 0.6, 0.12, D + 0.6], en: [0, 0, 0], color: o.color, sombra: false });
  for (let i = 0; i < o.vigas; i++) {
    const z = -D / 2 + ((i + 0.5) * D) / o.vigas;
    p.caja({ tam: [W, 0.32, 0.3], en: [0, -0.32, z], color: o.viga, sombra: false });
  }
  p.caja({ tam: [0.26, 0.32, D], en: [0, -0.32, 0], color: o.viga, sombra: false });
  for (const sx of [-1, 1]) p.caja({ tam: [0.22, 0.24, D], en: [sx * (W / 2 - 0.11), -0.4, 0], color: o.oro, sombra: false });
  p.caja({ tam: [W, 0.24, 0.22], en: [0, -0.4, -D / 2 + 0.11], color: o.oro, sombra: false });
  return p.fin();
});
