// museo_cordon — dos postes de latón con cuerda de terciopelo entre ellos. El origen es el poste izquierdo; la cuerda va hacia +X.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('museo_cordon', { mundo: 'comun', desc: 'Cordón de museo: dos postes de latón (0,95 m) y una cuerda que cuelga entre ellos, `largo` m hacia +X desde el poste izquierdo.', op: { largo: 1.6, cuerda: '#1e3f9a', latón: '#e8b93a', solo: null } }, (o) => {
  const p = new Pieza('museo_cordon');
  const poste = (x) => {
    p.cilindro({ radio: 0.17, radio2: 0.15, alto: 0.04, en: [x, 0, 0], color: o.latón, lados: 16 });
    p.cilindro({ radio: 0.035, alto: 0.88, en: [x, 0.04, 0], color: o.latón, lados: 10 });
    p.esfera({ radio: 0.065, en: [x, 0.95, 0], color: o.latón });
    p.torno({ perfil: [[0.04, 0.5], [0.07, 0.52], [0.04, 0.55]], en: [x, 0, 0], color: o.latón, lados: 10 });
  };
  poste(0); poste(o.largo);
  const L = o.largo;
  p.tubo({ puntos: [[0.03, 0.9, 0], [L * 0.25, 0.78, 0], [L * 0.5, 0.74, 0], [L * 0.75, 0.78, 0], [L - 0.03, 0.9, 0]], radio: 0.022, lados: 8, color: o.cuerda });
  return p.fin();
});
