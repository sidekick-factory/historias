// bodega-viga: viga de madera oscura con herrajes. Horizontal a lo largo de X (por defecto) o `vertical: true` (cuaderna con
// rodilla en diagonal arriba, hacia +X o −X según `rodilla`).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('bodega-viga', { mundo: 'comun', desc: 'Viga de madera oscura con herrajes (`largo` m a lo largo de X; `vertical` la pone de pie con rodilla diagonal).', op: { largo: 4, grosor: 0.3, color: '#6b3f26', vertical: false, rodilla: 1 } }, (o) => {
  const p = new Pieza('bodega-viga');
  const t = tex.madera({ color: o.color, semilla: 3 });
  const g = o.grosor;
  if (!o.vertical) {
    p.caja({ tam: [o.largo, g, g], en: [0, 0, 0], textura: t });
    const n = Math.max(2, Math.round(o.largo / 1.6));
    for (let i = 0; i < n; i++) p.caja({ tam: [0.1, g + 0.06, g + 0.06], en: [(i - (n - 1) / 2) * (o.largo / n), -0.03, 0], color: '#2b2f45' });
  } else {
    p.caja({ tam: [g, o.largo, g], en: [0, 0, 0], textura: t });
    for (const y of [0.5, o.largo * 0.55]) p.caja({ tam: [g + 0.06, 0.1, g + 0.06], en: [0, y, 0], color: '#2b2f45' });
    p.caja({ tam: [0.9, g * 0.7, g * 0.8], en: [o.rodilla * 0.38, o.largo - 0.55, 0], gira: [0, 0, o.rodilla * 45], textura: t });
  }
  return p.fin();
});
