// Molduras del salón: cornisa crema y dorada arriba, listón dorado sobre el zócalo y recuadros dorados en el zócalo.
// `tramos`: [[x0, z0, x1, z1], ...] segmentos de pared (cara interior) por donde corren; las paredes ya las pone la sala.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salon-molduras', {
  mundo: 'comun',
  desc: 'Cornisa, listón dorado del zócalo y recuadros, siguiendo los tramos de pared que se le den.',
  op: { tramos: [], alto: 4, zocalo: 1, oro: '#f2c230', crema: '#f3e6c6', cornisa: true },
}, (o) => {
  const p = new Pieza('salon-molduras', { tinta: 'edificio' });
  for (const [x0, z0, x1, z1, cornisa = true, recuadros = true, liston = true] of o.tramos) {
    const L = Math.hypot(x1 - x0, z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const ang = -Math.atan2(z1 - z0, x1 - x0) * 180 / Math.PI;
    const nx = -(z1 - z0) / L, nz = (x1 - x0) / L; // normal hacia dentro (tramos en sentido horario visto desde arriba)
    const at = (d) => [cx + nx * d, cz + nz * d];
    let [ax, az] = at(0.05);
    if (liston) p.caja({ tam: [L, 0.07, 0.06], en: [ax, o.zocalo - 0.02, az], gira: ang, color: o.oro });
    if (cornisa && o.cornisa) {
      [ax, az] = at(0.1); p.caja({ tam: [L, 0.2, 0.2], en: [ax, o.alto - 0.2, az], gira: ang, color: o.crema });
      [ax, az] = at(0.21); p.caja({ tam: [L, 0.05, 0.03], en: [ax, o.alto - 0.26, az], gira: ang, color: o.oro });
    }
    if (recuadros) {
      const n = Math.max(1, Math.floor(L / 1.25));
      for (let i = 0; i < n; i++) {
        const k = (i + 0.5) / n - 0.5, px = cx + (x1 - x0) * k + nx * 0.065, pz = cz + (z1 - z0) * k + nz * 0.065, w = L / n - 0.35;
        if (w < 0.3) continue;
        const ux = (x1 - x0) / L, uz = (z1 - z0) / L;
        for (const s of [-1, 1]) p.caja({ tam: [0.035, 0.55, 0.02], en: [px + ux * s * w / 2, 0.2, pz + uz * s * w / 2], gira: ang, color: o.oro, tinta: false });
        for (const y of [0.2, 0.72]) p.caja({ tam: [w, 0.035, 0.02], en: [px, y, pz], gira: ang, color: o.oro, tinta: false });
      }
    }
  }
  return p.fin();
});
