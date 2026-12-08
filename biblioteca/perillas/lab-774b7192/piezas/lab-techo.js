// Fluorescentes del techo. `en` = el techo (y = alto de la sala), centrado; rejilla nx × nz. Dan `luces` charcos de luz.
// Se apagan solos de noche: leen cuánto cuentan las luces puntuales (de día < 0,8, de noche 1) y, si no es de día,
// cambian los tubos encendidos por tubos apagados y anulan sus luces.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('lab_techo', { mundo: 'actual', desc: 'Rejilla de fluorescentes de techo que se apagan de noche.', op: { nx: 3, nz: 2, dx: 3.9, dz: 3.6, luces: 2, fuerza: 1.5, color: '#fff6e0' } }, (o) => {
  const p = new Pieza('lab_techo');
  const on = p.parte('encendidos'), off = p.parte('apagados');
  for (let i = 0; i < o.nx; i++) for (let j = 0; j < o.nz; j++) {
    const x = (i - (o.nx - 1) / 2) * o.dx, z = (j - (o.nz - 1) / 2) * o.dz;
    p.caja({ tam: [1.3, 0.07, 0.34], en: [x, -0.07, z], color: '#c9d2dc' });
    for (const s of [-1, 1]) {
      on.caja({ tam: [1.2, 0.025, 0.07], en: [x, -0.085, z + s * 0.08], emite: o.color, fuerza: 2.4, sombra: false, funde: true });
      off.caja({ tam: [1.2, 0.025, 0.07], en: [x, -0.085, z + s * 0.08], color: '#9aa6b8', sombra: false, funde: true });
    }
  }
  const n = Math.max(1, o.luces);
  for (let k = 0; k < n; k++) p.luz({ en: [((k + 0.5) / n - 0.5) * o.dx * (o.nx - 1), -0.5, 0], color: o.color, fuerza: o.fuerza, alcance: 9 });
  p.anima((t, g) => {
    let enc = true;
    g.traverse((l) => { if (l.isLight && l.intensity / (l.userData.fuerza || 1) > 0.8) enc = false; });
    g.userData.partes.encendidos.visible = enc; g.userData.partes.apagados.visible = !enc;
    if (!enc) g.traverse((l) => { if (l.isLight) l.intensity = 0; });
  });
  return p.fin();
});
