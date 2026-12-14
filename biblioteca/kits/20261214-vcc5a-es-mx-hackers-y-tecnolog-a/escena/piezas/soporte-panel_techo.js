// Plafón fluorescente de falso techo (1,2 x 0,6 m) con marco metálico. El origen es el punto del techo; cuelga hacia abajo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('soporte_panel_techo', { mundo: 'actual', desc: 'Plafón fluorescente de oficina (1,2 × 0,6 m) pegado al techo: el origen es el techo y el panel emite hacia abajo.', op: { largo: 1.2, ancho: 0.6, color: '#dff4ff', fuerza: 1.5, luz: false } }, (o) => {
  const p = new Pieza('soporte_panel_techo');
  const { largo: L, ancho: A } = o;
  p.caja({ tam: [L + 0.08, 0.05, A + 0.08], en: [0, -0.05, 0], color: '#aab2c2' });
  p.caja({ tam: [L, 0.02, A], en: [0, -0.065, 0], emite: o.color, fuerza: o.fuerza, sombra: false, tinta: false });
  p.caja({ tam: [0.03, 0.022, A], en: [0, -0.066, 0], color: '#aab2c2', sombra: false, funde: true });
  if (o.luz) p.luz({ en: [0, -0.5, 0], color: '#cfe8ff', fuerza: 1.2, alcance: 5 });
  return p.fin();
});
