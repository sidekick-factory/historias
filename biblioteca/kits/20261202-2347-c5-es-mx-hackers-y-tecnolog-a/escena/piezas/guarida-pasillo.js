// Guarida: el pasillo que se ve detrás de la puerta cuando se abre (para que no se vea el cielo por el hueco).
// `en` = centro del hueco de la puerta, en el eje del muro. Va hacia −Z (`fondo` m) y es `ancho` de ancho.
// Más el papel pintado de la guarida (`papelGuarida()`), que el plató usa en sus paredes.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

/** Papel pintado de rayas con flores de lis pequeñas, azul petróleo (se repite cada 0,6 m). */
export const papelGuarida = (color = '#2f7f93', color2 = '#3f97a8', motivo = '#e6c45a') =>
  texturaPropia('guarida-papel:' + color + color2 + motivo, 0.6, 256, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.fillStyle = color2;
    for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 26, h);
    g.fillStyle = motivo;
    for (let x = 45; x < w; x += 64) for (let y = 32; y < h; y += 64) {
      const yy = y + ((x / 64) % 2) * 32;
      g.beginPath(); g.moveTo(x, yy - 9); g.lineTo(x + 6, yy); g.lineTo(x, yy + 9); g.lineTo(x - 6, yy); g.closePath(); g.fill();
    }
  });

registrar('guarida_pasillo', {
  mundo: 'comun',
  desc: 'Pasillo corto detrás de una puerta (caja abierta hacia +Z): suelo, paredes y una bombilla pintada. `en` = el hueco de la puerta.',
  op: { ancho: 1.3, fondo: 1.6, alto: 2.4, pared: '#c98f5a', suelo: '#5c3b2a' },
}, (o) => {
  const p = new Pieza('guarida_pasillo', { tinta: 'suelo' });
  const { ancho: W, fondo: D, alto: H } = o;
  p.caja({ tam: [W, 0.02, D], en: [0, -0.01, -D / 2], color: o.suelo });
  p.caja({ tam: [W, H, 0.05], en: [0, 0, -D], color: o.pared });
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, H, D], en: [sx * W / 2, 0, -D / 2], color: o.pared, funde: true });
  p.caja({ tam: [W, 0.05, D], en: [0, H, -D / 2], color: o.pared, funde: true });
  p.esfera({ radio: 0.06, en: [0, H - 0.25, -D * 0.6], emite: '#ffd890', fuerza: 2.2, sombra: false, tinta: false });
  return p.fin();
});
