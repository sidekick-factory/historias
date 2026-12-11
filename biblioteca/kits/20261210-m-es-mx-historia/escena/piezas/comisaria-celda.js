// comisaria_celda — el fondo de la celda: losa de hormigón en el suelo y paneles de ladrillo vistos en la pared del fondo
// y en la lateral derecha. El origen es la esquina trasera-izquierda del suelo de la celda (x0, z0 = pared del fondo).
// `ancho` (x), `fondo` (z, hacia la cámara), `alto`. Mira a +Z / -X.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('comisaria_celda', { mundo: 'comun', desc: 'Suelo de hormigón y paneles de ladrillo para una celda (origen en la esquina trasera izquierda).', op: { ancho: 3.9, fondo: 5.2, alto: 3.4, ladrillo: '#d0603c', suelo: '#8aa0c8', hueco: null } }, (o) => {
  const p = new Pieza('comisaria_celda', { tinta: 'edificio' });
  p.caja({ tam: [o.ancho, 0.02, o.fondo], en: [o.ancho / 2, 0, o.fondo / 2], textura: tex.hormigon({ color: o.suelo }) });
  // pared del fondo (en z = 0, delante de la pared de la sala) y pared derecha (x = ancho)
  p.caja({ tam: [o.ancho, o.alto - 0.05, 0.03], en: [o.ancho / 2, 0.02, 0.016], textura: tex.ladrillo({ color: o.ladrillo }) });
  p.caja({ tam: [0.03, o.alto - 0.05, o.fondo], en: [o.ancho - 0.016, 0.02, o.fondo / 2], textura: tex.ladrillo({ color: o.ladrillo }) });
  return p.fin();
});
