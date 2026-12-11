// museo_foco — lámpara de cuadro de latón (barra con dos brazos): cuelga sobre un cuadro de pared (trasera en z=0, origen en el centro de la barra).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('museo_foco', { mundo: 'comun', desc: 'Lámpara de cuadro de latón de `ancho` m para pared (trasera en z=0); emite hacia abajo y da un charco cálido sobre el cuadro.', op: { ancho: 1.1, latón: '#e8b93a', luz: true, fuerza: 1.8, alcance: 6, colorLuz: '#ffd48a' } }, (o) => {
  const p = new Pieza('museo_foco');
  p.caja({ tam: [0.12, 0.12, 0.05], en: [0, -0.06, 0.03], color: o.latón });
  p.tubo({ puntos: [[0, 0, 0.05], [0, 0.04, 0.3], [0, -0.02, 0.5]], radio: 0.018, lados: 8, color: o.latón });
  p.caja({ tam: [o.ancho, 0.07, 0.1], en: [0, -0.07, 0.52], color: o.latón });
  p.caja({ tam: [o.ancho - 0.1, 0.02, 0.07], en: [0, -0.095, 0.53], color: '#fff1c8', emite: '#ffe2a0', fuerza: 2.2, tinta: false, sombra: false });
  p.esfera({ radio: 0.05, en: [-o.ancho / 2, -0.035, 0.52], color: o.latón });
  p.esfera({ radio: 0.05, en: [o.ancho / 2, -0.035, 0.52], color: o.latón });
  if (o.luz) p.luz({ en: [0, -0.7, 1.3], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
