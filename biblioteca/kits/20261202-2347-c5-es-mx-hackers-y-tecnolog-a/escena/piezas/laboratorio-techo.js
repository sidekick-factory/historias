// Plató «laboratorio»: las pantallas de tubos fluorescentes del techo (una rejilla de nx × nz). ORIGEN: el techo (y = alto
// de la sala), en el centro de la rejilla. partes.encendido (tubos que emiten + sus luces) y partes.apagado (tubos grises,
// ocultos): para la noche, encendido.visible = false y apagado.visible = true.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('laboratorio_techo', {
  mundo: 'actual',
  desc: 'Rejilla de pantallas fluorescentes de techo (origen en el techo). `luces` = cuántas dan luz puntual. partes.encendido / partes.apagado para apagarlas de noche.',
  op: { nx: 3, nz: 2, dx: 3.6, dz: 3.4, luces: 2, colorLuz: '#e4f1ff', fuerza: 1.6, alcance: 10, encendida: true, auto: true },
}, (o) => {
  const p = new Pieza('laboratorio_techo');
  const on = p.parte('encendido', { en: [0, 0, 0] }), off = p.parte('apagado', { en: [0, 0, 0] });
  const pos = [];
  for (let i = 0; i < o.nx; i++) for (let j = 0; j < o.nz; j++) pos.push([(i - (o.nx - 1) / 2) * o.dx, (j - (o.nz - 1) / 2) * o.dz]);
  pos.forEach(([x, z]) => {
    p.caja({ tam: [1.3, 0.07, 0.4], en: [x, -0.07, z], color: '#e9ecf1' });
    for (const dz of [-0.09, 0.09]) {
      on.cilindro({ radio: 0.03, alto: 1.2, centro: true, gira: [0, 0, 90], en: [x, -0.1, z + dz], lados: 8, emite: '#f2fbff', fuerza: 2.6, sombra: false, tinta: false });
      off.cilindro({ radio: 0.03, alto: 1.2, centro: true, gira: [0, 0, 90], en: [x, -0.1, z + dz], lados: 8, color: '#b9c0cc', sombra: false, tinta: false });
    }
  });
  // las luces van en las pantallas del centro
  const orden = pos.map((q, i) => [Math.abs(q[0]) + Math.abs(q[1]) * 0.5, i]).sort((a, b) => a[0] - b[0]);
  for (let k = 0; k < Math.min(o.luces, pos.length); k++) { const [x, z] = pos[orden[k][1]]; on.luz({ en: [x, -0.5, z], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance }); }
  // `auto`: se apagan solas cuando la luz del plano es de noche (niebla oscura: 'noche' o 'interior_frio' sin retocar).
  // Va en cada fotograma después de la luz, así que una transición de luz las apaga a mitad; alFotograma manda después.
  if (o.auto) p.anima((t, g) => {
    let s = g; while (s.parent) s = s.parent;
    const f = s.fog && s.fog.color; if (!f) return;
    const encendida = o.encendida && (0.3 * f.r + 0.59 * f.g + 0.11 * f.b) > 0.15;
    g.userData.partes.encendido.visible = encendida; g.userData.partes.apagado.visible = !encendida;
  });
  const g = p.fin();
  g.userData.partes.apagado.visible = !o.encendida;
  g.userData.partes.encendido.visible = !!o.encendida;
  return g;
});
